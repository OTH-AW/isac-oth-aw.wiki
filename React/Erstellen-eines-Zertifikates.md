# Zertifikat für die Anbindung an den OPC UA Server
Für die Anbindung an einen OPC UA Server mit der Bibliothek node-opcua wird ein Zertifikat verwendet. Innerhalb dieses Forschungsprojektes wurde dazu ein selbstsigniertes Zertifikat erstellt und im folgenden Ordner abgelegt:

```
/images/node-frontend-backend/certificates/
```

Zur Erzeugung eines neuen selbstsignierten Zertifikats wurde dazu die Bibliothek *node-opcua-pki* wie folgt innerhalb einer Konsole verwendet:

```js
// -o: Name der Ausgabedatei
// -a: Herausgeber des Zertifikats
// -v: Gültigkeitsdauer in Tagen

npx node-opcua-pki certificate -o mycertificate.pem -a www.oth-aw.de -v 36500
```

Das erzeugte Zertifikat ist anschließend unter \PKI\own zu finden.