# Absprache zur Kommunikation mit TP3

Aktuell ist folgender OPC UA Server von TP3 angedacht. 

Grundsätzlich gibt es 6 Slots die den Prüfablauf je Werkstück live kommunizieren. 

Zusätzlich soll es noch einen Summen-Baum geben, der trackt, wie viele Prüfungen je Farbe und Form vorgenommen worden sind. 

![200403_OPC-UA_Modell_TP3](uploads/4b04aa11077e5c43cd1ca8409f4045b0/200403_OPC-UA_Modell_TP3.png)

## Grundsätzlicher Ablauf 

Der Ablauf an sich ist rech komplex. Die Grafik unten als Ablaufdiagramm soll klar machen, wie die Strukturen und Abhängigkeiten sind. 

### Die Idee

* WST kommt bei Prüfung an 
   * WST wird über TP4 PI gezogen/gescant
   * Dadurch wird übermittelt das WST nun bei Prüfung angekommen. 
   * Zusätzlich wird eine Prüf-Objekt zum tracken der Ergebnisse auf den WST geschrieben
   * Ggf. wird auch nur ein Objekt mit WST-Object-ID plus prüf Array geschrieben
* Dann wird WST in Anlage gerpüft
   * Passt Zustand
   * Passt Farbe
   * Passt Form
* WST wird an vier verschiedenen Stellen ausgefördert 
   * WST kaputt
   * WST hat Fehler bei Form oder Farbe
   * WST OK [Keine Bestellung]
   * WST OK [Bestellung vorhanden]
* Dann wird WST wieder über TP4 Pi gezogen und Prüf-Objekt wird ausgewertet und so die vierteilige Unterscheidung erkannt und entsprechend werden Aktionen in der DB angestoßen
* WST wird je nach Ausgangsart nach dem Scan zur entsprechenden nächsten Station getragen

### Ablaufdiagramm

[Pruefablauf.pdf](uploads/c8b70a99dec9a70f260c71e8eaee2dfc/Pruefablauf.pdf)



