# Förderband

## Verwendete Technologien
- D3
- Leaflet (und react-leaflet)
- React

## Struktureller Aufbau

```mermaid
graph TB
Leaflet>Leaflet, react-leaflet] -.-> Map
React>React] -.-> Förderband
data{dataProvider} -.-> ChartContainer
d3 -. zum Updaten .-> Chart
d3>D3] -. nur Berechnungen .-> ChartContainer
Förderband --> ChartContainer
Förderband --> Control
Förderband --> Map
ChartContainer --> ChardCard
ChartContainer --> Legende
ChardCard --> Chart
Legende --> LegendColumn
Control --> WstControl
WstControl --> Checkable
```

Die drei großen Komponenten __Contol__, __Map__ und __ChartContainer__ kommunizieren über Ihr Parent __Förderband__ miteinander.  
Das Herzstück des Programms ist allerdings die __ChartContainer__ Komponente selbst.
Hier werden aufgrund von Informationen aus den anderen Komponenten sämtliche Benötigten Daten angefragt, die dann über den __DataProvider__ asynchron geladen werden.  
Die Daten werden hier aber nicht nur geladen, sondern auch mithilfe der _D3-Funktionen_ für die Anwendung im Chart aufbereitet und weiterverarbeitet.  
Im Anschluss werden die jetzt fertigen Pfad-Strings sowie Daten für die Achsen und Zoom über die jeweilige __ChartChart__ and ein __Chart__ weitergeleitet.
Dort werden die Pfade dann mit React gerendered und Achsen über D3 Aktualisiert.  

### Förderband
- Dient als Kommunikationsknoten zwischen den Childs
- Gibt grobes Layout der Seite vor

### Map
- Visuelle Darstellung aller Sensoren und Messgeräte (im folgenden allgemein als Sensoren)
- alle Sensoren sind als Marker auf der Map und anklickbar, was sie Aktiviert / deaktiviert
- der jeweilige Status wird dann an den __ChartContainer__ weitergegeben
- verschiedene Ansichten in Form von _BaseLayern_
- Sensoren sind farblich kategorisiert und einzeln zu und wegschaltbar
- Props
    - __loadingFlag:__ Blockiert Interaktionen während Daten geladen werden
    - __update:__ Funktion aus __Förderband__ um Daten an Parent weiterleiten zu können

### Control
- Kontrollpanel für Werstückträgereinstellungen
- 3 _Views_ zwischen welchen man wechseln kann
    - Alle (Sensorendaten werden immer mit allen WST angezeigt)
    - Einzelansicht (Auswahl auf _genau 1_ WST bechränkt)
    - Mehrfachansicht (beliebig viele WST wählbar)
- jeweilige Angaben werden an __ChartContainer__ weitergegeben
- Props
    - __loadingFlag:__ Blockiert Interaktionen während Daten geladen werden
    - __update:__ Funktion aus __Förderband__ um Daten an Parent weiterleiten zu können


### Chartcontainer
- initialisiert Benötigte _D3_-Handler und Variablen
- bekommt relevante Auswahlen des Nutzers
- Fragt anhand dieser Daten Sensordaten beim __DataProvider__ an
    - Daten werden einzeln geladen
    - Daten werden asychron geladen
    - im _Callback_ werden die Daten für das jeweilige Chart sortiert
    - im _Callback_ werden sämtliche Datenberechungen und Weiterverarbeitungen für und von D3 ausgeführt
    - enhält eine zentrale Funktion für das __Zoom-Event__, das so synchronisiert auf alle Charts übertragen werden kann
- Props
    - __sensors:__ Array mit String Namen alles in der __Map__ aktiven Sensoren
    - __wst:__ Array mit Int-Werten oder einzelner Int-Wert repränsentativ für die aktiven Wst

### Wst-Control
- Rendert je nach der in __Control__ gewählten View die dazugehörige Ansicht
- Props
    - __loadingFlag:__ Wird an Checkables weitergegeben um Interkationen zu verhindern
    - __updateParent:__ Funktion aus __Förderband__ um Daten an Parent weiterleiten zu können
    - __view:__ Gibt an, welche View zu rendern ist


