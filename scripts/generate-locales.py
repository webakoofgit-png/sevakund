"""Generate offline locale catalogs from an extracted English catalog.

Pass a local CTranslate2 M2M100 model directory, including sentencepiece.bpe.model.
Requires ctranslate2 and sentencepiece. Existing reviewed entries take precedence.
"""
import argparse
import json
import re
from pathlib import Path

import ctranslate2
import sentencepiece

PROTECTED = re.compile(
    r"\{\{\w+\}\}|Dr\. Anilkumar Baliram Gaikwad|Dr\. Anilkumar Gaikwad Samajik Sevakund Trust|"
    r"Dr\. A\.G\.S\.S\.T(?: Trust)?|Sevakund sanstha|Sevakund|NITI Aayog|NGO Darpan|WhatsApp|"
    r"\b(?:80G|12A|CSR|WASH|PAN|ABCDE1234F|AAETD[A-Z0-9]+)\b"
)
PLACEHOLDER = re.compile(r"\{\{\w+\}\}")
MARKER = re.compile(r"\[\s*(\d+)\s*\]")


def leaves(value, path=()):
    if isinstance(value, dict):
        for key, item in value.items():
            yield from leaves(item, (*path, key))
    elif isinstance(value, list):
        for index, item in enumerate(value):
            yield from leaves(item, (*path, index))
    elif isinstance(value, str):
        yield path, value


def rebuild(value, translated, path=()):
    if isinstance(value, dict):
        return {key: rebuild(item, translated, (*path, key)) for key, item in value.items()}
    if isinstance(value, list):
        return [rebuild(item, translated, (*path, index)) for index, item in enumerate(value)]
    return translated.get(path, value)


def extract_entities(text):
    entities = []

    def substitute(match):
        entities.append(match[0])
        return f"[{len(entities) - 1}]"

    return PROTECTED.sub(substitute, text), entities


def restore_entities(text, entities):
    seen = []

    def substitute(match):
        index = int(match[1])
        seen.append(index)
        return entities[index] if index < len(entities) else match[0]

    output = MARKER.sub(substitute, text)
    return output if sorted(seen) == list(range(len(entities))) else None


def create_locale(source, existing, translate):
    original = dict(leaves(source))
    reviewed = dict(leaves(existing))
    cache = {
        original[key]: value
        for key, value in reviewed.items()
        if key in original and value != original[key] and key[0] != "copy"
    }
    pending = list(dict.fromkeys(
        text for key, text in original.items()
        if key not in reviewed and text not in cache
    ))
    cache.update(zip(pending, translate(pending), strict=True))
    translated = {
        key: reviewed.get(key, cache.get(text, text))
        for key, text in original.items()
    }
    for key, text in original.items():
        if sorted(PLACEHOLDER.findall(text)) != sorted(PLACEHOLDER.findall(translated[key])):
            raise ValueError(f"Placeholders changed for {key}")
    return rebuild(source, translated)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("model", type=Path)
    parser.add_argument("source", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("languages", nargs="+")
    parser.add_argument("--threads", type=int, default=6)
    options = parser.parse_args()

    source = json.loads(options.source.read_text(encoding="utf-8-sig"))
    tokenizer = sentencepiece.SentencePieceProcessor(model_file=str(options.model / "sentencepiece.bpe.model"))
    engine = ctranslate2.Translator(str(options.model), compute_type="int8", intra_threads=options.threads)

    def infer(texts, language):
        tokens = [["__en__", *tokenizer.encode(text, out_type=str), "</s>"] for text in texts]
        if not tokens:
            return []
        results = engine.translate_batch(
            tokens,
            target_prefix=[[f"__{language}__"]] * len(tokens),
            beam_size=2,
            max_batch_size=512,
            batch_type="tokens",
            max_decoding_length=min(140, max(24, max(map(len, tokens)) * 2)),
            no_repeat_ngram_size=3,
        )
        return [tokenizer.decode(row.hypotheses[0][1:]).strip() for row in results]

    def translate(texts, language):
        prepared = [extract_entities(text) for text in texts]
        eligible = [i for i, (text, _) in enumerate(prepared) if re.search(r"[a-z]", text, re.I)]
        results = list(texts)
        eligible.sort(key=lambda index: len(prepared[index][0]))
        predictions = [
            value
            for start in range(0, len(eligible), 32)
            for value in infer([prepared[i][0] for i in eligible[start:start + 32]], language)
        ]
        for index, predicted in zip(eligible, predictions, strict=True):
            _, entities = prepared[index]
            restored = restore_entities(predicted, entities)
            if not restored:
                # Translate complete clauses between protected values when the model drops a marker.
                originals = PROTECTED.split(texts[index])
                phrases = [part.strip() for part in originals if re.search(r"[a-z]", part, re.I)]
                localized = iter(infer(phrases, language))
                chunks = []
                for part, entity in zip(originals, [*entities, ""], strict=True):
                    if re.search(r"[a-z]", part, re.I):
                        leading = part[:len(part) - len(part.lstrip())]
                        trailing = part[len(part.rstrip()):]
                        part = leading + (next(localized) or part.strip()) + trailing
                    chunks.extend((part, entity))
                restored = "".join(chunks)
            results[index] = restored or texts[index]
        return results

    for language in options.languages:
        target = options.output / f"{language}.json"
        existing = json.loads(target.read_text(encoding="utf-8-sig")) if target.exists() else {}
        output = create_locale(source, existing, lambda texts: translate(texts, language))
        temporary = target.with_suffix(".tmp")
        temporary.write_text(json.dumps(output, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        temporary.replace(target)
        print(f"Wrote {target}", flush=True)


if __name__ == "__main__":
    main()
