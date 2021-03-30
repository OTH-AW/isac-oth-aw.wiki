## Environment Variables

Wenn man bestimmte Variablen von außen zugreifbar machen möchte, damit man den Container customizen kann, muss man diese Einstellungen über Environment Variablen verfügbar machen. Dann kann man diese beim Ausführen übergeben:
```
docker run -e APP_COLOR=blue simple-webapp-color
```
Mit
```
docker inspect `<id>`
```
kann man existierende ENV-Vars unter "Config": {"Env": XXX } finden