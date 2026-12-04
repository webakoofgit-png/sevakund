import type { FormEvent } from "react";
import { useCopy } from "./copy";

export function useLocalizedValidation() {
  const { copy } = useCopy();

  return {
    onInput(event: FormEvent<HTMLInputElement | HTMLTextAreaElement>) {
      event.currentTarget.setCustomValidity("");
    },
    onInvalid(event: FormEvent<HTMLInputElement | HTMLTextAreaElement>) {
      const field = event.currentTarget;
      field.setCustomValidity("");
      const { validity } = field;
      if (validity.valueMissing) field.setCustomValidity(copy("Please fill in this field."));
      else if (validity.typeMismatch)
        field.setCustomValidity(copy("Please enter a valid email address."));
      else if (validity.patternMismatch && field.type === "tel") {
        field.setCustomValidity(copy("Please enter a 10-digit mobile number."));
      } else if (validity.patternMismatch) {
        field.setCustomValidity(copy("Please enter a valid PAN, for example ABCDE1234F."));
      }
    },
  };
}
