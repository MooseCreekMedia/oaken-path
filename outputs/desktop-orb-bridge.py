#!/usr/bin/env python3
"""Optional ephemeral localhost snapshot relay. No simulation, saves, commands or services."""
import argparse,json,secrets,time,threading,signal
from pathlib import Path
from http.server import BaseHTTPRequestHandler,ThreadingHTTPServer
p=argparse.ArgumentParser();p.add_argument('--origin',default='http://127.0.0.1:6090');p.add_argument('--port',type=int,default=6098);p.add_argument('--directory',type=Path,default=Path(__file__).parent);a=p.parse_args()
assert a.origin in ('http://127.0.0.1:6090','http://127.0.0.1:6097')
token=secrets.token_urlsafe(32);latest=None;stamp=0;lock=threading.Lock();config=a.directory/'overlay-session.json'
# Bind before publishing a session; never overwrite another running relay config.
class Handler(BaseHTTPRequestHandler):
 def log_message(self,*args):pass
 def respond(self,status=200):
  self.send_response(status);self.send_header('Access-Control-Allow-Origin',a.origin);self.send_header('Access-Control-Allow-Headers','Content-Type,X-Oaken-Token');self.send_header('Cache-Control','no-store');self.send_header('Content-Type','application/json');self.end_headers()
 def do_OPTIONS(self):
  if self.headers.get('Origin')!=a.origin:self.send_error(403);return
  self.respond(204)
 def authorized(self):return self.path=='/frame' and self.headers.get('X-Oaken-Token')==token and self.headers.get('Origin')==a.origin
 def do_POST(self):
  global latest,stamp
  if not self.authorized():self.send_error(403);return
  n=int(self.headers.get('Content-Length','0'))
  if not 0<n<65536:self.send_error(413);return
  try:
   data=json.loads(self.rfile.read(n));assert data.get('kind')=='frame' and isinstance(data.get('projection',{}).get('s'),dict)
  except Exception:self.send_error(400);return
  with lock:
   if latest and latest.get('owner')!=data.get('owner') and time.monotonic()-stamp<3:self.respond(409);return
   latest=data;stamp=time.monotonic()
  self.respond(204)
 def do_GET(self):
  if not self.authorized():self.send_error(403);return
  with lock:data=latest if time.monotonic()-stamp<3 else None
  self.respond();self.wfile.write(json.dumps(data).encode())
server=ThreadingHTTPServer(('127.0.0.1',a.port),Handler)
config.write_text(json.dumps({'endpoint':f'http://127.0.0.1:{a.port}','token':token}));config.chmod(0o600)
def stop(*args):raise SystemExit(0)
signal.signal(signal.SIGTERM,stop)
try:server.serve_forever()
finally:config.unlink(missing_ok=True)
