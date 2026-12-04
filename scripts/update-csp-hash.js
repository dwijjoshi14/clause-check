// Run after ANY edit to the inline <script> in index.html:  node scripts/update-csp-hash.js
// The CSP only allows the script whose SHA-256 hash it lists, so an edit without this step stops the page working.
const fs = require("fs"), crypto = require("crypto"), path = require("path");
const p = path.join(__dirname, "..", "index.html");
let s = fs.readFileSync(p, "utf8");
const m = s.match(/<script>([\s\S]*?)<\/script>/);
const h = crypto.createHash("sha256").update(m[1], "utf8").digest("base64");
s = s.replace(/script-src 'sha256-[^']*'/, "script-src 'sha256-" + h + "'");
fs.writeFileSync(p, s);
console.log("CSP hash updated:", h);
