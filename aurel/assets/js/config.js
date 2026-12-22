/*
 * CONFIGURACIÓN — el único archivo que hay que editar.
 * Para otra aplicación: copia la carpeta entera y cambia estos datos.
 *
 * Los textos admiten dos formas:
 *   "Igual en ambos idiomas"
 *   { es: "En español", en: "In English" }
 */
window.SITE = {
  app: {
    name: "AUREL",
    tagline: {
      es: "Widgets para CarPlay, la pantalla de inicio y StandBy: reloj, tiempo, próxima cita, aparcamiento y más.",
      en: "Widgets for CarPlay, the Home Screen and StandBy: clock, weather, next appointment, parking and more."
    },
    // "released" (publicada) | "soon" (próximamente) | "dev" (en desarrollo)
    status: "soon",
    platforms: ["iPhone", "iPad"],
    // Icono cuadrado opcional. "" para no mostrarlo.
    icon: "assets/img/icon.png",
    // Enlaces de las tiendas. "" mientras no exista.
    stores: { appStore: "", googlePlay: "" },
    // Deciden qué apartados salen en privacidad, términos y soporte.
    features: {
      ads: false,       // muestra anuncios
      iap: false,       // tiene compras integradas
      analytics: false, // envía estadísticas o informes de fallos
      accounts: false,  // tiene cuentas o guardado en la nube
      offline: false    // se puede usar sin conexión
    }
  },

  developer: {
    // Persona o empresa responsable. Sale en los textos legales.
    name: "Men Chen",
    // Buzón real: Apple comprueba que funciona.
    email: "men.chen05@icloud.com",
    country: { es: "España", en: "Spain" }
  },

  // Fecha de la última revisión de los textos legales (AAAA-MM-DD).
  legal: { privacyUpdated: "2026-12-22", termsUpdated: "2026-12-22" }
};
