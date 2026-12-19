import json, os, sys
from urllib.error import HTTPError
from urllib.request import Request, urlopen

# Sends brief.txt (or the file named as the first argument) to Google Flow Agent
# and prints the chatId that collect.py needs.
brief = open(sys.argv[1] if len(sys.argv) > 1 else "brief.txt", encoding="utf-8").read().strip()

request = Request(
    "https://api.useapi.net/v1/google-flow/agent/chats",
    data=json.dumps({"message": brief}).encode("utf-8"),
    headers={
        "Authorization": "Bearer " + os.environ["USEAPI_TOKEN"],
        "Content-Type": "application/json",
    },
    method="POST",
)
try:
    print(json.load(urlopen(request))["chatId"])
except HTTPError as error:
    sys.exit(f"HTTP {error.code}: {error.read().decode('utf-8', 'replace')}")
