#!/usr/bin/env python3
"""Launch only the isolated Oaken preview. Never touches native Profile 1 or port6090."""
from pathlib import Path
import subprocess, socket, sys, urllib.request, json
root=Path(__file__).resolve().parent
unit='oaken-living-preview-web.service'
active=subprocess.run(['systemctl','--user','is-active','--quiet',unit]).returncode==0
if not active:
 with socket.socket() as s:
  try:s.bind(('127.0.0.1',6099))
  except OSError:raise SystemExit('Preview port6099 is occupied; leaving the existing process alone.')
 subprocess.run(['systemd-run','--user','--collect','--unit=oaken-living-preview-web','/usr/bin/python3','-m','http.server','6099','--bind','127.0.0.1','--directory',str(root)],check=True)
else:
 configured=subprocess.check_output(['systemctl','--user','show',unit,'-p','ExecStart','--value'],text=True)
 if str(root) not in configured:raise SystemExit('Existing preview belongs to another source path; no replacement performed.')
def desktop():
 helper=root/'companion-desktop.py'
 if subprocess.run(['systemctl','--user','is-active','--quiet','oaken-companion-desktop.service']).returncode!=0:
  subprocess.run(['systemd-run','--user','--collect','--unit=oaken-companion-desktop','/usr/bin/python3',str(helper)],check=True,stdout=subprocess.DEVNULL)
 subprocess.run(['/usr/bin/python3',str(helper),'prepare'],check=True)
 subprocess.run(['/usr/bin/python3',str(helper),'restore'],check=True)
try:
 pages=json.load(urllib.request.urlopen('http://127.0.0.1:9238/json/list',timeout=1))
 existing=[p for p in pages if p.get('type')=='page' and p.get('url','').startswith('http://127.0.0.1:6099/oaken-path.html')]
 if len(existing)>1:raise SystemExit('Multiple preview pages found; no window changed.')
 if existing:
  urllib.request.urlopen('http://127.0.0.1:9238/json/activate/'+existing[0]['id'],timeout=2).close()
  desktop();print('Existing isolated preview activated; no duplicate opened.');sys.exit(0)
except (OSError,ValueError):pass
# CDP may be temporarily unavailable while the existing app is still visible.
# Confirm absence with the same scoped KWin audit before opening anything.
audit=json.loads(subprocess.check_output(['/usr/bin/python3',str(root/'companion-desktop.py'),'snapshot'],text=True))
if audit.get('count',0)>1:raise SystemExit('Multiple preview windows found; no action taken.')
if audit.get('count')==1:
 desktop();print('Existing preview restored without CDP; no duplicate opened.');sys.exit(0)
profile=Path.home()/'.var/app/com.google.Chrome/config/oaken-living-preview'
profile.mkdir(mode=0o700,parents=True,exist_ok=True)
subprocess.Popen(['flatpak','run','com.google.Chrome','--user-data-dir='+str(profile),'--profile-directory=Default','--no-first-run','--no-default-browser-check','--remote-debugging-port=9238','--window-size=460,240','--app=http://127.0.0.1:6099/oaken-path.html?living-preview&companion&art=18'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL,start_new_session=True)

import time
for _ in range(30):
 time.sleep(.5)
 try:
  desktop();break
 except subprocess.SubprocessError:pass
