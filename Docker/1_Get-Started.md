## Get started (CE):
- Linux: Install docker "directly" in linux
- MAC/Windows: Bitte Docker Desktop verwenden, wir verwenden 64 Bit
- see: https://docs.docker.com/install/
- Nach Installation von Docker:
- Testen, ob Command docker version in der Console klappt
- Beispielcontainer: https://hub.docker.com/r/docker/whalesay
- Installation: docker pull docker/whalesay
- Ausführen: docker run docker/whalesay cowsay hello world
- Wenn man direkt run aufruft, das Image aber nicht vorhanden ist, installiert docker das Image von selbst und führt es dann aus

```
| hello world |

    \
     \
      \
                    ##        .
              ## ## ##       ==
           ## ## ## ##      ===
       /""""""""""""""""___/ ===
       \______ o          __/
        \    \        __/
          \____\______/
```