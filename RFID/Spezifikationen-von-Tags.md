### Spezifikationen nach NFC Forum

![Spezifikationen_von_Tags](uploads/a7907dde84869ce6693001a52173ce8d/Spezifikationen_von_Tags.png)


### Gegenüberstellung von einigen NFC-Tags

![Vergleich_Tags](uploads/e0794f96d9f5b932cde6c4a644bea79b/Vergleich_Tags.png)



### Warum ist der Mifare Classic Tag anders aufgebaut?

Der Chip ist nicht gemäß den NFC Forums definiert, sondern folgt einer Spezifikation von NXP. Er sollte den Daten eine gewisse Sicherheit, durch den Verschlüsselungsalgorithmus CRYPTO 1, bieten.

Die Sticker sind Mifare Ultralight Chips, welche auf Grund des geringeren Speichers nicht das Sicherheitsprotokoll besitzt. (Deshalb auch wieder NFC Forum gerecht).

### Schreibgeschwindigkeit mit PN532 NFC HAT
Wir schreiben mit 318 Bytes pro Sekunde und benötigen so 2,2 Sekunden für das schreiben eines minimized JSON Datensatz.

Beispiel-Datensatz:
````json
{"_id":"5df7a7cb9d966f190f91bc1a","workpieceId":"greenTriangle-191216-1","color":{"actualValue":null,"toValue":"GrÃ¼n"},"shape":{"actualValue":null,"toValue":"Dreieck"},"state":{"id":0,"message":"Wird gedruckt","controlProcesses":[{"controlStartingTime":"2019-12-16 17:30:00.000","controlCompletionTime":"2019-12-16 17:30:30.000","function":true,"color":true,"shape":true}],"place":{"id":1}},"oder":{"number":"vs-92224-191216-gr-tri-1","customer":{"customerFirstname":"Veit","customerName":"Stephan","customerZip":"92224","customerEmail":"v.stephan@oth-aw.de"},"shape":{"toValue":"Dreieck"},"color":{"toValue":"GrÃ¼n"},"createdAt":"2019-12-16T16:48:25.000Z"},"createdAt":"2019-12-16T15:48:25.000Z"}
````




|                        | Zeit   |
| ---------------------- | ------ |
| **Classic - Read**     | 0,023s |
| **Classic - Write**    | 0,026s |
| **Ultralight - Read**  | 0,011s |
| **Ultralight - Write** | 0,013s |


