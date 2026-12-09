# Nano Banana 3, 2.1 & 2 Lite images — Google Flow API batch generation (Node.js & Python)

Batch-generate images with Nano Banana 3 (`nano-banana-3`, the default, released in Google Flow on December 8, 2026), Nano Banana 2.1 (`nano-banana-2`), and Nano Banana 2 Lite (`nano-banana-2-lite`, Gemini 3.1 Flash-Lite Image) through the [Google Flow API](https://useapi.net/docs/api-google-flow-v1?utm_source=github.com&utm_medium=referral&utm_campaign=google-flow-api) by [useapi.net](https://useapi.net/?utm_source=github.com&utm_medium=referral&utm_campaign=google-flow-api).

Full walkthrough: **[How to Generate Nano Banana 2.1 & Nano Banana Pro Images via the Google Flow API](https://useapi.net/docs/articles/google-flow-images-bash?utm_source=github.com&utm_medium=referral&utm_campaign=google-flow-api)** — June 15, 2026 (October 20, 2026)

`google-flow-images.mjs` (Node.js) and `google-flow-images.py` (Python) are equivalent implementations — each reads prompts from `prompts.json`, uploads any reference images, and calls [`POST /images`](https://useapi.net/docs/api-google-flow-v1/post-google-flow-images?utm_source=github.com&utm_medium=referral&utm_campaign=google-flow-api). Because that endpoint is **synchronous**, the script writes each result image as soon as the call returns — downloaded from `fifeUrl`, or decoded from `encodedImage` on the rare response where `fifeUrl` is absent.

## Prerequisites

- [Node.js](https://nodejs.org) v21 or newer (no dependencies to install — uses built-in `fetch`), or [Python](https://www.python.org) 3.x (standard library only — no dependencies to install)
- A useapi.net [API token](https://useapi.net/docs/start-here/setup-useapi?utm_source=github.com&utm_medium=referral&utm_campaign=google-flow-api)
- A connected [Google Flow account](https://useapi.net/docs/start-here/setup-google-flow?utm_source=github.com&utm_medium=referral&utm_campaign=google-flow-api) email (images work on a free Google account too, and use no Flow credits)

## Usage

```bash
node ./google-flow-images.mjs <API_TOKEN> <EMAIL> [PROMPTS_FILE]
python3 ./google-flow-images.py <API_TOKEN> <EMAIL> [PROMPTS_FILE]
```

`PROMPTS_FILE` defaults to `prompts.json`. The script looks the account up by email and checks its `health` field before submitting.

## Prompts

`prompts.json` is an array of prompt objects — `prompt` is the only required field; everything else falls back to the defaults (model `nano-banana-3`, four variations, 16:9, 1k). Supported models are `nano-banana-3`, `nano-banana-2`, `nano-banana-2-lite` and `nano-banana-pro`. Google offers Nano Banana Pro on Google AI Ultra only until December 22, 2026: on every other plan, and on Ultra from that day, `nano-banana-pro` runs as `nano-banana-3`. With `nano-banana-3`, `resolution` takes `1k` (default) or `2k` (a paid Google AI plan) and `thinkingLevel` takes `low`, `medium` (default) or `high` (`medium` only on a free account). `imagen-4` is still accepted as a deprecated alias for `nano-banana-2-lite` (Google removed Imagen from Flow in July 2026).

- **Image-to-image:** pass a **local file path** as `reference_1` (uploaded automatically — PNG, JPEG or WebP). `nano-banana-3` accepts up to 14 references (`reference_1`…`reference_14`), the other models up to 10.

Every parameter is documented on [POST /images](https://useapi.net/docs/api-google-flow-v1/post-google-flow-images?utm_source=github.com&utm_medium=referral&utm_campaign=google-flow-api). Local reference paths in `prompts.json` (e.g. `./reference_image.jpeg`) are inputs **you** supply — they are not included in this repo.

---

Support: [Discord](https://discord.gg/w28uK3cnmF) · [Telegram](https://t.me/use_api) · [YouTube](https://www.youtube.com/@useapi-net)