### Checkable
- generiert je nach props eine _Checkbox_ oder einen _Radio-Button_ und übernimmt den React Datenfluss und Rendering je nach Status
- Props:
    - __loadingFlag:__ Blockiert Interaktionen während Daten geladen werden
    - __type:__ Gibt an, ob eine Checkbox oder ein RadioButton gerendert werden soll
    - __id:__ gibt eine Id für das _id_ Attribut an
    - __name:__ gibt einen Namen für das _name_-Attribut an
    - __value:__ gibt einen Value für das _value_-Attribut an
    - __checked:__ gibt an, ob React die Komponente _checked_ oder _unchecked_ rendern soll
    - __handler:__ gibt einen Handler an die Komponente, um die User-Interaktion ans Parent geben zu können

### ChartCard
- Rendert eine auf und zuklappbare _Bootstrap Card_ für jeweils 1 Chart
- gibt Daten vom __ChartContainer__ an das __Chart__ weiter
- Props
    - __cardName:__ gibt den Namen der Card an (intern für id und Bootstrap-Transition)
    - __heading:__ gibt die Überschrift der Card an
    - __graphs:__ enthält alle _Path-Strings_ für das Chart
    - __xScale:__ enhält den neuen Scale für die x-Achse des Charts
    - __yScale:__ enthält den neuen Scale für die y-Achse des Charts
    - __zoom:__ enthält den neuen Zoom für das Chart
    - __xAxis:__ enthält die neuen Daten für die xAchse des Charts
    - __yAxis:__ enthält die neuen Daten für die yAchse des Charts

### Chart
- Rendert das SVG mit dem Chart über _React JSX_
- Updated anhand er übergeben Props über d3 die Achsen
- Props
    - __cardName:__ gibt den Namen der Card an (intern für id und Bootstrap-Transition)
    - __graphs:__ enthält alle _Path-Strings_ für das Chart
    - __xScale:__ enhält den neuen Scale für die x-Achse des Charts
    - __yScale:__ enthält den neuen Scale für die y-Achse des Charts
    - __zoom:__ enthält den neuen Zoom für das Chart
    - __xAxis:__ enthält die neuen Daten für die xAchse des Charts
    - __yAxis:__ enthält die neuen Daten für die yAchse des Charts

### Legend
- Legende für die Charts
- Bekommt Daten vom __ChartContainer__ und visualisiert diese
- Props
    - __information:__ Benötigten Daten für richtige Darstellung

### LegendColumn
- einzelnes Element der Legende
- Zeigt immer exakt 1 Datensatz
- Props:
    - __name:__ Name des Sensors
    - __color:__ Farbe des Wst
    - __Style:__ Stil des Pfades (wird noch nicht visuell dargestellt)

### Warum nicht nur normales Leaflet?
_React_ bietet viele Vorteile gegenüber herkömmlichen Websitendesign.  
Darunter fällt unter anderen die Übersichtlichkeit des HTML codes in den Render Methoden oder _JSX_ und auch der schnelle und einfache Datenfluss zwischen Komponenten.
Durch das Nutzen von react-leaflet erreicht man also nicht nur einen übersichtlichen, zum Großteil über JSX Generierten Code für die Map, sondern kann auch noch leichter und besser auf die Map zugreifen und kann diese in den React-Lifecyle mit einbinden.

### Warum wird _D3_ (wo möglich) nicht zum Rendern benutzt?
_React_ und _D3_ updaten beide über ein Virtuelles DOM. Wenn nun beide Parteien parallel versuchen einzelne Teile zu aktualisieren kommt es zu Komplikationen.  
Zu unserem Glück kann _React_ zum Großteil die Aufgaben von _D3_ übernehmen.
Nur für Animationen muss _D3_ selbst Hand anlegen. Aber auch dann gilt: nicht beide dürfen gleichzeitig am DOM updaten, deswegen werden _D3_ Operationen auf dem DOM immer im _React-Lifecylce_ nach dem Update also in der _componentDidUpdate()_ Funktion ausgeführt.
_D3_ muss aber trotzdem alle Berechnungen durchführen, die für das Chart nötig sind, nur dass die Daten nicht wie in _D3_ üblich direkt auf das DOM angewendet werden, sondern stattdessen abgespeichert und durch Übergabe von Props an die richtige Stelle gebracht werden. Da ein SVG auch HTML-Struktur hat, kann _React_ mit JSX genauso Rendern und als Attribute dann die von _D3_ berechneten Werte nutzen.