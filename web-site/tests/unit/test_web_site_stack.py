import aws_cdk as core
import aws_cdk.assertions as assertions

from web_site.web_site_stack import WebSiteStack


def _template():
    app = core.App()
    return assertions.Template.from_stack(WebSiteStack(app, "web-site"))


def test_cloudfront_uses_origin_access_control_not_oai():
    template = _template()
    template.resource_count_is("AWS::CloudFront::OriginAccessControl", 1)
    template.resource_count_is("AWS::CloudFront::CloudFrontOriginAccessIdentity", 0)


def test_bucket_denies_non_tls_requests():
    _template().has_resource_properties("AWS::S3::BucketPolicy", {
        "PolicyDocument": {
            "Statement": assertions.Match.array_with([
                assertions.Match.object_like({
                    "Effect": "Deny",
                    "Condition": {"Bool": {"aws:SecureTransport": "false"}},
                }),
            ]),
        },
    })


def test_distribution_sets_security_headers():
    _template().has_resource_properties("AWS::CloudFront::Distribution", {
        "DistributionConfig": assertions.Match.object_like({
            "DefaultCacheBehavior": assertions.Match.object_like({
                "ResponseHeadersPolicyId": "67f7725c-6f97-4210-82d7-5512b31e9d03",
            }),
        }),
    })


def test_lambdas_use_supported_runtimes():
    functions = _template().find_resources("AWS::Lambda::Function")
    runtimes = {f["Properties"].get("Runtime") for f in functions.values()}
    assert runtimes.isdisjoint({"python3.9", "nodejs18.x"}), runtimes


def test_bucket_deployment_lambda_is_arm64():
    _template().has_resource_properties("AWS::Lambda::Function", {
        "Runtime": "python3.13",
        "Architectures": ["arm64"],
    })
