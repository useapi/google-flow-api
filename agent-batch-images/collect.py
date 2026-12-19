import json, os, sys, time
from urllib.parse import quote
from urllib.request import Request, urlopen, urlretrieve

url = "https://api.useapi.net/v1/google-flow/agent/chats/" + quote(sys.argv[1], safe="")
headers = {"Authorization": "Bearer " + os.environ["USEAPI_TOKEN"]}

while True:
    chat = json.load(urlopen(Request(url, headers=headers)))
    if chat["status"] != "running":
        break
    time.sleep(5)

if chat["status"] != "idle":
    sys.exit(f"{chat['status']}: {chat['lastError'] or chat['pendingApproval']}")

turn = chat["turns"][-1]
for number, item in enumerate(turn["media"], start=1):
    if item["status"] == "completed":
        urlretrieve(item["url"], f"{number:02}.jpg")
    else:
        print(f"Image {number} was not made: {item['status']}")

print("\n".join(part["text"] for part in turn["agent"] if part["kind"] == "text"))
