import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import ts from "typescript";

const root = new URL("../", import.meta.url);
const files = [
  "src/App.tsx",
  ...readdirSync(new URL("src/routes/", root)).map((path) => "src/routes/" + path),
  ...readdirSync(new URL("src/components/", root))
    .filter((path) => path.endsWith(".tsx"))
    .map((path) => "src/components/" + path),
  "src/lib/site-profile.ts",
  "src/lib/original-images.ts",
  "src/lib/pdf-gallery.ts",
  "src/lib/form-validation.ts",
];
const profileFields = new Set([
  "summary",
  "vision",
  "missions",
  "values",
  "coreCompetencies",
  "pillars",
  "aims",
  "title",
  "description",
  "label",
  "date",
  "detail",
  "registrationDate",
  "subtitle",
  "alt",
]);
const uiFields = new Set([
  "label",
  "title",
  "t",
  "description",
  "subtitle",
  "status",
  "cta",
  "items",
  "secondary",
  "detail",
  "alt",
]);
const copy = new Set();
const seeds = JSON.parse(readFileSync(new URL("src/locales/en.json", root), "utf8"));
const protectedName =
  /^(?:Dr\. Anil\w* (?:Baliram )?Gaikwad|Sevakund|Sevakund sanstha|WhatsApp|Facebook|Instagram|YouTube|LinkedIn|X|NGO Darpan|NITI Aayog \/ NGO Darpan|PAN|UPI|WASH|INR|IFSC|CSR)$/;
function add(text) {
  if (
    /[a-z]{2}/i.test(text) &&
    !protectedName.test(text) &&
    !/^(?:https?:|\S+@|[\w-]*\.[\w-]+$)/.test(text)
  ) {
    copy.add(text);
  }
}

for (const path of files) {
  const code = readFileSync(new URL(path, root), "utf8");
  const file = ts.createSourceFile(path, code, ts.ScriptTarget.Latest, true);
  const profile = path.startsWith("src/lib/");
  function visit(node, field) {
    if (ts.isPropertyAssignment(node)) field = node.name.getText(file);
    if (ts.isStringLiteral(node) && (profile ? profileFields : uiFields).has(field)) add(node.text);
    if (ts.isCallExpression(node)) {
      if (node.expression.getText(file) === "copy" && ts.isStringLiteral(node.arguments[0])) {
        add(node.arguments[0].text);
      }
      if (node.expression.getText(file) === "createGalleryImage") {
        for (const item of node.arguments.slice(1)) if (ts.isStringLiteral(item)) add(item.text);
      }
    }
    if (
      path === "src/routes/donate.tsx" &&
      ts.isArrayLiteralExpression(node) &&
      node.elements.length === 2 &&
      ts.isStringLiteral(node.elements[0]) &&
      node.elements[1].getText(file).startsWith("siteProfile.bankDetails.")
    )
      add(node.elements[0].text);
    if (ts.isVariableDeclaration(node) && node.name.getText(file) === "brandPillars")
      field = "items";
    ts.forEachChild(node, (child) => visit(child, field));
  }
  visit(file);
}

const pages = JSON.parse(readFileSync(new URL("src/lib/page-metadata.json", root), "utf8"));
for (const page of Object.values(pages)) for (const text of Object.values(page)) add(text);
seeds.copy = Object.fromEntries([...copy].sort().map((text) => [text, text]));
const catalog = JSON.stringify(seeds, null, 2) + "\n";
if (process.argv[2]) writeFileSync(process.argv[2], catalog);
else process.stdout.write(catalog);
