# Event Resources Website

Static "resources after my talk" page: one `index.html` renders `event_config.json`. Three deploy options plus a QR notebook.

## Layout
- `web-site/`: CDK v2 Python (S3 + CloudFront). Has its own `AGENTS.md`.
- `amplify-site/`: Amplify Hosting, monorepo app with `appRoot: amplify-site`.
- `vercel-site/`: Vercel static site, headers in `vercel.json`.
- `amplify.yml` (repo root): the Amplify build spec. Amplify reads it from the root, not from `amplify-site/`.
- `qr-generator/`: Jupyter notebook and pinned `requirements.txt`.

`web-site/website/`, `amplify-site/` and `vercel-site/` hold copies of `index.html`, `script.js`, `styles.css`, `event_config.json`, `img/` and `presentation-deck.pdf`. Make a front-end change in all three and keep them identical.

## Commands
- CDK: see `web-site/README.md`. Test with `python -m pytest` in `web-site/`.
- QR notebook: `pip install -r requirements.txt` in `qr-generator/`, then run the notebook.

## Conventions
- Pin exact versions. Keep README versions in sync with the requirement files.
- No account IDs, 12-digit numbers or secrets in the repo.
- Private S3 buckets: block public access and enforce TLS.
