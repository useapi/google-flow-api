# Plugin Submission

## Plugin information

- **Author**: useapi
- **Plugin name**: google_flow_useapi
- **Version**: 0.1.2
- **Source repository**: https://github.com/useapi/google-flow-api/tree/main/dify-plugin
- **Contact**: support@useapi.net

## Submission type

- [ ] New plugin
- [x] Version update

## What changed

Two new tools, for the two features Google Flow calls Image Extract and SVG Editor.

- **Split image into layers** (`extract_layers`): returns a clean background and one transparent PNG per object, all in the size of the whole image.
- **Make an editable SVG** (`make_svg`): makes an SVG from a prompt, an image, or both. Lettering stays text that can be edited. Returns the `.svg` file with its pictures built in and a picture of it.
- **Get job status** returns the files of these two jobs. **Get media** opens a saved SVG by its `svg_id`.
- A finished file over 50 MB (Dify's limit for a plugin file) no longer fails the whole tool call. The tool returns its link instead.
- README, the localized READMEs and the changelog are updated, with today's price range for captcha solving.

No breaking changes: the plugin id, the 20 existing tools with their parameters and output variables, the credentials, `network.domains` and the dependencies are unchanged. Get job status and Get media have new output variables next to the old ones.

Both new tools need Google AI Plus or higher on the user's Google account. They use no Google Flow credits and one captcha per run. Google limits them per account and day (README, "Google AI plans").

useapi.net is not affiliated with Google; this is stated in the plugin description, README and PRIVACY.md. The plugin itself is free. It requires external paid services, disclosed in the description and README: a useapi.net subscription ($15/month), the user's own Google AI plan (the free plan works for Veo 3.1 Lite, Omni 1.2 Flash and Nano Banana), and captcha solving (300 free credits with the first account, then the user's own captcha provider).

## Risk level

- [ ] Low risk
- [x] Medium risk
- [ ] High risk

Same as 0.1.1. Medium: the plugin sends user content (prompts, agent messages and uploaded images and videos) to an external service, performs write actions there (generations that spend the user's Google Flow credits, uploads), and downloads the generated files. Requests go to one fixed HTTPS API, `api.useapi.net`; files are downloaded only from Google's media host `flow-content.google`. Both are declared in `manifest.yaml` `network.domains`.

## Required checks

- [x] I have read and followed the [Marketplace submission requirements](https://github.com/langgenius/dify-plugins/blob/main/docs/plugin-submission-requirements.md).
- [x] I have read and comply with the Plugin Developer Agreement.
- [x] I tested this plugin on Dify Community Edition and Dify Cloud, or documented any limitation below.
- [x] The package contains only files needed at runtime.
- [x] The package does not contain secrets, local credentials, `.env` files, `.git` directories, virtual environments, caches, logs, or IDE files.
- [x] The package does not contain executables or bundled binaries, or I explained why they are required below.
- [x] The plugin README includes setup steps, usage instructions, required APIs or credentials, connection requirements, and the source repository link.
- [x] The plugin includes `PRIVACY.md` or a hosted privacy policy, and `manifest.yaml` references it.
- [x] All user-facing text is primarily in English, with any localized README files following the [i18n guidance](https://docs.dify.ai/en/develop-plugin/features-and-specs/plugin-types/multilingual-readme).

## Security and privacy notes

- Network: API calls go only to `https://api.useapi.net/v1/google-flow`. Finished images and videos are downloaded only from `https://flow-content.google` (Google's signed, time-limited links that the API returns); the plugin checks the scheme and host before every download, does not follow redirects, and never sends the API token there. The complete SVG file comes from `api.useapi.net` itself. Both domains are in `manifest.yaml` `network.domains`. The `useapi.net` hits in the static scan are documentation links inside error messages, not requests.
- File upload: image and video parameters accept a Dify file the user selected. It is sent to the API as the request body of the upload endpoint (PNG, JPEG, WebP up to 20 MB, MP4 up to 100 MB). No filesystem access.
- Credentials: the useapi.net token is a `secret-input` and is sent only in the `Authorization` header to `api.useapi.net`. Error messages never include it (the "token" in error strings is the word, plus a link to the setup page). Account cookies that the account endpoint returns (masked by the API) are removed before any output reaches Dify.
- The "payment" and "charged" matches in the financial check are the 402 Payment Required error message, the subscription price disclosure, and text telling the user that the Google Flow agent spends the user's own Google Flow credits. The plugin performs no payments or transfers.
- Every request has a timeout (60 s; 150 s for agent messages; 240 to 300 s for generations, uploads and downloads, since a generation request waits for its captcha). Waits are capped at 420 s, under Dify's 600 s plugin limit: long jobs return a job id and the user checks it with "Get job status".
- The plugin stores nothing; see PRIVACY.md.

## Local validation

```
python -m pytest                                    # 262 passed: every tool with a mocked HTTP layer, SDK loading of all YAML and tool classes, i18n completeness, agent safety
ruff check .                                        # All checks passed
python dev/routing_check.py                         # 10/10 read-only endpoints answer 401 to a fake token (routes exist)
dify plugin package ./dify-plugin                   # plugin packaged successfully
python3 validator/validate-difypkg.py <pkg>         # dify-marketplace-toolkit: 0 blocking failures (review warnings explained in Security and privacy notes)
python3 validator/test-plugin-install.py -d <dir>   # Plugin test result: success
```

## Reviewer notes

The package replaces 0.1.1 in the directory, so only the latest version stays. The manifest declares `tags` (videos, image).

No migration needed: existing workflows and agents keep working.

Limitation: 0.1.0 was tested on Dify Cloud on 2026-11-25. 0.1.2 was checked with the local suite, the toolkit validators and the install test. Get job status and Get media were also run against the live API on two finished jobs: Get media returned all six layers of one and the complete SVG of the other as files. No new image or SVG was generated with 0.1.2, and it was not run on Dify Cloud or on a self-hosted Community Edition instance.
