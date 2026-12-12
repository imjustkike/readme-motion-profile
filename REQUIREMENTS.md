# Requirements

[Español](REQUIREMENTS.es.md)

## Profile repository

Use a [public profile repository](https://docs.github.com/en/account-and-profile/how-tos/profile-customization/managing-your-profile-readme) with the same name as your GitHub username and a nonempty root README.md. A project repository can also use the images in its own README.

## Hosted mode

**You need a website or static host you control** to serve your components from your own URLs. A provider's HTTPS subdomain is sufficient. The documentation host serves examples only.

1. Choose a stable public folder such as https://example.com/readme/. Set assetBase to that directory. The website field controls the click destination independently.
2. Upload the contents of the generated assets directory to that folder. For Astro use public/readme/. Deploy before changing your README.
3. Verify both themes from a signed-out browser. Require HTTP 200 and image/svg+xml. Reject login pages, HTML fallbacks, private links, expiring signatures and localhost.
4. Keep SVGs self-contained. Never embed credentials. Use versioned paths to refresh cached assets. The demo endpoints serve prebuilt files. Live data requires a separate scheduled build or server.

```sh
curl -sS -D - -o /dev/null https://example.com/readme/editorial-light.svg
curl -sS -D - -o /dev/null https://example.com/readme/editorial-dark.svg
```

## Repository mode

Remove assetBase. Commit assets/ alongside README.md. No separate web hosting is required. Set website to your GitHub profile if needed.

## Tooling

Node 24 runs the standalone generator without dependencies. The example website uses npm and Astro. An AI agent is optional. No token, database or API subscription is needed.
