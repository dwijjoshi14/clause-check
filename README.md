# Clause Check

A free, browser-only contract clause reader for freelancers. Not legal advice.

Paste a contract and it flags wording that commonly causes trouble (payment terms, IP, termination, liability and more) and suggests starting points for a reply. One static page, 31 patterns across three severities, no backend, no accounts, no tracking, and a Content Security Policy that blocks network requests.

## Live demo

[![Clause Check live page with a sample contract report](screenshot.png)](https://dwijjoshi14.github.io/clause-check/)

**Open the live tool:** https://dwijjoshi14.github.io/clause-check/

Press **I understand and want to continue**, then **Load a sample** and **Check the contract**. The report quotes each clause, says why it matters and offers wording to send back.

- **What is real:** everything. The live page is the product; all matching runs in your browser.
- **What is simulated:** nothing. There is no server and no model service. The page makes zero network calls, which you can watch in dev tools.
- **How to run:** open the live link, or open `index.html` locally. The rule tests run with `node tests/rules.test.js`.

Story page: https://dwijjoshi14.github.io/#/work/clause-check · Portfolio: https://dwijjoshi14.github.io/

## Develop

- Static files only, no build step. Open `index.html`.
- Test the rules: `node tests/rules.test.js`
- After editing the inline script in `index.html`, run `node scripts/update-csp-hash.js` (the CSP allows the script by hash).
- Security contact: see `security.txt`.

## Licence

All rights reserved. See `LICENSE`.
