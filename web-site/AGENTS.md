# web-site (S3 + CloudFront with CDK)

Python CDK app that deploys the static event page in `website/` to a private S3 bucket served by CloudFront.

## Structure
- `app.py`: CDK entry point (environment-agnostic stack `WebSiteStack`).
- `web_site/web_site_stack.py`: private bucket (block public access, `enforce_ssl`, min TLS 1.2), CloudFront with Origin Access Control, SECURITY_HEADERS response policy, HTTP/2+3, BucketDeployment from `./website`.
- `website/`: static site; `website/event_config.json` is the file users edit.
- `tests/unit/test_web_site_stack.py`: template assertions (OAC, no OAI, TLS-only policy, headers, supported Lambda runtimes).

## Commands
- Install: `python3 -m venv .venv && source .venv/bin/activate && pip install -r requirements.txt -r requirements-dev.txt`
- Test: `python -m pytest`
- Synth: `cdk synth` (no Docker needed). Deploy/destroy: `cdk deploy` / `cdk destroy`.

## Requirements
Python 3.10+ (aws-cdk-lib 2.279.0), Node 22+ and `aws-cdk@2.1150.0` CLI, AWS CLI 2.32.0+ for `aws login`. No secrets or account IDs in the repo.

## Conventions and gotchas
- Dependencies are pinned. Keep README versions in sync with `requirements*.txt`.
- CloudFront Free plan is enrolled by hand in the console; it attaches a WAF web ACL CDK does not manage. Cleanup order: cancel plan, `cdk destroy`, delete the web ACL (README, Clean Up). Real deploy of the plan flow is untested.

## State
PR #3: aws-cdk-lib upgrade, OAC replaces OAI, TLS-only bucket, `aws login` docs, Free plan cleanup docs. README Python minimum corrected to 3.10 to match aws-cdk-lib.
