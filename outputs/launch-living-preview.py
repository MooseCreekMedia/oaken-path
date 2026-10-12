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
try:
 pages=json.load(urllib.request.urlopen('http://127.0.0.1:9238/json/list',timeout=1))
 existing=[p for p in pages if p.get('type')=='page' and p.get('url','').startswith('http://127.0.0.1:6099/oaken-path.html')]
 if existing:
  urllib.request.urlopen('http://127.0.0.1:9238/json/activate/'+existing[0]['id'],timeout=2).close()
  print('Existing isolated preview activated; no duplicate opened.');sys.exit(0)
except (OSError,ValueError):pass
profile=Path.home()/'.var/app/com.google.Chrome/config/oaken-living-preview'
profile.mkdir(mode=0o700,parents=True,exist_ok=True)
subprocess.Popen(['flatpak','run','com.google.Chrome','--user-data-dir='+str(profile),'--profile-directory=Default','--no-first-run','--no-default-browser-check','--remote-debugging-port=9238','--window-size=460,240','--app=http://127.0.0.1:6099/oaken-path.html?living-preview'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL,start_new_session=True)
