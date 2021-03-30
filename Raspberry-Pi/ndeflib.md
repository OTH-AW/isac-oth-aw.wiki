## ndeflib

Für das Encoding und Decoding von NDEF Records und Messages verwenden wir [ndeflib](https://github.com/nfcpy/ndeflib). Die Libary bietet einfach umfangreichen Support für alle verschiedenen Record-Typen. Des Weiteren sind alle Funktionen sehr gut dokumentiert und mit ausreichend Beispielen auf der [Dokumentationsseite](https://ndeflib.readthedocs.io/en/latest/index.html) zu finden.

Installation:

````
pip install ndeflib
````

[https://pypi.org/project/ndeflib/](https://pypi.org/project/ndeflib/)



Beispiel aus unserem Code:

````python
import ndef

data = "NDEFTest"

record = ndef.TextRecord(str)

encoder = ndef.message_encoder()
encoder.send(None)
encoder.send(record)

byteArr = bytearray(b''.join(encoder))
````
