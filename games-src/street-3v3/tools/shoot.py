import sys, http.server, threading, functools, os
from playwright.sync_api import sync_playwright
root=os.path.join(os.path.dirname(__file__),'..','public')
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a): pass
def serve(port=8899):
    h=http.server.ThreadingHTTPServer(('127.0.0.1',port),functools.partial(H,directory=root)); threading.Thread(target=h.serve_forever,daemon=True).start()
ARGS=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]
