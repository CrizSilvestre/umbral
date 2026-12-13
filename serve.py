import os, http.server, functools
os.chdir(os.path.dirname(os.path.abspath(__file__)))
http.server.ThreadingHTTPServer(('127.0.0.1', int(os.environ.get('PORT', 8810))), functools.partial(http.server.SimpleHTTPRequestHandler, directory='.')).serve_forever()
