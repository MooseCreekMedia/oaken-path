import subprocess,json,pathlib,threading,time,ctypes
# X11 pointer sampling disabled: this desktop uses Wayland.
out=pathlib.Path(__file__).with_name('monkey-surfaces.json')
p=subprocess.Popen(['journalctl','--user','-b','-n','0','-f','-o','cat'],stdout=subprocess.PIPE,text=True)
for line in p.stdout:
 if 'MONKEY_SURFACES ' in line:
  try:
   data=json.loads(line.split('MONKEY_SURFACES ',1)[1]);temp=out.with_suffix('.tmp');temp.write_text(json.dumps(data));temp.replace(out)
  except (ValueError,OSError):pass
