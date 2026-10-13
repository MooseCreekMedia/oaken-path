#!/usr/bin/env python3
"""Scoped KWin controls for the isolated 6099 companion. No simulation or save writes."""
import json, os, pathlib, subprocess, threading, time, uuid, secrets, fcntl
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
os.umask(0o077)
STATE=pathlib.Path.home()/'.local/state/oaken-companion'; STATE.mkdir(parents=True,exist_ok=True,mode=0o700)
TITLE='Oaken Path — Living Preview'
LOCK=threading.Lock(); TOKEN=secrets.token_urlsafe(24)
def run(args): return subprocess.check_output(args,text=True,stderr=subprocess.DEVNULL).strip()
def tcl_connector():
 found=[]
 for p in pathlib.Path('/sys/class/drm').glob('card*-*/edid'):
  try:
   b=p.read_bytes()
   if len(b)<128 or (p.parent/'status').read_text().strip()!='connected':continue
   code=int.from_bytes(b[8:10],'big');vendor=''.join(chr(((code>>n)&31)+64) for n in (10,5,0))
   if vendor=='TCL':found.append(p.parent.name.split('-',1)[1])
  except OSError:continue
 if len(found)!=1:raise RuntimeError('Expected one connected EDID-identified TCL; mini unchanged')
 return found[0]
