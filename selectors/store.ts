import fs from "fs";
import path from "path";

const file = path.join(__dirname, "healedSelectors.json");

export function loadSelectors() {
  return fs.existsSync(file)
    ? JSON.parse(fs.readFileSync(file, "utf-8"))
    : {};
}

export function saveSelector(oldSel: string, newSel: string) {
  const data = loadSelectors();
  data[oldSel] = newSel;
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
}
