#!/usr/bin/env python3
"""Local preview server.

`python3 -m http.server` sends no Cache-Control header, so browsers are free to
heuristically cache the page and its stylesheet — which is exactly how a fresh
build looks stale in a preview window. This serves the same directory with
no-store on the document and a short, always-revalidated cache on assets.
"""
import functools
import http.server
import os
import sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'site')


class Handler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        path = self.path.split('?', 1)[0]
        if path.endswith(('.css', '.js', '.glb', '.woff2', '.jpg', '.webp', '.svg', '.png')):
            self.send_header('Cache-Control', 'no-cache, must-revalidate')
        else:
            self.send_header('Cache-Control', 'no-store, must-revalidate')
        self.send_header('X-Content-Type-Options', 'nosniff')
        super().end_headers()

    def log_message(self, fmt, *args):  # quieter than the stock logger
        if not self.path.endswith(('.woff2', '.jpg', '.webp', '.png')):
            super().log_message(fmt, *args)


def main():
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8080
    handler = functools.partial(Handler, directory=os.path.normpath(ROOT))
    server = http.server.ThreadingHTTPServer(('0.0.0.0', port), handler)
    print(f'serving {os.path.normpath(ROOT)} on http://0.0.0.0:{port} (no-store)', flush=True)
    server.serve_forever()


if __name__ == '__main__':
    main()
