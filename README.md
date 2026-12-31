# Clause Check

A free, browser-only contract clause reader for freelancers. Not legal advice.

Paste a contract and it flags wording that commonly causes trouble (payment terms, IP, termination, liability and more) and suggests starting points for a reply. One static page, 34 patterns across three severities, no backend, no accounts, no tracking, and a Content Security Policy that blocks network requests.

## Live demo

[![Clause Check live page with a sample contract report](screenshot.png)](https://dwijjoshi14.github.io/clause-check/)

**Open the live tool:** https://dwijjoshi14.github.io/clause-check/

Press **I understand and want to continue**, then **Load a sample** and **Check the contract**. The report quotes each clause, says why it matters and offers wording to send back.

- **How it runs:** the live page is the product; all 34 patterns match in your browser.
- **Privacy:** there is no server and no model service. The page makes zero network calls, which you can watch in dev tools.
- **How to run:** open the live link, or open `index.html` locally. The rule tests run with `node tests/rules.test.js`.

Story page: https://dwijjoshi14.github.io/#/work/clause-check · Portfolio: https://dwijjoshi14.github.io/

## How it works, and where it stops

Each pattern is a regular expression with a severity, a plain explanation of what is normal, and a starting point for a reply. The tests check that every rule matches the wording it should and stays quiet on the wording it should not, and that 3 MB of hostile text still finishes quickly. It matches patterns, not meaning: it can miss a bad clause and flag a normal one, so it is a first read, not legal advice.

## Develop

- Static files only, no build step. Open `index.html`.
- Test the rules: `node tests/rules.test.js`
- After editing the inline script in `index.html`, run `node scripts/update-csp-hash.js` (the CSP allows the script by hash).
- Security contact: see `security.txt`.

## CAD model and simulation

Designed contract reader with 34 clause patterns, modelled as a desk scanner station. The portfolio CAD model is in [`cad/`](cad/): a parametric CadQuery assembly with 47 named parts and 32,398 triangles ([`clause-check.glb`](cad/clause-check.glb), [`clause-check.step.gz`](cad/clause-check.step.gz)), designed, modelled and validated against its intended extents of 300 x 253.48 x 155.02 mm.

## Licence

All rights reserved. See `LICENSE`.
