## NDEF ( NFC Data Exchange Format )

### Was ist NDEF?

NDEF ist ein standardisiertes Dateiformat für NFC Tags

### Wie ist das NDEF aufgebaut?

![NDEF-messages](uploads/48d23a1a286457fb4b435b9256828c1d/NDEF-messages.jpg)

Eine NDEF Message beinhaltet ein oder mehrere Records. Ein Record besteht aus einem Header welcher nützliche Informationen über Record enthält und dem Payload, was die eigentlichen Daten enthält.

```
Bit 7     6       5       4       3       2       1       0
------  ------  ------  ------  ------  ------  ------  ------ 
[ MB ]  [ ME ]  [ CF ]  [ SR ]  [ IL ]  [        TNF         ]  

[                         TYPE LENGTH                        ]

[                       PAYLOAD LENGTH                       ]

[                          ID LENGTH                         ]

[                         RECORD TYPE                        ]

[                              ID                            ]

[                           PAYLOAD                          ]
```

**MB**: Message Begin, zeigt ob es sich um den Start der Message handelt

**ME**: Message End, zeigt ob es sich um den letzten Record der Message handelt

**CF**: Chunk Flag, zeigt an ob es sich um den ersten Record handelt oder einen Mittleren

**SR**: Short Record Bit (auf 1 gesetzt bedeutet, dass PAYLOAD LENGTH <= 1 Byte ist)

**IL**: ID LENGTH Field, zeigt an ob ID LENGTH vorhanden ist (0 bedeutet weggelassen)

**TNF**: Type Name Format Field, beschreibt den Record Type



### Mehr Informationen zu NDEF und das Speichern von NDEF in Sektoren

[https://learn.adafruit.com/adafruit-pn532-rfid-nfc/ndef](https://learn.adafruit.com/adafruit-pn532-rfid-nfc/ndef)
