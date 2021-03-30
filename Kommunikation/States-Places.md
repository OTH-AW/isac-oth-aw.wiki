# Aufgliederung der unterschiedlichen States

Für eine umfassende Aufteilung der anderen Sub-Porperties bitte die Spezifikation heranziehen.

#### Mögliche Sub-Property-Kombinationen von id, message, place

Bitte beachten, die Raumnummern sind noch nicht endgültig, sondern nur Platzhalter.

| **id** | **message**                           | **place**                                                 |
| --------- | ---------------------------------------- | ------------------------------------------------------------ |
| 0         | Angelegt, in Produktions-Warteschlange.  | {     "id":0,     "faculty":null,     "floor":null,     "room":null,     "subproject":null} |
| 1         | Wird gedruckt.                           | {     "id":1,     "faculty":"MBUT",     "floor":"Erdgeschoss",     "room":"0123",     "subproject":"TP1"} |
| 2         | Auf dem Weg zur Prüfung, nach Produktion | {     "id":0,     "faculty":null,     "floor":null,     "room":null,     "subproject":null} |
| 3         | Wird geprüft. Prüfung nach Produktion.   | {     "id":3,     "faculty":"EMI",     "floor":"Erdgeschoss",     "room":"0234",     "subproject":"TP3"} |
| 4         | Auf dem Weg zum Lager nach Prüfung.      | {     "id":0,     "faculty":null,     "floor":null,     "room":null,     "subproject":null} |
| 5         | Eingelagert.                             | {     "id":2,     "faculty":"MBUT",     "floor":"Erdgeschoss",     "room":"0432",     "subproject":"TP2"} |
| 6         | Auf dem Weg zur Prüfung, nach Lager.     | {     "id":0,     "faculty":null,     "floor":null,     "room":null,     "subproject":null} |
| 7         | Wird geprüft. Prüfung nach Lagerung.     | {     "id":3,     "faculty":"EMI",     "floor":"Erdgeschoss",     "room":"0234",     "subproject":"TP3"   } |
| 8         | Auf dem Weg zur Abholstation.            | {     "id":0,     "faculty":null,     "floor":null,     "room":null,     "subproject":null} |
| 9         | Liegt zur Abholung bereit**.**           | {     "id":4,     "faculty":"MBUT",     "floor":"Erdgeschoss",     "room":"Foyer",     "subproject":"TP4"} |

####  