# Tianshuge · 天书阁 · extensiones

Extensiones para lectores de novelas compatibles con el **formato de LNReader**.
Son versiones corregidas de extensiones cuya web cambió y cuya versión oficial
aún no se ha actualizado.

*Extensions for novel readers that support the **LNReader plugin format**:
fixed versions of extensions whose website changed before the official one
was updated.*

## Cómo añadirlo · How to add

En tu lector: **Extensiones → Repositorios → Añadir** y pega:

    https://raw.githubusercontent.com/Tianshuge-Sources/extensions/main/plugins.min.json

O abre la página: https://tianshuge-sources.github.io/extensions/

En **LNReader para Android**, copia y pega esta dirección en Repositorios.
El nombre `plugins.min.json` es necesario para que acepte el enlace.
La dirección anterior, terminada en `plugins.json`, se conserva para quienes
ya la tienen añadida en otros lectores; ambas ofrecen el mismo catálogo.
El botón `lnrepo://` de la página requiere un lector compatible con ese esquema;
en Android utiliza la dirección HTTPS de arriba.

*For LNReader on Android, paste the HTTPS address above into Repositories.
LNReader requires the `plugins.min.json` filename. The older `plugins.json`
address remains available for existing readers, with the same catalog.*

Cada extensión declara su idioma (campo `lang` de `plugins.json`) y el lector las agrupa por idioma.
*Every extension declares its language (the `lang` field), and readers group them by language.*

## Qué hay · What's inside

| Extensión | Versión | Qué corrige |
|---|---|---|
| SkyNovels | 1.2.4 | La API `/api` retirada: lista, novedades, búsqueda, ficha e índice pasan a la API `/v1`; los capítulos gratuitos se abren con la sesión de lectura y AES-GCM de la propia web; los de pago se marcan con 🔒 y hay ajuste para ocultarlos; filtros de orden, dirección, estado, origen y 42 géneros; índice cacheado, lectura compatible con QuickJS sin `TextEncoder`/`TextDecoder`, entidades HTML decodificadas y GET autenticadas con método explícito para que la app no pierda las cabeceras |
| MVLempyr | 1.0.16 | Búsqueda por código, slug exacto y prefijo alfabético sin bajar el catálogo; lista de las más nuevas con orden (antiguas, A–Z, Z–A), novedades por capítulos nuevos y filtros que funcionan (género, etiqueta, idioma, estado); ficha e índice por API con páginas de 500; ajuste para ocultar contenido adulto |
| Fenrir Realm | 1.1.4 | Lista y búsqueda con la API nueva de la web; el capítulo, desde la API y convertido del JSON del editor (antes salía como código); si la API falla, desde los datos de la página |
| Quanben | 1.1.3 | La portada entera (la oficial tomaba sólo la primera obra de cada bloque: 36 de 125) y las páginas de cada categoría. Pide la web en chino: con el sistema en inglés contestaba vacío |
| TuNovelaLigera | 1.2.2 | Las fichas en formato Madara pedían su índice a la lista general de novelas (capítulos de otras obras); ahora a la propia obra |
| dilar tube | 1.0.4 | La lista junta las novelas de cuatro páginas del listado de novedades, que mezcla cómics y novelas (la oficial daba a veces una sola), sin repetir obras entre páginas; filtro por categoría (1.0.4) |
| Ranobes | 2.0.3 | catálogo, filtros, búsqueda e índice DLE con JSON y páginas canónicas; pausa entre peticiones. |
| Novel Arrow | 1.0.2 | mudanza a NovelPing, filtros, catálogo, búsqueda, archivo de capítulos y lectura. |
| NOVA | 1.1.4 | Búsqueda con la consulta mínima del formulario de la web; conserva rutas, filtros e icono. Regresión con fragmentos del DOM real. Portadas en Android, paginación real y validación en dispositivo pendientes. |
| Azora | 2.2.4 | mudanza a AzoraFly y lectura del catálogo, búsqueda, islas Astro y capítulos. |
| Anslid Novels (AnimesHoy12) | 2.2.2 | Mudanza a anslid.com: lista, filtros (orden, 15 géneros, estado), búsqueda, ficha sin el anuncio de la tienda de puntos y capítulos de pago marcados con 🔒, que se pueden ocultar en los ajustes de la extensión; portada nítida y ligera (no el original) |
| Genesis | 2.0.2 | La lista y la búsqueda traen la portada con el nombre real del archivo (jpg, webp, png): la oficial les ponía «.png» y cuatro de cada cinco salían sin portada. |

