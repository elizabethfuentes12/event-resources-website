#!/usr/bin/env python3
import aws_cdk as cdk

from web_site.web_site_stack import WebSiteStack


app = cdk.App()
WebSiteStack(app, "WebSiteStack")

app.synth()
