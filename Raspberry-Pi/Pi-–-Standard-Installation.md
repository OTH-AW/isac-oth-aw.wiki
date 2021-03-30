## Pi Aufsetzen

1. SD-KCard formatieren
2. __Raspbian Buster Lite__ installieren (geht auch mit anderen, habs aber nur mit diesem OS getestet)
3. falls nicht vorhanden leeres textfile mit namen __"ssh"__ im Haupt-Verzeichnis der **boot** Partition ablegen (diese sollte beim anstecken der SD-Karte von allen OS angezeigt werden).
Dieses File aktiviert die SSH-Verbindung für den Pi 
4. SD-Card in den Pi einlegen
5. Pi an Strom anschließen
6. Pi mit Router verbinden (bei mir mit LAN)
7. Webcam anschließen


## Login

Die Verbindung auf den Pi erfolgt über SSH von jedem beliebibigen Rechner im selben Netzwerk

1. IP Adresse des Pi finden und über ssh darauf verbinden

1. Anmelden  
username: pi  
passoword: raspberry

## Software auf dem Pi

1. apt-get updaten  
		
		apt-get update

2. Installieren der nötigen Programme 

		apt-get install fswebcam
		apt-get install motion
