# Web de un juego

Sitio estático en español e inglés para un juego: portada, política de privacidad, términos y soporte. Sin backend ni compilación. Esta copia es la de **Cozy Tidy**.

## Qué editar

Todo está en [`assets/js/config.js`](assets/js/config.js): nombre del juego, frase, estado, enlaces de las tiendas, desarrollador, correo y las opciones `features`.

`features` decide qué apartados salen en los textos legales:

| Opción | Actívala si el juego… |
| --- | --- |
| `ads` | muestra anuncios con Unity Ads (añade también el apartado de ATT) |
| `iap` | tiene compras integradas |
| `analytics` | envía estadísticas o informes de fallos |
| `accounts` | tiene cuentas o guardado en la nube |
| `offline` | se puede jugar sin conexión |

Los colores están en `:root`, en [`assets/css/style.css`](assets/css/style.css).

## Usarlo para otro juego

1. Copia esta carpeta a un repositorio nuevo.
2. Cambia `config.js`.
3. Activa GitHub Pages.

## Publicar en GitHub Pages

**Settings > Pages > Deploy from a branch**, rama `main`, carpeta `/ (root)`. El repositorio debe ser público.

## Direcciones para las tiendas

| Campo | Dirección |
| --- | --- |
| Política de privacidad | `https://USUARIO.github.io/REPOSITORIO/privacy.html` |
| URL de soporte | `https://USUARIO.github.io/REPOSITORIO/support.html` |
| URL de marketing | `https://USUARIO.github.io/REPOSITORIO/` |
| Términos (EULA) | `https://USUARIO.github.io/REPOSITORIO/terms.html` |
| Eliminación de datos (Google Play) | `https://USUARIO.github.io/REPOSITORIO/support.html#delete-data` |

Añade `?lang=en` o `?lang=es` para fijar el idioma.

## Antes de publicar un juego con ingresos

Los textos describen cómo debe comportarse el juego, así que tiene que ser verdad:

- Con anuncios en iOS, mostrar el aviso de ATT antes de iniciar Unity Ads.
- En Europa, pedir el consentimiento antes de los anuncios personalizados y permitir cambiarlo en los ajustes.
- Con compras no consumibles, incluir el botón «Restaurar compras».
- Las etiquetas de privacidad de App Store Connect y la sección «Seguridad de los datos» de Google Play deben coincidir con la política.
- Unity Ads pide un `app-ads.txt` en la raíz del dominio. Con `USUARIO.github.io/REPOSITORIO` no queda en la raíz: hace falta un dominio propio o un repositorio `USUARIO.github.io`.

Son plantillas generales, no asesoramiento jurídico.

## Añadir texto

Cada página lleva los dos idiomas y el CSS muestra el activo:

```html
<p><span lang="es">Hola</span><span lang="en">Hello</span></p>
```

`data-if="ads"` muestra un elemento solo si el juego tiene esa opción. `data-unless="ads"`, solo si no la tiene.
