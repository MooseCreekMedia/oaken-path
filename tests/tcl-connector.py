"""Reject absent/ambiguous TVs; identify by actual EDID vendor, never historic geometry."""
import pathlib,runpy,tempfile,unittest
from unittest.mock import patch,MagicMock
class ConnectorTests(unittest.TestCase):
 def test_identification_and_refusal(self):
  with tempfile.TemporaryDirectory() as tmp,patch.object(pathlib.Path,'home',return_value=pathlib.Path(tmp)):
   fn=runpy.run_path(str(pathlib.Path(__file__).resolve().parents[1]/'outputs/companion-desktop.py'))['tcl_connector']
   data=bytearray(128);data[8:10]=((20<<10)|(3<<5)|12).to_bytes(2,'big')
   p=MagicMock();p.read_bytes.return_value=bytes(data);p.parent.name='card0-DP-1';p.parent.__truediv__.return_value.read_text.return_value='connected'
   with patch.object(pathlib.Path,'glob',return_value=[p]):self.assertEqual(fn(),'DP-1')
   for found in ([],[p,p]):
    with patch.object(pathlib.Path,'glob',return_value=found),self.assertRaises(RuntimeError):fn()
   p.parent.__truediv__.return_value.read_text.return_value='disconnected'
   with patch.object(pathlib.Path,'glob',return_value=[p]),self.assertRaises(RuntimeError):fn()
if __name__=='__main__':unittest.main()
