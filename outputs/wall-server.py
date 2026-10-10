#!/usr/bin/env python3
import http.server,json,pathlib,subprocess,threading,time,os
ROOT=pathlib.Path(__file__).resolve().parent
frame=None
game_display=':1'
condition=threading.Condition()
PET_FILE=ROOT/'companion.json'
pet={'kind':'monkey','hat':'none','color':'#84b6a3','kills':0,'recall':0}
try:pet.update(json.loads(PET_FILE.read_text()))
except (OSError,ValueError):pass
PET_FILE.write_text(json.dumps(pet))
def capture():
 global frame,game_display
 while True:
  try:
   data=json.loads(subprocess.check_output(['pw-dump']))
   pid=int(subprocess.check_output(['systemctl','--user','show','hy300-lootborne','--property=MainPID','--value']))
   client=next(x for x in data if int(x.get('info',{}).get('props',{}).get('application.process.id',-1))==pid)
   game_display=client['info']['props'].get('window.x11.display',':1')
   node=next(x['id'] for x in data if x.get('info',{}).get('props',{}).get('node.name')=='gamescope' and x['info']['props'].get('client.id')==client['id'])
   args=['gst-launch-1.0','-q','pipewiresrc','path='+str(node),'!','videoconvert','!','videocrop','left=420','right=420','top=190','bottom=205','!','videoscale','!','video/x-raw,width=380,height=285','!','videorate','!','video/x-raw,framerate=10/1','!','jpegenc','quality=80','!','fdsink','fd=1']
   p=subprocess.Popen(args,stdout=subprocess.PIPE,stderr=subprocess.DEVNULL)
   buf=b''
   while chunk:=p.stdout.read(4096):
    buf+=chunk
    while True:
     start=buf.find(b'\xff\xd8');end=buf.find(b'\xff\xd9',max(0,start))
     if start<0 or end<0:break
     with condition:frame=buf[start:end+2];condition.notify_all()
     buf=buf[end+2:]
    if len(buf)>2_000_000:buf=b''
   p.wait()
  except (StopIteration,ValueError,OSError,subprocess.SubprocessError):pass
  time.sleep(2)
class Handler(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
 def __init__(self,*a,**kw):super().__init__(*a,directory=str(ROOT),**kw)
 def end_headers(self):
  self.send_header('Cache-Control','no-store')
  super().end_headers()
 def do_POST(self):
  if self.path not in ['/inspect','/recenter','/back','/companion']:self.send_error(404);return
  origin=self.headers.get('Origin','')
  if origin!='http://127.0.0.1:6090':self.send_error(403);return
  if self.path=='/companion':
   try:
    length=int(self.headers.get('Content-Length','0'))
    if not 0<length<2048:raise ValueError()
    data=json.loads(self.rfile.read(length))
    import re
    if data.get('kind') not in ['monkey','fox'] or data.get('hat') not in ['none','cap','leaf','crown'] or not re.fullmatch(r'#[0-9a-fA-F]{6}',data.get('color','')):raise ValueError()
    kills=max(pet.get('kills',0),min(100000,int(data.get('kills',0))))
    pet.update(kind=data['kind'],hat=data['hat'] if kills>={'leaf':10,'crown':20}.get(data['hat'],0) else 'none',color=data['color'],kills=kills)
    if data.get('clean') is True:pet['clean']=int(time.time()*1000)
    if data.get('preview') in ['walk','peek','eat','sleep','cook','hang','climb','jump']:
     pet['preview']={'action':data['preview'],'stamp':int(time.time()*1000),'expires':int(time.time()*1000)+20000}
    if data.get('recall'):pet['recall']=int(data['recall']);subprocess.run(['systemctl','--user','start','hy300-monkey'],capture_output=True);subprocess.run(['qdbus6','org.kde.kglobalaccel','/component/kwin','org.kde.kglobalaccel.Component.invokeShortcut','HY300 Recall Pet'],capture_output=True)
    tmp=PET_FILE.with_suffix('.tmp');tmp.write_text(json.dumps(pet));tmp.replace(PET_FILE)
    body=json.dumps(pet).encode();self.send_response(200);self.send_header('Content-Type','application/json');self.send_header('Content-Length',str(len(body)));self.end_headers();self.wfile.write(body);return
   except (ValueError,TypeError,OSError):self.send_error(400,'Invalid companion settings');return
  r=subprocess.run(['qdbus6','org.kde.kglobalaccel','/component/kwin','org.kde.kglobalaccel.Component.invokeShortcut','HY300 Back Wall' if self.path=='/back' else 'HY300 Recenter' if self.path=='/recenter' else 'HY300 Game Inspect'],capture_output=True)
  if r.returncode:self.send_error(503,'Game controls are unavailable');return
  if self.path=='/back':
   env={**os.environ,'DISPLAY':game_display}
   try:
    ids=subprocess.check_output(['xdotool','search','--onlyvisible','--name','^Lootborne$'],env=env,text=True).split()
    for wid in ids:
     subprocess.run(['xdotool','windowmove',wid,'0','0','windowsize',wid,'1920','1080'],env=env,timeout=2,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
   except (OSError,subprocess.SubprocessError):pass
  subprocess.run(['xdotool','mousemove','0','0'],env={**os.environ,'DISPLAY':game_display},stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
  self.send_response(204);self.end_headers()
 def do_GET(self):
  if self.path.split('?')[0]=='/game.jpg':
   jpeg=frame
   if not jpeg:self.send_error(503);return
   self.send_response(200);self.send_header('Content-Type','image/jpeg');self.send_header('Cache-Control','no-store');self.send_header('Content-Length',str(len(jpeg)));self.end_headers();self.wfile.write(jpeg);return
  if self.path.split('?')[0]!='/game.mjpg':return super().do_GET()
  self.send_response(200);self.send_header('Content-Type','multipart/x-mixed-replace; boundary=frame');self.send_header('Cache-Control','no-store');self.end_headers()
  try:
   while True:
    with condition:
     condition.wait(timeout=3);jpeg=frame
    if jpeg:self.wfile.write(b'--frame\r\nContent-Type: image/jpeg\r\nContent-Length: '+str(len(jpeg)).encode()+b'\r\n\r\n'+jpeg+b'\r\n');self.wfile.flush()
  except (BrokenPipeError,ConnectionResetError):pass
threading.Thread(target=capture,daemon=True).start()
http.server.ThreadingHTTPServer(('127.0.0.1',6090),Handler).serve_forever()
