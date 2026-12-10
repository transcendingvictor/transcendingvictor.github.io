# Obra completa

Sección de la web con todos los poemas y textos de Víctor.

- `datos/catalogo.csv`: la base de datos, con una fila por pieza (código, fechas, fuente, etiquetas, pista de dedicatoria y texto). Las personas reales de las dedicatorias **no** van aquí, porque el repositorio es público.
- `anotaciones/<código>.md`: la explicación, la forma (métrica y rima), las anotaciones por verso de Víctor con su capa (forma, sentido o referencia), la lectura de Claude (un borrador marcado como tal) y las valoraciones con fecha y nota. El formato está en `_PLANTILLA.md`.
- `generar.py`: une las dos cosas en `datos/obra.json`, que es lo que lee la web. Hay que ejecutarlo después de cada cambio: `python obra-completa/generar.py`.
- `index.html` (índice con buscador y filtros) y `poema.html?c=CÓDIGO` (lectura limpia, con botones Forma · Sentido · Referencias que se pueden combinar).

## Reels de las cancioncillas

- `reels/<id>.mp4` y `.jpg`: los reels recomprimidos (720x1280, H.264 con faststart) y su póster.
- `datos/reels.json`: por código, el vídeo, la duración y el segundo en que empieza cada verso (para iluminar la letra). Lo escribe `reels_a_web.py`, en la carpeta de la cola de Instagram del PC, y `generar.py` lo mete en `obra.json` (campo `reel`).
- Campo `recuerdo` en `obra.json`: las piezas que se enseñan aparte, como recuerdo (filtro «Recuerdos»), no como obra publicada. Sale de `recuerdo: …` en la cabecera de la ficha, o de las historias de Instagram que no se subieron como reel.
- En el índice: con el filtro Instagram o Recuerdos, cada pieza con reel enseña su vídeo; tocarlo abre el visor (`index.html#reel=CAN-002`, `#reels`, `#recuerdos`).
- Los «me gusta» se guardan solo en el navegador de quien visita (`localStorage`, clave `obra-megusta`).

## Canciones publicadas (singles)

- En `catalogo.csv`, `fuente` = «Single»: sale con el filtro «Singles» y la etiqueta «single».
- En la cabecera de la ficha: `portada: originales/CODIGO-portada.jpg` y `videoclip: https://youtu.be/…` (vacío = hueco «en construcción»; un enlace de YouTube se incrusta con youtube-nocookie).
- `## Ficha` (líneas «Clave: valor») y `## Enlaces` (`- Spotify: https://…`): salen arriba, siempre a la vista. La ficha inglesa va en `anotaciones/en/CODIGO.md`.
