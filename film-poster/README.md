# One photo becomes a film poster you can edit: image layers and SVG text (Node.js)

Make a photo with Nano Banana 3, split it into layers, recolor one layer and build a film poster whose title is real, editable text, through the [Google Flow API](https://useapi.net/docs/api-google-flow-v1?utm_source=github.com&utm_medium=referral&utm_campaign=google-flow-api). The script ends with the same poster in English, Spanish and Japanese.

Full walkthrough: **[Google Flow Tools: a film poster you can edit](https://useapi.net/docs/api-google-flow-v1/tools?utm_source=github.com&utm_medium=referral&utm_campaign=google-flow-api#a-film-poster-you-can-edit)**

Watch: [Google Flow API: split one photo into layers, then retype the poster's title](https://youtube.com/shorts/ZpLjvWUZyjo)

<img src="https://media.useapi.net/google-flow/2026-12-23-film-poster-article/thats-my-fish-poster.jpg" alt="Film poster: a woman in a yellow dress pulls a fish away from a jumping alligator, with the title THAT'S MY FISH! in the sky" width="900">

## What it does

1. Makes the photo with [`POST /images`](https://useapi.net/docs/api-google-flow-v1/post-google-flow-images?utm_source=github.com&utm_medium=referral&utm_campaign=google-flow-api).
2. Splits it with [`POST /tools/image-extract`](https://useapi.net/docs/api-google-flow-v1/post-google-flow-tools-image-extract?utm_source=github.com&utm_medium=referral&utm_campaign=google-flow-api): the lake, the woman, and the alligator with the fish. Each object is a PNG with a transparent background, and the scene behind is painted in.
3. Turns the yellow dress red by sending the woman's layer back to `POST /images`.
4. Makes the poster with [`POST /tools/svg-editor`](https://useapi.net/docs/api-google-flow-v1/post-google-flow-tools-svg-editor?utm_source=github.com&utm_medium=referral&utm_campaign=google-flow-api) and saves the file with its pictures built in.
5. Changes the words in the SVG for Spanish and Japanese. No request goes out for that.

<img src="https://media.useapi.net/google-flow/2026-12-23-film-poster-article/image-extract-three-layers.jpg" alt="The lake with the empty pier, the woman with her fishing rod, the alligator with the fish, and all layers together" width="900">

## Prerequisites

- A current [Node.js](https://nodejs.org), no packages to install
- A useapi.net [API token](https://useapi.net/docs/start-here/setup-useapi?utm_source=github.com&utm_medium=referral&utm_campaign=google-flow-api)
- A connected [Google Flow account](https://useapi.net/docs/start-here/setup-google-flow?utm_source=github.com&utm_medium=referral&utm_campaign=google-flow-api) on a paid Google AI plan (Plus, Pro or Ultra). None of the steps costs Google Flow credits. The layers and the poster have a daily limit per account, listed under [Tools](https://useapi.net/docs/api-google-flow-v1/tools?utm_source=github.com&utm_medium=referral&utm_campaign=google-flow-api)

## Usage

```bash
export USEAPI_TOKEN="user:12345-..."
node ./poster.mjs
```

You get `photo.jpg`, one file per layer, `red-dress.png`, `poster-en.svg`, `poster-es.svg` and `poster-ja.svg`.

To make your own poster, change the prompts, the English lines and their translations in `poster.mjs`. Google writes a new SVG each time and may break the title at another place. The script then prints the lines it found, so you can put them into the list.

If a request stops with an error, [look for the result](https://useapi.net/docs/api-google-flow-v1/post-google-flow-tools-svg-editor?utm_source=github.com&utm_medium=referral&utm_campaign=google-flow-api#before-you-send-it-again) before you send it again: each run counts toward the day's limit.

---

Support: [Discord](https://discord.gg/w28uK3cnmF) · [Telegram](https://t.me/use_api) · [YouTube](https://www.youtube.com/@useapi-net)
