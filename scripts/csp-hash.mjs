import fs from "node:fs";
import crypto from "node:crypto";

const html = fs.readFileSync("index.html", "utf8");
const match = html.match(
  /<script type="application\/ld\+json">([\s\S]*?)<\/script>/
);

if (!match) {
  console.error("No JSON-LD block found in index.html");
  process.exit(1);
}

const hash = crypto.createHash("sha256").update(match[1]).digest("base64");
console.log(`sha256-${hash}`);
