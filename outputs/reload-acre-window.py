#!/usr/bin/env python3
"""Refresh only the owned Acre app window. Default is a read-only dry run."""
import json,pathlib,subprocess,time,uuid,sys
ROOT=pathlib.Path(__file__).resolve().parent
NAME='Wayfarer’s Acre'
def cmd(args):return subprocess.check_output(args,text=True).strip()
def script(source):
 marker='ACRE_REFRESH_'+uuid.uuid4().hex
 path=ROOT.parent/'work'/'acre-refresh-probe.js'
 path.write_text(source.replace('MARKER',marker))
 subprocess.run(['qdbus6','org.kde.KWin','/Scripting','unloadScript','acre-refresh'],capture_output=True)
 cmd(['qdbus6','org.kde.KWin','/Scripting','loadScript',str(path),'acre-refresh'])
 cmd(['qdbus6','org.kde.KWin','/Scripting','start'])
 for _ in range(20):
  rows=[line.split(marker+' ',1)[1] for line in cmd(['journalctl','--user','-n','300','-o','cat']).splitlines() if marker+' ' in line]
  if rows:return json.loads(rows[-1])
  time.sleep(.1)
 raise RuntimeError('No desktop audit response')
def snapshot():return script("print('MARKER '+JSON.stringify(workspace.windowList().map(w=>({id:String(w.internalId),owned:w.caption==='Wayfarer’s Acre',app:String(w.resourceClass),g:w.frameGeometry}))));")
before=snapshot();owned=[w for w in before if w['owned']]
if len(owned)!=1:raise SystemExit('Expected exactly one owned Acre window; no action taken')
if '--apply' not in sys.argv:
 print(json.dumps({'dryRun':True,'ownedWindowCount':1,'willPreserveProfile':'Profile 1','unrelatedWindows':len(before)-1}));raise SystemExit(0)
# Graceful close sends the app pagehide/save event; never kill Chrome processes.
result=script("const a=workspace.windowList().filter(w=>w.caption==='Wayfarer’s Acre');if(a.length===1)a[0].closeWindow();print('MARKER '+JSON.stringify({closed:a.length===1}));")
if not result['closed']:raise SystemExit('Window changed; not relaunched')
for _ in range(30):
 if not any(w['owned'] for w in snapshot()):break
 time.sleep(.2)
else:raise SystemExit('Existing game window did not close; duplicate prevented')
subprocess.run(['flatpak','run','com.google.Chrome','--profile-directory=Profile 1','--app=http://127.0.0.1:6090/oaken-path.html'],check=True,stdout=subprocess.DEVNULL)
for _ in range(60):
 after=snapshot()
 if sum(w['owned'] for w in after)==1:break
 time.sleep(.2)
else:raise SystemExit('Relaunched window not found; inspect manually')
other=lambda rows:{w['id']:w['g'] for w in rows if not w['owned'] and w['app']!='qml6'}
report={'refreshed':True,'oneOwnedWindow':True,'unrelatedGeometryUnchanged':other(before)==other(after),'gameGeometry':[w['g'] for w in after if w['owned']]}
(ROOT/'ASSIGNMENT-GAME-REFRESH.json').write_text(json.dumps(report,indent=2))
print(json.dumps(report))
