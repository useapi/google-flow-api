import json, os, sys, time
from http.client import IncompleteRead
from urllib.error import HTTPError
from urllib.parse import quote
from urllib.request import Request, urlopen

url = "https://api.useapi.net/v1/google-flow/agent/chats/" + quote(sys.argv[1], safe="")
headers = {"Authorization": "Bearer " + os.environ["USEAPI_TOKEN"]}

def get(url, headers={}):
    for wait in (5, 10, 20, 40, 60, None):
        try:
            return urlopen(Request(url, headers=headers), timeout=120).read()
        except HTTPError as error:
            # 429 and 5xx pass by themselves, anything else does not
            if wait is None or error.code != 429 and error.code < 500:
                sys.exit(f"HTTP {error.code}: {error.read().decode(errors='replace')[:500]}")
            wait = max(wait, int(error.headers.get("Retry-After", 0)))
        except (OSError, IncompleteRead) as error:
            if wait is None:
                sys.exit(f"Connection failed: {error}")
        time.sleep(wait)

while True:
    chat = json.loads(get(url, headers))
    if chat["status"] != "running":
        break
    time.sleep(5)

if chat["status"] != "idle":
    sys.exit(f"{chat['status']}: {chat['lastError'] or chat['pendingApproval']}")

turn = chat["turns"][-1]
for number, item in enumerate(turn["media"], start=1):
    if item["status"] == "completed":
        image = get(item["url"])
        with open(f"{number:02}.jpg", "wb") as file:
            file.write(image)
    else:
        print(f"Image {number} was not made: {item['status']}")

print("\n".join(part["text"] for part in turn["agent"] if part["kind"] == "text"))
