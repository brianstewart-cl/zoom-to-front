#!/usr/bin/env python3
import json
import struct
import subprocess
import sys


def commands_for(message):
    url = message.get("url", "")
    if not url.startswith("zoommtg://"):
        return []
    return [
        ["/usr/bin/open", url],
        ["/usr/bin/osascript", "-e", 'tell application id "us.zoom.xos" to activate'],
    ]


def run(stdin, stdout):
    (length,) = struct.unpack("<I", stdin.read(4))
    message = json.loads(stdin.read(length))
    commands = commands_for(message)
    for command in commands:
        subprocess.run(command, check=False)
    reply = json.dumps({"ok": bool(commands)}).encode()
    stdout.write(struct.pack("<I", len(reply)) + reply)
    stdout.flush()


if __name__ == "__main__":
    run(sys.stdin.buffer, sys.stdout.buffer)
