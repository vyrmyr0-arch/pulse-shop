#!/usr/bin/env python3
"""Tiny static server for the slop game. Binds all interfaces so Tailscale can reach it."""
import http.server, socketserver, os, sys

PORT = int(os.environ.get("SHOP_PORT", "8790"))
DIR = os.path.dirname(os.path.abspath(__file__))

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory=DIR, **kw)
    def log_message(self, *a):  # quiet
        pass

class Server(socketserver.ThreadingTCPServer):
    allow_reuse_address = True
    daemon_threads = True

if __name__ == "__main__":
    with Server(("0.0.0.0", PORT), Handler) as httpd:
        print(f"slop-game serving on 0.0.0.0:{PORT}")
        httpd.serve_forever()