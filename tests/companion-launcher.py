"""No browser/process mutations: verify duplicate prevention during CDP outages."""
import io, json, pathlib, runpy, subprocess, unittest
from unittest.mock import patch
SCRIPT=pathlib.Path(__file__).resolve().parents[1]/'outputs/launch-living-preview.py'
class LaunchTests(unittest.TestCase):
 def check(self,pages=None,count=1):
  def http(url,**kwargs):
   if pages is None:raise OSError('CDP unavailable')
   return io.BytesIO(json.dumps(pages).encode())
  def output(args,**kwargs):
   if 'ExecStart' in ' '.join(args):return str(SCRIPT.parent)
   return json.dumps({'count':count})
  with patch('urllib.request.urlopen',side_effect=http),patch('subprocess.check_output',side_effect=output),patch('subprocess.run',return_value=subprocess.CompletedProcess([],0)),patch('subprocess.Popen') as spawn,patch('time.sleep'):
   with self.assertRaises(SystemExit):runpy.run_path(str(SCRIPT),run_name='__main__')
   spawn.assert_not_called()
 def test_cdp_outage_existing_window(self):self.check()
 def test_cdp_outage_duplicate_windows(self):self.check(count=2)
 def test_duplicate_pages(self):self.check(pages=[{'type':'page','id':str(i),'url':'http://127.0.0.1:6099/oaken-path.html?living-preview&companion'} for i in range(2)])
 def test_existing_page(self):self.check(pages=[{'type':'page','id':'owned','url':'http://127.0.0.1:6099/oaken-path.html?living-preview&companion'}])
if __name__=='__main__':unittest.main()
