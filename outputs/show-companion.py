#!/usr/bin/env python3
"""One-window TV/Deck presentation; never starts another simulation alongside an existing one."""
import pathlib,subprocess,sys
root=pathlib.Path(__file__).resolve().parent
action=sys.argv[1] if len(sys.argv)==2 else ''
if action not in ('tcl','mini'):raise SystemExit('Usage: show-companion.py tcl|mini')
# Identify the TV before even activating/reopening the companion.
if action=='tcl':
 import runpy
 runpy.run_path(str(root/'companion-desktop.py'))['tcl_connector']()
subprocess.run(['/usr/bin/python3',str(root/'launch-living-preview.py')],check=True)
subprocess.run(['/usr/bin/python3',str(root/'companion-desktop.py'),action],check=True)
