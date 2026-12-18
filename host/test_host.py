import io
import json
import struct
import unittest

from zoom_app_launcher_host import commands_for, run


class CommandsFor(unittest.TestCase):
    def test_zoom_link_opens_and_brings_zoom_forward(self):
        url = "zoommtg://zoom.us/join?action=join&confno=1234567890&pwd=abc"
        self.assertEqual(
            commands_for({"url": url}),
            [
                ["/usr/bin/open", url],
                ["/usr/bin/osascript", "-e", 'tell application id "us.zoom.xos" to activate'],
            ],
        )

    def test_anything_else_runs_nothing(self):
        for url in ["https://example.com", "file:///etc/passwd", "/Applications/Calculator.app", ""]:
            self.assertEqual(commands_for({"url": url}), [], url)
        self.assertEqual(commands_for({}), [])


class Run(unittest.TestCase):
    def test_replies_in_chromes_length_prefixed_json(self):
        body = json.dumps({"url": "https://example.com"}).encode()
        stdin = io.BytesIO(struct.pack("<I", len(body)) + body)
        stdout = io.BytesIO()

        run(stdin, stdout)

        reply = stdout.getvalue()
        (length,) = struct.unpack("<I", reply[:4])
        self.assertEqual(json.loads(reply[4 : 4 + length]), {"ok": False})


if __name__ == "__main__":
    unittest.main()
