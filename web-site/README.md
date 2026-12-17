# Event Resources Website - S3 + CloudFront (AWS CDK)

Deploy a static event resources website to **Amazon S3** with **CloudFront** as CDN, using **AWS CDK** (Python).

## Prerequisites

Before you begin, make sure you have:

1. **An AWS Account** - [Create one here](https://aws.amazon.com/free/) if you don't have one
2. **AWS CLI** v2.32.0 or later - [Installation guide](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html)
3. **Node.js** v22 or later - [Download here](https://nodejs.org/)
4. **Python 3.10+** - [Download here](https://www.python.org/downloads/)
5. **AWS CDK CLI** - Install it globally:
   ```bash
   npm install -g aws-cdk@2.1150.0
   ```

## How It Works

```
event_config.json  -->  index.html (reads JSON)  -->  S3 Bucket  -->  CloudFront  -->  Your audience
```

- Your website files (`index.html`, `styles.css`, `event_config.json`, images) are uploaded to an **S3 bucket**
- **CloudFront** serves them globally with HTTPS. The bucket stays private: only CloudFront can read it, through [Origin Access Control](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html), and it rejects any request that is not TLS
- You only need to edit `event_config.json` to customize the page for each event

## Step 1 - Configure Your Event

Edit `website/event_config.json` with your event details:

```json
{
  "event": {
    "name": "Your Event Name",
    "date": "April 15, 2026",
    "location": "City, Country",
    "description": "What the event is about",
    "tags": ["Topic 1", "Topic 2"]
  },
  "speakers": [
    {
      "name": "Speaker Name",
      "title": "Speaker Title",
      "image": "img/profile.jpeg",
      "social_links": [
        {
          "name": "LinkedIn",
          "url": "https://www.linkedin.com/in/your-profile/",
          "icon": "img/link.png"
        }
      ]
    }
  ],
  "resources": [
    {
      "title": "Resource Title",
      "description": "What this resource is",
      "url": "https://example.com",
      "type": "link",
      "highlight": false
    }
  ]
}
```

### Resource Types

| Type | Icon | Use for |
|------|------|---------|
| `link` | External link | General URLs |
| `github` | GitHub logo | Repositories |
| `article` | Book | Blog posts, docs |
| `pdf` | Document | Presentation decks |
| `survey` | Clipboard | Feedback forms (highlighted in green) |

### Speaker Images

Place speaker photos in the `website/img/` folder and reference them in the config:

```json
"image": "img/your-photo.jpeg"
```

## Step 2 - Test Locally

Preview your site in the browser before deploying:

```bash
cd website
python3 -m http.server 8080
```

Open [http://localhost:8080](http://localhost:8080) in your browser.

## Step 3 - Configure AWS Credentials

Sign in with the same credentials you use for the AWS Management Console:

```bash
aws login
```

Your browser opens to sign in. The CLI then gets temporary credentials that refresh on their own, so you don't create long-term access keys. If you sign in as an IAM user, the user needs the `SignInLocalDevelopmentAccess` managed policy (root needs nothing extra). If it asks for a region, enter one such as `us-east-1`. If your organization uses IAM Identity Center, run `aws configure sso` instead. [Learn more about `aws login`](https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sign-in.html).

## Step 4 - Set Up the Project

```bash
# Create and activate a virtual environment
python3 -m venv .venv
source .venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

Optional: run the unit tests.

```bash
pip install -r requirements-dev.txt
python -m pytest
```

## Step 5 - Bootstrap CDK (First Time Only)

If this is your first time using CDK in this AWS account/region:

```bash
cdk bootstrap
```

This creates the resources CDK needs to deploy. You only need to do this once per account/region. [Learn more about CDK bootstrapping](https://docs.aws.amazon.com/cdk/v2/guide/bootstrapping.html).

## Step 6 - Deploy

```bash
cdk deploy
```

CDK will show you the resources it will create and ask for confirmation. Type `y` to proceed.

When the deployment finishes, you will see the **CloudFront URL** in the output:

```
Outputs:
WebSiteStack.WebsiteURL = https://d1234abcdef.cloudfront.net
```

That URL is your live event resources page.

## Updating Your Event

To update the page for a new event:

1. Edit `website/event_config.json` with the new event details
2. Replace images in `website/img/` if needed
3. Run `cdk deploy` again

If you deployed this stack before it switched to Origin Access Control, the first update swaps the access method and the site can return brief 403 errors while the bucket policy propagates, so run it well before your event.

## Clean Up

To remove all resources and avoid charges:

```bash
cdk destroy
```

If you picked the CloudFront **Free** plan, CloudFront won't delete a distribution that is on a pricing plan, so clean up in this order:

1. In the [CloudFront console](https://console.aws.amazon.com/cloudfront/v4/home), choose your distribution and cancel its pricing plan. Free plans cancel immediately.
2. Run `cdk destroy`.
3. In the [AWS WAF console](https://console.aws.amazon.com/wafv2/homev2), set the region to **Global (CloudFront)** and delete the web ACL the plan attached to your distribution. CDK didn't create it, so `cdk destroy` leaves it behind, and it may keep billing (standard AWS WAF pricing) once the plan is gone.

See [Delete a distribution](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/HowToDeleteDistribution.html) and [Delete a web ACL](https://docs.aws.amazon.com/waf/latest/developerguide/web-acl-deleting.html).

## Project Structure

```
web-site/
  app.py                    # CDK app entry point
  cdk.json                  # CDK configuration
  requirements.txt          # Python dependencies
  web_site/
    web_site_stack.py       # CDK stack (S3 + CloudFront)
  website/
    index.html              # Main page
    script.js               # Page logic
    styles.css              # Styles
    event_config.json       # Event data (edit this)
    img/                    # Speaker photos and icons
    presentation-deck.pdf   # Presentation deck
```

## Useful CDK Commands

| Command | Description |
|---------|-------------|
| `cdk synth` | Generate the CloudFormation template without deploying |
| `cdk diff` | See what changes will be applied |
| `cdk deploy` | Deploy the stack |
| `cdk destroy` | Delete all resources |
| `cdk docs` | Open CDK documentation |

## Troubleshooting

| Problem | Solution |
|---------|----------|
| `cdk: command not found` | Run `npm install -g aws-cdk@2.1150.0` |
| `Unable to resolve AWS account` | Run `aws login` to sign in again |
| `CDK bootstrap required` | Run `cdk bootstrap` first |
| Page shows old content after deploy | Wait a few minutes for CloudFront cache to update, or run an invalidation |

## Cost

A small event page costs little or nothing:

- **New AWS accounts** get up to $200 in [Free Tier credits](https://aws.amazon.com/free/) and can choose the free account plan, which lasts 6 months or until the credits run out.
- **Amazon CloudFront flat-rate Free plan** (optional, $0/month): 1M requests, 100 GB data transfer and 5 GB of S3 storage credits, with no overage charges. It needs the paid account plan: accounts on the free account plan aren't eligible, and your Free Tier credits still apply after you upgrade. If you stay on the free account plan, skip this and the site runs on pay-as-you-go pricing covered by your credits. To enroll, after `cdk deploy` open the [CloudFront console](https://console.aws.amazon.com/cloudfront/v4/home), choose your distribution and pick the **Free** pricing plan. The plan attaches an AWS WAF web ACL that CDK doesn't manage, and running `cdk deploy` again on a distribution that is on a plan hasn't been tested with this sample. See [Clean Up](#clean-up) before you delete the stack. [Plan details](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/flat-rate-pricing-plan.html).

For detailed pricing: [S3 Pricing](https://aws.amazon.com/s3/pricing/) | [CloudFront Pricing](https://aws.amazon.com/cloudfront/pricing/) | [AWS Pricing Calculator](https://calculator.aws)
