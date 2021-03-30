# RC522 Board

## Überblick zu RC522 Board und zugehöriger Bibliothek

### RC522

Bei dem RC522 Board handelt es sich um ein RFID Modul welches mit dem Mifare Protokoll arbeitet. Das Board kommuniziert über die Standardfrequenz von 13,56MHz und SPI. Benötigt wird eine Spannungsversorgung von 3,3V.

![Modul](uploads/f67a303eda97cb4b3984bf74ffd77b26/Screenshot__2_.png)


Der Anschluss über SPI erfolgt wie im Bild dargestellt:
![SPI Anschluss](uploads/a74d15b7db912aa55a29978d80a43507/Screenshot__3_.png)



### MFRC522 Bibliothek

Bei MFRC522[[1\]](#_ftn1) handelt es sich um eine Bibliothek, welche speziell für das RC522 Modul programmiert wurde. Die Bibliothek gibt es in C und in Python. Wir haben uns für Python entschieden, da es bereits im Projekt verwendet wurde und einfache Lösungen für Probleme bietet.

Einige Funktionen die einem zur Verfügung stehen:

````python
# Get the UID of the card  
(status,uid) = MIFAREReader.MFRC522_Anticoll()  
 
# Authenticate  
status = MIFAREReader.MFRC522_Auth(MIFAREReader.PICC_AUTHENT1A, 8, key, uid)  
	  
# Read block 8  
MIFAREReader.MFRC522_Read(8)  
	  
# Write the data  
MIFAREReader.MFRC522_Write(8, data)  
````

SimpleMFRC522[[2\]](#_ftn2) ermöglicht sehr einfaches und schnelles Schreiben bzw. Lesen:

````python
import RPi.GPIO as GPIO  
import sys  
sys.path.append('/root/isac/MFRC522-python')  
from mfrc522 import SimpleMFRC522  
reader = SimpleMFRC522()  

try:  
    while True:  
  
    	text = input('Geben Sie nun Ihre Daten ein: ')  
    	print("Halten Sie nun die Karte oder den Clip an dem Sensor.")  
    	id, text = reader.write(text)  
    	print("Daten erfolgreich uebertragen.")  
		print(id)  
		print(text)  
		break  
		finally:  
		GPIO.cleanup()  

````



## Probleme bei der Verwendung des Moduls und der Bibliothek

### MFRC522

Da die Bibliothek für Mifare Classic Tags ausgelegt ist, sind mehrere Fehler aufgetreten die nur zum Teil lösbar waren.

#### Fehlgeschlagene Authentifizierung bei anderen Tag-Arten[[3\]](#_ftn3)

Mifare Classic Tags verwenden ein eigenes Protokoll von NPX, welches eine Ver- und Entschlüsselung mit Crypto1 vorsieht. Diese Ver- und Entschlüsselung scheitert dementsprechend bei anderen Tags. Dies lässt sich lösen in dem man die Authentifizierung aus den Read and Write Funktionen von SimpleMFRC522 entfernt bzw. bei reiner Verwendung von MFRC522 einfach nicht verwendet.

#### Speicheraufbau von Mifare Classic Tags unterscheidet sich stark von anderen Tags

Ein Mifare Classic Tag besteht aus einzelnen Sektoren in denen 4 Blöcke mit je 16 Byte gespeichert werden:

````
Sector 1 (0x01)  
[04] rwi  54 65 6E 67 20 42 6F 00 00 00 00 00 00 00 00 00 |Teng Bo.........|  
[05] rwi  00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 |................|  
[06] rwi  00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 |................|  
[07] wxx  FF:FF:FF:FF:FF:FF FF:07:80 69 FF:FF:FF:FF:FF:FF  
	          Factory default key           Factory default key (readable)

````

Unsere Ultralight Tags besitzen hingegen nur noch einzelne Blöcke mit jeweils 4 Byte:

````
[0C] .  00 00 00 00 |....|  
[0D] .  00 00 00 00 |....|  
[0E] .  00 00 00 00 |....|  
[0F] .  00 00 00 00 |....|  
[10] .  00 00 00 00 |....|  
[11] .  00 00 00 00 |....|  
````

Dies führt dazu, dass MFRC522 ohne weiteres nur Mifare Classic Tags vernünftig beschreiben kann. Ein „Lösung“ dafür ist es ein Byte-Array welches man schreiben möchte aufzuteilen in max. 4 Byte große Teile und dann einzeln wieder auf 16 Bytes aufzufüllen. Jedoch schreibt man dann jeweils mindestens 12 Bytes „ins Nichts“.

````python
# NDEF "hello world" Beispiel  
data = [3, 18, 209, 1, 14, 84, 2, 101, 110, 104, 101, 108, 108, 111, 32, 119, 111, 114, 108, 100]  
	  
# Zerteilung von data in "Chunks" mit maximaler Größe von byte_per_sector  
chunks = [data[i * byte_per_sector:(i + 1) * byte_per_sector] for i in range((len(data) + byte_per_sector - 1) // byte_per_sector)]  
	  
# Auffüllen der einzelnen Chunks auf 16 Elemente (= 16 Byte beim Schreiben)  
for chunk in chunks:  
    chunk.extend([0] * (16-len(chunk)))  
	  
# Schreiben der einzelnen Chunks in die Sektoren mit Abbruchbedingung um Speicherkapazität nicht zu überschreiten  
for i in range(len(chunks)):  
	   if i > max_sector:  
	       break  
	  
	   MIFAREReader.MFRC522_Write(start_sector + i, chunks[i]) 

````

Der Aufwand um die Bibliothek so zu ändern, dass auch andere Tags unterstützt werden, ist zu hoch.

#### MFRC522 Forks

Es gibt keine Forks der Bibliothek die es erfolgreich geschafft haben, MFRC522 mit verschiedenen Tags zu verwenden.

### RC522

#### Wahl eines anderen Moduls

Leider gibt es keine geeignete Bibliothek neben MFRC522 für das RC522 Modul. Da alle größeren Community Projekte diesen Chip nicht unterstützen. Dies liegt daran, dass obwohl sich vom „Äußeren“ NFC und RFID nicht sehr stark unterscheiden, RFID doch etwas anders im „Inneren“ Arbeitet. Dies führt dazu, dass die vorhandenen Bibliotheken nur unterschiedliche NFC Module unterstützen, nicht aber unser RDIF Modul. Um andere Bibliotheken zu nutzen, welche mit standardisierten Tags des NFC-Forums[[4\]](#_ftn4) arbeiten können, haben wir uns für den PN532 NFC Chip entschieden.

   



------

[[1\]](#_ftnref1) https://github.com/pimylifeup/MFRC522-python

[[2\]](#_ftnref2) https://github.com/mxgxw/MFRC522-python

[[3\]](#_ftnref3) https://www.nfc-tag-shop.de/info/nfc-tag-typen-chipsaetze.html

[[4\]](#_ftnref4) https://nfc-forum.org/ 
