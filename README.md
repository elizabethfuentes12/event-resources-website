# Event Resources Website

Share presentation decks, repos, and resources with your audience after talks and workshops. Edit a single JSON file, deploy, and share the link.

## Projects

| Project | Description | Stack |
|---------|-------------|-------|
| [web-site](./web-site/) | S3 + CloudFront deployment with AWS CDK | ![Python](https://img.shields.io/badge/Python-3776AB?logo=python&logoColor=white) ![CDK](https://img.shields.io/badge/AWS_CDK-232F3E?logo=amazon-aws&logoColor=white) ![S3](https://img.shields.io/badge/S3-569A31?logo=amazon-s3&logoColor=white) |
| [amplify-site](./amplify-site/) | Auto-deploy on push with AWS Amplify Hosting | ![HTML](https://img.shields.io/badge/HTML-E34F26?logo=html5&logoColor=white) ![CSS](https://img.shields.io/badge/CSS-1572B6?logo=css3&logoColor=white) ![Amplify](https://img.shields.io/badge/AWS_Amplify-FF9900?logo=aws-amplify&logoColor=white) |
| [vercel-site](./vercel-site/) | One-click deploy with Vercel | ![HTML](https://img.shields.io/badge/HTML-E34F26?logo=html5&logoColor=white) ![CSS](https://img.shields.io/badge/CSS-1572B6?logo=css3&logoColor=white) ![Vercel](https://img.shields.io/badge/Vercel-000000?logo=vercel&logoColor=white) |
| [qr-generator](./qr-generator/) | Jupyter notebook to generate QR codes for sharing the website URL | ![Python](https://img.shields.io/badge/Python-3776AB?logo=python&logoColor=white) ![Jupyter](https://img.shields.io/badge/Jupyter-F37626?logo=jupyter&logoColor=white) |

![Website Preview](images/image1.png)

## Which One Should I Use?

| Option | Best for | AWS Account needed? | Difficulty |
|--------|----------|---------------------|------------|
| **Amplify** | Push-to-deploy simplicity with AWS | Yes | Low |
| **S3 + CDK** | Full infrastructure-as-code control | Yes | Medium |
| **Vercel** | Fastest setup, no AWS needed | No | Low |

## How It Works

All three versions share the same concept:

1. **Edit** `event_config.json` with your event name, speakers, and resources
2. **Deploy** using the platform of your choice
3. **Share** the URL with your audience

The page reads the JSON file at load time and renders the event dynamically. No backend, no database.

## Quick Start

Pick one version and follow its README:

- [S3 + CDK Setup Guide](./web-site/README.md)
- [Amplify Setup Guide](./amplify-site/README.md)
- [Vercel Setup Guide](./vercel-site/README.md)

## Customizing Your Event

All versions use the same `event_config.json` format:

```json
{
  "event": {
    "name": "Your Event Name",
    "date": "March 25, 2026",
    "location": "City, Country",
    "description": "What the event is about",
    "tags": ["Topic 1", "Topic 2"]
  },
  "speakers": [ ... ],
  "resources": [ ... ]
}
```

### Resource Types

Each resource card shows a different icon based on its `type` field:

| Type | Icon | Use for |
|------|------|---------|
| `link` | External link | General URLs |
| `github` | GitHub logo | Repositories |
| `article` | Book | Blog posts, docs |
| `pdf` | Document | Presentation decks |
| `survey` | Clipboard | Feedback forms (highlighted in green) |

### Adding Speakers

Add objects to the `speakers` array with `name`, `title`, `image` (local path in `img/`), and `social_links`. The grid adapts automatically.

### Adding Resources

Add objects to the `resources` array with `title`, `description`, `url`, `type`, and `highlight` (boolean).

## Cost

A small event page costs little or nothing:

- **New AWS accounts** get up to $200 in [Free Tier credits](https://aws.amazon.com/free/) and can choose the free account plan, which lasts 6 months or until the credits run out.
- **S3 + CDK (optional)**: the CloudFront [flat-rate Free plan](https://docs.aws.amazon.com/PricingPlanManager/latest/UserGuide/plans.html) costs $0/month (1M requests, 100 GB, no overage). It needs the paid account plan. Enroll in the console; see [web-site/README.md](./web-site/README.md) for cleanup order.
- **Amplify**: pay-as-you-go after the credits run out.

The Vercel version is free under the [Vercel Hobby plan](https://vercel.com/pricing).

---

## Contributing

Contributions are welcome! See [CONTRIBUTING](CONTRIBUTING.md) for more information.

---

## Security

If you discover a potential security issue in this project, notify AWS/Amazon Security via the [vulnerability reporting page](http://aws.amazon.com/security/vulnerability-reporting/). Please do **not** create a public GitHub issue.

---

## License

This library is licensed under the MIT-0 License. See the [LICENSE](LICENSE) file for details.

---

🇻🇪🇨🇱 [Dev.to](https://dev.to/elizabethfuentes12) [Linkedin](https://www.linkedin.com/in/lizfue/) [GitHub](https://github.com/elizabethfuentes12/) [Twitter](https://twitter.com/elizabethfue12) [Instagram](https://www.instagram.com/elifue.tech) [Youtube](https://www.youtube.com/channel/UCr0Gnc-t30m4xyrvsQpNp2Q)
[Linktr](https://linktr.ee/elizabethfuentesleone)
