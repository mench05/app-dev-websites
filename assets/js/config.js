/*
 * CONFIGURACIÓN DEL SITIO — este es el único archivo que hay que tocar
 * para cambiar los datos del estudio o añadir una aplicación.
 *
 * Los textos visibles admiten dos formas:
 *   "Texto igual en ambos idiomas"
 *   { es: "Texto en español", en: "English text" }
 */
window.SITE = {
  studio: {
    name: "Men Chen",
    // Nombre del responsable legal (persona o empresa). Sale en la política y en los términos.
    legalName: "Men Chen",
    // Correo de soporte y privacidad. Debe ser un buzón real: Apple y Google lo comprueban.
    email: "men.chen05@icloud.com",
    country: { es: "España", en: "Spain" },
    tagline: {
      es: "Aplicaciones y videojuegos hechos con calma.",
      en: "Apps and games made with care."
    },
    about: {
      es: "Desarrollo independiente. Hacemos juegos y aplicaciones para móvil que se pueden usar sin conexión, respetan tu privacidad y no esconden lo que cuestan.",
      en: "Independent development. We build mobile games and apps that work offline, respect your privacy and are upfront about what they cost."
    },
    // Enlaces opcionales del pie de página. Deja "" para ocultar uno.
    links: {
      github: "",
      appStore: "",
      googlePlay: ""
    }
  },

  // Fechas de la última revisión de los textos legales (AAAA-MM-DD).
  legal: {
    privacyUpdated: "2026-12-18",
    termsUpdated: "2026-12-18"
  },

  /*
   * CATÁLOGO. Copia un bloque, cambia el `id` y rellena.
   *
   * id        Identificador para las direcciones: app.html?id=mi-juego,
   *           privacy.html?app=mi-juego, support.html?app=mi-juego.
   *           Solo minúsculas, números y guiones. No lo cambies tras publicar.
   * status    "released" (publicada) | "soon" (próximamente) | "dev" (en desarrollo)
   * icon      Ruta a un PNG cuadrado, por ejemplo "assets/img/mi-juego.png".
   *           Si se deja "", se dibuja un icono con las iniciales y `color`.
   * features  Controlan qué apartados aparecen en la política de privacidad,
   *           los términos y el soporte de ESTA aplicación:
   *             ads       muestra anuncios (Unity Ads)
   *             iap       tiene compras integradas
   *             analytics envía estadísticas de uso o informes de fallos
   *             accounts  tiene cuentas de usuario o guardado en la nube
   *             offline   se puede usar sin conexión
   */
  apps: [
    {
      id: "cozy-tidy",
      name: "Cozy Tidy",
      tagline: {
        es: "Ordena habitaciones acogedoras, pieza a pieza.",
        en: "Tidy up cosy rooms, one piece at a time."
      },
      description: {
        es: "Un juego tranquilo de ordenar habitaciones en miniatura. Saca cada objeto de la caja, encuentra su sitio y colecciona las maquetas terminadas. Sin prisas, sin anuncios y sin conexión.",
        en: "A relaxing game about tidying miniature rooms. Take each object out of the box, find where it belongs and collect the finished dioramas. No rush, no ads, no connection needed."
      },
      icon: "",
      color: ["#f6a6b2", "#f7c873"],
      status: "dev",
      platforms: ["ios"],
      stores: { appStore: "", googlePlay: "" },
      screenshots: [],
      features: { ads: false, iap: false, analytics: false, accounts: false, offline: true }
    }

    /* Plantilla para un juego con anuncios y compras:
    ,{
      id: "mi-juego",
      name: { es: "Mi juego", en: "My Game" },
      tagline: { es: "Una frase corta.", en: "A short line." },
      description: { es: "Descripción.", en: "Description." },
      icon: "assets/img/mi-juego.png",
      color: ["#7c5cff", "#ff7a8a"],
      status: "released",
      platforms: ["ios", "android"],
      stores: {
        appStore: "https://apps.apple.com/app/id0000000000",
        googlePlay: "https://play.google.com/store/apps/details?id=com.estudio.mijuego"
      },
      screenshots: ["assets/img/mi-juego-1.png", "assets/img/mi-juego-2.png"],
      features: { ads: true, iap: true, analytics: true, accounts: false, offline: true }
    }
    */
  ]
};
