# Web del estudio

Sitio estático en español e inglés para un estudio de aplicaciones y videojuegos. Incluye catálogo, política de privacidad, términos y condiciones, y soporte. No tiene backend, base de datos ni paso de compilación: son archivos HTML, CSS y JavaScript que GitHub Pages sirve tal cual.

## Qué editar

Casi todo se cambia en un solo archivo: [`assets/js/config.js`](assets/js/config.js).

| Quiero… | Dónde |
| --- | --- |
| Cambiar el nombre del estudio, el correo o el país | `studio` en `config.js` |
| Añadir, quitar o editar una aplicación | `apps` en `config.js` |
| Cambiar la fecha de los textos legales | `legal` en `config.js` |
| Cambiar colores o tipografía | variables de `:root` en [`assets/css/style.css`](assets/css/style.css) |
| Cambiar el texto de la portada | [`index.html`](index.html) |
| Cambiar los textos legales | [`privacy.html`](privacy.html), [`terms.html`](terms.html), [`support.html`](support.html) |

**Antes de publicar una aplicación**, pon en `studio.email` un buzón real que leas. Apple y Google comprueban que la dirección de soporte funciona.

## Añadir una aplicación

1. Copia el icono (PNG cuadrado, 512 px o más) en `assets/img/`.
2. En `config.js`, copia la plantilla comentada dentro de `apps` y rellénala.
3. Marca en `features` lo que hace la aplicación:

   | Opción | Actívala si la aplicación… |
   | --- | --- |
   | `ads` | muestra anuncios con Unity Ads |
   | `iap` | tiene compras integradas |
   | `analytics` | envía estadísticas de uso o informes de fallos |
   | `accounts` | tiene cuentas de usuario o guardado en la nube |
   | `offline` | se puede usar sin conexión |

4. Sube los cambios. La ficha aparece en el catálogo.

Las opciones de `features` deciden qué apartados salen en los textos legales de esa aplicación. Un juego sin anuncios no muestra los apartados de Unity Ads ni de ATT, y dice de forma expresa que no tiene publicidad.

## Direcciones para las tiendas

Sustituye `mi-juego` por el `id` de la aplicación y `USUARIO.github.io/REPOSITORIO` por tu dirección.

| Campo de la tienda | Dirección |
| --- | --- |
| Política de privacidad (App Store Connect y Google Play) | `https://USUARIO.github.io/REPOSITORIO/privacy.html?app=mi-juego` |
| URL de soporte (App Store Connect) | `https://USUARIO.github.io/REPOSITORIO/support.html?app=mi-juego` |
| URL de marketing o sitio web | `https://USUARIO.github.io/REPOSITORIO/app.html?id=mi-juego` |
| Términos o EULA | `https://USUARIO.github.io/REPOSITORIO/terms.html?app=mi-juego` |
| Eliminación de datos (Google Play, Seguridad de los datos) | `https://USUARIO.github.io/REPOSITORIO/support.html?app=mi-juego#delete-data` |

Añade `&lang=en` o `&lang=es` para fijar el idioma. Sin ese parámetro, la página usa el idioma del navegador y, si no es español ni inglés, muestra inglés.

Sin `?app=…`, las páginas legales muestran la versión general, que cubre todas las aplicaciones.

## Publicar en GitHub Pages

1. En GitHub, abre **Settings > Pages**.
2. En **Build and deployment**, elige **Deploy from a branch**.
3. Selecciona la rama `main` y la carpeta `/ (root)`, y guarda.

En uno o dos minutos el sitio estará en `https://USUARIO.github.io/REPOSITORIO/`. El repositorio debe ser público para usar Pages con una cuenta gratuita.

Para un dominio propio, añádelo en esa misma pantalla. GitHub crea un archivo `CNAME` en el repositorio.

## Probar en tu ordenador

Abre `index.html` con doble clic. Todo funciona sin servidor.

## app-ads.txt

Las redes publicitarias, Unity Ads incluida, piden un archivo `app-ads.txt` con los vendedores autorizados. Las tiendas lo buscan en la **raíz del dominio** que figura como sitio web del desarrollador.

- Con un **dominio propio** apuntando a este repositorio, el archivo [`app-ads.txt`](app-ads.txt) de aquí ya queda en la raíz. Rellénalo con las líneas del panel de Unity.
- Con la dirección `USUARIO.github.io/REPOSITORIO`, este archivo **no** queda en la raíz. Crea además un repositorio llamado `USUARIO.github.io`, pon allí el `app-ads.txt` y usa `https://USUARIO.github.io` como sitio web del desarrollador en las tiendas.

## Lo que la web no hace por ti

Los textos describen cómo debe comportarse la aplicación. Tienen que ser verdad en cada una:

- **Formularios de las tiendas.** Las «etiquetas de privacidad» de App Store Connect y la sección «Seguridad de los datos» de Google Play deben coincidir con la política. Con Unity Ads, declara el identificador del dispositivo, los datos de uso y los datos de publicidad.
- **ATT en iOS.** Si hay anuncios, la aplicación debe mostrar el aviso de seguimiento antes de inicializar Unity Ads, incluir `NSUserTrackingUsageDescription` en `Info.plist` y pasar el resultado al SDK.
- **Consentimiento RGPD.** En el EEE, el Reino Unido y Suiza, la aplicación debe pedir el consentimiento antes de mostrar anuncios personalizados y comunicarlo a Unity Ads (`gdpr.consent`). También debe ofrecer en sus ajustes una forma de cambiarlo.
- **Compras.** Apple exige un botón «Restaurar compras» si hay compras no consumibles. Los textos lo dan por hecho.
- **Menores.** Si una aplicación se dirige a niños (categoría Kids de Apple o programa Familias de Google), las normas son más estrictas y el apartado «Menores» de la política debe adaptarse.
- **Cuentas.** Si una aplicación permite crear cuenta, Apple y Google exigen poder borrarla desde la propia aplicación.

Los textos legales son plantillas generales, no asesoramiento jurídico. Conviene que un profesional los revise antes de publicar aplicaciones con ingresos.

## Estructura

```
index.html      Portada y catálogo
app.html        Ficha de una aplicación (app.html?id=…)
privacy.html    Política de privacidad
terms.html      Términos y condiciones
support.html    Soporte, preguntas frecuentes y eliminación de datos
404.html        Página de error
app-ads.txt     Vendedores de publicidad autorizados
assets/
  css/style.css Estilo
  js/config.js  Datos del estudio y catálogo
  js/main.js    Idioma, cabecera, pie y lógica común
  img/          Iconos y capturas
```

## Cómo funcionan los dos idiomas

Cada página contiene los dos idiomas. Los elementos llevan `lang="es"` o `lang="en"` y el CSS muestra solo el idioma activo. Al añadir un texto, escribe siempre las dos versiones:

```html
<p>
  <span lang="es">Hola</span>
  <span lang="en">Hello</span>
</p>
```

En los textos legales, `data-if="ads"` muestra un elemento solo si la aplicación tiene esa opción, y `data-unless="ads"` solo si no la tiene. Los marcadores `data-v="studio"`, `data-v="legalName"`, `data-v="email"` y `data-v="country"` se sustituyen por los datos de `config.js`.
