"""Ephemeral relay security/lifecycle test; no native state or desktop access."""
import subprocess,tempfile,pathlib,time,json,urllib.request,urllib.error
with tempfile.TemporaryDirectory(prefix='oaken-relay-') as folder:
 p=subprocess.Popen(['python3','outputs/desktop-orb-bridge.py','--port','6099','--origin','http://127.0.0.1:6097','--directory',folder],stdout=subprocess.DEVNULL)
 config=pathlib.Path(folder)/'overlay-session.json'
 try:
  for _ in range(60):
   if config.exists():break
   time.sleep(.05)
  data=json.loads(config.read_text());assert config.stat().st_mode&0o777==0o600
  def request(method='GET',body=None,token=data['token'],origin='http://127.0.0.1:6097'):
   req=urllib.request.Request(data['endpoint']+'/frame',data=json.dumps(body).encode() if body else None,method=method,headers={'Origin':origin,'X-Oaken-Token':token,'Content-Type':'application/json'})
   try:
    with urllib.request.urlopen(req) as response:return response.status,response.read()
   except urllib.error.HTTPError as e:return e.code,e.read()
  assert request(token='wrong')[0]==403
  assert request(origin='https://example.com')[0]==403
  assert request()==(200,b'null')
  frame={'kind':'frame','owner':'owner-one','projection':{'s':{'t':1}}}
  assert request('POST',frame)[0]==204
  assert json.loads(request()[1])==frame
  assert request('POST',{**frame,'owner':'owner-two'})[0]==409
  time.sleep(3.1);assert request()==(200,b'null')
 finally:p.terminate();p.wait(timeout=5)
 assert not config.exists()
print('PASS relay localhost auth/origin, single active owner, expiry, private token cleanup')
