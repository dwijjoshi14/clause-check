# clause-check

A free, browser-only contract clause reader for freelancers. Not legal advice.

Paste a contract, and it flags wording that commonly causes problems (payment terms, IP, termination, liability and more) and suggests starting points for a reply. Nothing is uploaded, stored or tracked.

## Develop

- Static files only, no build step. Open `index.html`.
- Test the rules: `node tests/rules.test.js`
- After editing the inline script in `index.html`, run `node scripts/update-csp-hash.js` (the CSP allows the script by hash).
- Security contact: see `.well-known/security.txt`.

## Licence

All rights reserved. See `LICENSE`.
