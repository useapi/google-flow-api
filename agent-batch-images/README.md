# 15 matching images from one prompt: Google Flow Agent API (Python)

Describe a whole set of images once and let Google Flow Agent plan and make it, through the [Google Flow API](https://useapi.net/docs/api-google-flow-v1/agent?utm_source=github.com&utm_medium=referral&utm_campaign=google-flow-api). The example makes 15 vintage postcards from a town that does not exist, with [Nano Banana 3](https://useapi.net/docs/api-google-flow-v1?utm_source=github.com&utm_medium=referral&utm_campaign=google-flow-api), and downloads every image.

Full walkthrough: **[How to Make 15 Matching Images from One Prompt with the Google Flow API](https://useapi.net/docs/articles/google-flow-batch-images?utm_source=github.com&utm_medium=referral&utm_campaign=google-flow-api)**

<img src="https://media.useapi.net/google-flow/2026-12-18-batch-images-article/lantern-bay-15-postcards.jpg" alt="15 postcards of Lantern Bay in one style, made from one message" width="900">

## Files

- `brief.txt` is the message we sent: what changes from image to image, what stays the same, the lettering, the shape and a list at the end.
- `send.py` sends the brief to [`POST /agent/chats`](https://useapi.net/docs/api-google-flow-v1/post-google-flow-agent-chats?utm_source=github.com&utm_medium=referral&utm_campaign=google-flow-api) and prints the `chatId`.
- `collect.py` reads the chat with [`GET /agent/chats/chatId`](https://useapi.net/docs/api-google-flow-v1/get-google-flow-agent-chats-chatId?utm_source=github.com&utm_medium=referral&utm_campaign=google-flow-api) until the agent is done, downloads every image as `01.jpg`, `02.jpg` and so on, and prints the agent's list of names and captions. The order of the files can differ from the agent's own numbering.

## Prerequisites

- [Python](https://www.python.org) 3.x (standard library only, no dependencies to install)
- A useapi.net [API token](https://useapi.net/docs/start-here/setup-useapi?utm_source=github.com&utm_medium=referral&utm_campaign=google-flow-api)
- A connected [Google Flow account](https://useapi.net/docs/start-here/setup-google-flow?utm_source=github.com&utm_medium=referral&utm_campaign=google-flow-api) (images work on a free Google account too, and use no Flow credits). A message to the agent uses one captcha, however many images it makes: your first account gets 300 free, after that you add [a captcha provider](https://useapi.net/docs/start-here/setup-google-flow?utm_source=github.com&utm_medium=referral&utm_campaign=google-flow-api#configure-captcha-providers)

## Usage

```bash
export USEAPI_TOKEN="user:12345-..."
python3 ./send.py
python3 ./collect.py "<chatId from send.py>"
```

Edit `brief.txt` to make your own set. Keep its structure: the plan first, what changes, what stays, the text on the image and the list at the end. To fix several images at once, send one more message to the same chat with [`POST /agent/chats/chatId/messages`](https://useapi.net/docs/api-google-flow-v1/post-google-flow-agent-chats-chatId-messages?utm_source=github.com&utm_medium=referral&utm_campaign=google-flow-api) and run `collect.py` again in a new folder. It downloads the images of the last message. The article shows an example.

The script waits and tries again when the API is busy or the connection drops. If it stops with an error, look up its code in [Errors](https://useapi.net/docs/api-google-flow-v1/agent?utm_source=github.com&utm_medium=referral&utm_campaign=google-flow-api#errors). You can run `collect.py` again with the same `chatId` at any time.

---

Support: [Discord](https://discord.gg/w28uK3cnmF) · [Telegram](https://t.me/use_api) · [YouTube](https://www.youtube.com/@useapi-net)
