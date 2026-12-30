import { readdirSync, readFileSync, writeFileSync } from "fs";
const file = readdirSync("/input")[0];
const text = readFileSync("/input/" + file, "utf8");
let out = text.replace(/[a-zA-Z]/g, (c) => String.fromCharCode(c.charCodeAt(0) ^ 32));
if (out && !out.endsWith("\n")) out += "\n";
writeFileSync("/output/" + file.replace(/\.in$/, ".out"), out);