def kwin(action='snapshot'):
 with LOCK, (STATE/'control.lock').open('a') as lockfile:
  fcntl.flock(lockfile,fcntl.LOCK_EX)
  marker='OAKEN_COMPANION_'+uuid.uuid4().hex
  saved={}
  try:saved=json.loads((STATE/'geometry.json').read_text())
  except (OSError,ValueError):pass
  mode={}
  try:mode=json.loads((STATE/'tv-mode.json').read_text())
  except (OSError,ValueError):pass
  connector=tcl_connector() if action=='tcl' else ''
  js="""const a=workspace.windowList().filter(w=>w.caption===TITLE&&String(w.resourceClass).toLowerCase().includes('chrome'));let r={count:a.length};if(a.length===1){const w=a[0],action=ACTION,saved=SAVED,mode=MODE;let g=w.frameGeometry;
if(action==='tcl'){const tv=workspace.screens.find(s=>s.name===CONNECTOR);if(!tv){print(MARKER+' '+JSON.stringify({count:1,error:'TCL output not enabled; no move'}));throw new Error('TCL disabled');}r.mini=mode.mode==='tv'?mode.mini:{g:g,pinned:w.keepAbove};w.noBorder=true;w.frameGeometry=tv.geometry;w.keepAbove=true;w.minimized=false;workspace.activeWindow=w;r.mode='tv';r.target=tv.geometry;}
if(action==='mini'){const deck=workspace.screens.find(s=>s.name==='eDP-1');if(!deck)throw new Error('Deck panel unavailable');const old=mode.mini||saved;const d=deck.geometry;let m=old.g;const fits=m&&m.width<=1000&&m.height<=700&&m.x>=d.x&&m.y>=d.y&&m.x+m.width<=d.x+d.width&&m.y+m.height<=d.y+d.height;if(!fits)m={x:d.x+40,y:d.y+60,width:460,height:240};w.frameGeometry=m;w.noBorder=true;w.keepAbove=old.pinned!==false;w.minimized=false;workspace.activeWindow=w;r.mode='mini';r.target=m;}
if(action==='prepare'){w.noBorder=true;if(saved.g&&saved.g.width>=300&&saved.g.width<=1200&&saved.g.height>=180&&saved.g.height<=800){const s=workspace.screens.find(s=>saved.g.x+saved.g.width/2>=s.geometry.x&&saved.g.x+saved.g.width/2<s.geometry.x+s.geometry.width&&saved.g.y+saved.g.height/2>=s.geometry.y&&saved.g.y+saved.g.height/2<s.geometry.y+s.geometry.height);if(s)w.frameGeometry=saved.g;}w.keepAbove=saved.pinned!==false;}
if(action==='restore'){w.minimized=false;workspace.activeWindow=w;}
if(action==='hide')w.minimized=true;
if(action==='pin')w.keepAbove=!w.keepAbove;
if(action==='move'){w.minimized=false;workspace.activeWindow=w;workspace.slotWindowMove();}
if(action==='resize'){w.minimized=false;workspace.activeWindow=w;workspace.slotWindowResize();}
if(action==='smaller'||action==='larger'){const k=action==='larger'?1.15:1/1.15;w.frameGeometry={x:g.x,y:g.y,width:Math.max(300,Math.min(1000,Math.round(g.width*k))),height:Math.max(180,Math.min(700,Math.round(g.height*k)))};}
r.count=1;r.g=w.frameGeometry;r.pinned=w.keepAbove;r.frameless=w.noBorder;r.minimized=w.minimized;}print(MARKER+' '+JSON.stringify(r));"""
  for k,v in {'TITLE':TITLE,'ACTION':action,'SAVED':saved,'MODE':mode,'CONNECTOR':connector,'MARKER':marker}.items():js=js.replace(k,json.dumps(v))
  path=STATE/'control.js';path.write_text(js)
  subprocess.run(['qdbus6','org.kde.KWin','/Scripting','unloadScript','oaken-companion-control'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
  run(['qdbus6','org.kde.KWin','/Scripting','loadScript',str(path),'oaken-companion-control']);run(['qdbus6','org.kde.KWin','/Scripting','start'])
  for _ in range(20):
   rows=[s.split(marker+' ',1)[1] for s in run(['journalctl','--user','-n','150','-o','cat']).splitlines() if marker+' ' in s]
   if rows:
    result=json.loads(rows[-1])
    if result.get('error'):raise RuntimeError(result['error'])
    if result.get('mode'):
     mode={'mode':result['mode'],'mini':result.get('mini',mode.get('mini',saved))};(STATE/'tv-mode.json').write_text(json.dumps(mode))
    if result.get('count')==1 and mode.get('mode')!='tv':
     tmp=STATE/'geometry.tmp';tmp.write_text(json.dumps(result));tmp.replace(STATE/'geometry.json')
    return result
   time.sleep(.1)
  raise RuntimeError('KWin response unavailable')
class Handler(BaseHTTPRequestHandler):
 def log_message(self,*args):pass
 def allowed(self):return self.headers.get('Origin')=='http://127.0.0.1:6099'
 def reply(self,code,data):
  self.send_response(code);self.send_header('Content-Type','application/json');self.send_header('Access-Control-Allow-Origin','http://127.0.0.1:6099');self.send_header('Cache-Control','no-store');self.end_headers();self.wfile.write(json.dumps(data).encode())
 def do_OPTIONS(self):
  if not self.allowed():self.reply(403,{});return
  self.send_response(204);self.send_header('Access-Control-Allow-Origin','http://127.0.0.1:6099');self.send_header('Access-Control-Allow-Methods','GET, POST');self.send_header('Access-Control-Allow-Headers','Content-Type, X-Oaken-Companion');self.end_headers()
 def do_GET(self):
  if self.path!='/session' or not self.allowed():self.reply(403,{});return
  self.reply(200,{'token':TOKEN,'presentation':'frameless-opaque'})
 def do_POST(self):
  if self.path!='/control' or not self.allowed() or self.headers.get('X-Oaken-Companion')!=TOKEN:self.reply(403,{});return
  try:
   n=int(self.headers.get('Content-Length','0'))
   if not 0<n<256:raise ValueError('Invalid request size')
   action=json.loads(self.rfile.read(n)).get('action')
   if action not in ('move','resize','pin','smaller','larger','hide','restore','snapshot','tcl','mini'):raise ValueError('Unsupported control')
   result=kwin(action);self.reply(200 if result.get('count')==1 else 409,result)
  except (ValueError,OSError,RuntimeError,subprocess.SubprocessError):self.reply(503,{'error':'Scoped desktop control unavailable; no other window was selected.'})
def remember():
 while True:
  time.sleep(15)
  try:kwin()
  except Exception:pass
if __name__=='__main__':
 import sys
 if len(sys.argv)>1:print(json.dumps(kwin(sys.argv[1])));raise SystemExit()
 server=ThreadingHTTPServer(('127.0.0.1',6107),Handler)
 threading.Thread(target=remember,daemon=True).start();server.serve_forever()