Novel Arrow, Azora y AnimesHoy12 cambian de sitio: el lector debe confirmar el cambio a la versión corregida.

## Nuevas · New

Escritas desde cero para webs que no tenían extensión. No llevan código de
LNReader. *Written from scratch for sites that had no extension.*

| Extensión | Versión | Qué trae |
|---|---|---|
| Pabellón Literario | 1.0.1 | Biblioteca con filtros de género, traducción, idioma original, clasificación y orden; búsqueda; novedades por última actualización; ficha y capítulos adaptados al nuevo diseño, con el texto sin los botones de comentarios |
| Ares Scanlation | 1.0.1 | En `aresrealm.com` (antes `aresscanlationovel.com`, sin respuesta). Lista por orden (más vistas, tendencia, valoración, novedades, nuevas, A–Z), filtros de la búsqueda avanzada (42 géneros, estado, contenido adulto), búsqueda, ficha con títulos alternativos y capítulos de pago marcados con 🔒, que se pueden ocultar en los ajustes de la extensión |
| JabraScan | 1.0.2 | Todo el catálogo en una petición, con orden (últimos capítulos, valoración, nuevas, A–Z) y filtros (24 géneros, estado, origen, contenido adulto), búsqueda también por nombres alternativos, capítulos agrupados por volumen o arco y sin los programados. Portadas desde el subdominio de imágenes; capítulos de texto y capítulos PDF, que la app convierte en párrafos |
| Novela en Español | 1.0.0 | Lista con el catálogo entero de la web en una petición, con sus tres órdenes (votos, fecha, comentarios), filtro de estado (en curso, concluido), 40 etiquetas y búsqueda por título o autor; el índice de capítulos completo de la web en una petición (4930 capítulos en la obra más larga) y el texto limpio de los rótulos que la web añade |
| Devilnovels | 1.0.1 | Lista con las 112 novelas en una petición, novedades de la portada, búsqueda con su formulario, ficha con autor y géneros e índice por páginas de 100 (3209 capítulos en la obra más larga); el texto sin anuncios, pancarta ni bloque de donación; soporte para capítulos especiales con 🔒 y ajuste para ocultarlos |
| Astral Novel Translations | 1.0.2 | Índice de las novelas del blog con su estado, novedades por última entrada y búsqueda propia; fichas con sinopsis y ficha técnica; capítulos por volumen sin navegación ni promoción; los volúmenes que la web sólo ofrece en PDF externo se marcan con 📄 y un aviso |
| MatchaNovels | 1.0.1 | Catálogo de 55 novelas en una petición, por vistas o por actualización; filtros por género y estado, búsqueda por título y título alternativo; ficha con sinopsis e índice completo (3212 capítulos en la obra más larga); capítulos VIP con 🔒, sin abrirlos, y ajuste para ocultarlos |
| LegsNovels | 1.0.0 | Lista, búsqueda, ficha e índice; capítulos de pago con 🔒. La web pide verificación de Cloudflare: la app la resuelve con su navegador |

Salvo NOVA, reescrita como implementación independiente, cada extensión corregida es
**la extensión oficial de LNReader sin tocar**, más una
corrección al final, separada y comentada, para que se vea exactamente qué
cambió. Las extensiones oficiales son de github.com/LNReader/lnreader-plugins,
con licencia MIT (ver `LICENSE-LNReader.txt`).

## Buen uso · Fair use

Las extensiones piden sólo lo que el lector abre, con pausas, y respetan cuando
una web pide esperar. Si administras una web y quieres que se retire su
extensión, abre un *issue* y se retira.

*If you run one of these websites and want its extension removed, open an
issue and it will be removed.*
