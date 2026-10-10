import QtQuick
import QtQuick.Window
import QtWebEngine
Window {
 // Experimental read-only host; not a replacement until input-region and redraw gates pass.
 id:orb; visible:true; width:460; height:240; x:20; y:180; color:"transparent"; title:"Oaken Path · Read-only desktop orb"
 flags: Qt.Tool | Qt.FramelessWindowHint | Qt.WindowStaysOnTopHint
 WebEngineView { id:web;anchors.fill:parent;backgroundColor:"transparent";url:"http://127.0.0.1:6090/inspect.html?overlay=1";settings.localStorageEnabled:false }
 Rectangle {anchors.top:parent.top;anchors.right:parent.right;width:76;height:23;radius:9;color:"#cc243c3d"
  Row {anchors.centerIn:parent;spacing:9
   Text {text:"↔";color:"#edd3a4";MouseArea{anchors.fill:parent;onPressed:orb.startSystemMove()}}
   Text {text:"−";color:"#edd3a4";MouseArea{anchors.fill:parent;onClicked:orb.showMinimized()}}
   Text {text:"×";color:"#edd3a4";MouseArea{anchors.fill:parent;onClicked:orb.close()}}
  }
 }
}
