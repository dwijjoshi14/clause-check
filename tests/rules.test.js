// Run with: node tests/rules.test.js
// Each rule must match its "hits" and must not match its "misses".
const fs = require("fs");
const path = require("path");
const src = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const m = src.match(/var RULES = (\[[\s\S]*?\n  \]);/);
if (!m) { console.error("Could not find RULES in index.html"); process.exit(1); }
const RULES = eval(m[1]);
const byId = Object.fromEntries(RULES.map(r => [r.id, r]));

const cases = {
  net60: { hits: ["Payment is due net 60.", "within ninety (90) days of receipt of an invoice", "sixty days after the invoice date"],
           misses: ["Payment is due net 30.", "Payment is due within 14 days of receipt of invoice."] },
  unlimitedRevisions: { hits: ["The Contractor shall provide unlimited revisions."], misses: ["Two rounds of revisions are included."] },
  nonCompete: { hits: ["Contractor agrees to a non-compete for 24 months."], misses: ["Contractor may work for other clients."] },
  autoRenew: { hits: ["This Agreement shall automatically renew each year."], misses: ["This Agreement ends on completion."] },
  changeOrders: { hits: ["Any changes to the Work shall be made at no additional cost to the Client."], misses: ["Changes require a written change order and are quoted separately."] },
  killFee: { hits: ["There is no kill fee."], misses: ["A kill fee of 25% applies if the Client cancels."] },
  foreignCurrency: { hits: ["All invoices are payable in USD."], misses: ["Invoices are payable in the currency stated on the invoice."] },
  killNoPay: { hits: ["The Client may terminate at any time without further liability or compensation."], misses: ["Either party may terminate on 14 days notice; work done is paid for."] },
  arbitration: { hits: ["Disputes go to binding arbitration."], misses: ["Disputes are handled by the courts."] }
};

let failed = 0;
for (const [id, c] of Object.entries(cases)) {
  const rule = byId[id];
  if (!rule) { console.log("FAIL missing rule:", id); failed++; continue; }
  const test = t => { rule.re.lastIndex = 0; return rule.re.test(t); };
  c.hits.forEach(t => { if (!test(t)) { console.log("FAIL should match [" + id + "]:", t); failed++; } });
  c.misses.forEach(t => { if (test(t)) { console.log("FAIL should NOT match [" + id + "]:", t); failed++; } });
}
// every rule needs the full set of fields
RULES.forEach(r => ["id","severity","title","re","why","normal","ask"].forEach(k => {
  if (!r[k]) { console.log("FAIL rule", r.id, "missing", k); failed++; }
}));
// no duplicate ids
const ids = RULES.map(r => r.id);
if (new Set(ids).size !== ids.length) { console.log("FAIL duplicate rule ids"); failed++; }
// speed guard: 3 MB of hostile text must finish quickly
const t0 = Date.now();
const big = "terminate shall not warrants waive confidential perpetual ".repeat(55000);
RULES.forEach(r => { r.re.lastIndex = 0; let g = 0, x; while ((x = r.re.exec(big)) !== null && g++ < 20) { if (!x[0].length) r.re.lastIndex++; } });
const ms = Date.now() - t0;
if (ms > 2000) { console.log("FAIL slow regex run:", ms + "ms"); failed++; }
console.log(failed ? failed + " failure(s)" : "All " + RULES.length + " rules OK (" + ms + "ms stress run)");
process.exit(failed ? 1 : 0);
