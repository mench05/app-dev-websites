/*
 * CONFIGURACIÓN — el único archivo que hay que editar.
 * Para otro juego: copia la carpeta entera y cambia estos datos.
 *
 * Los textos admiten dos formas:
 *   "Igual en ambos idiomas"
 *   { es: "En español", en: "In English" }
 */
window.SITE = {
  game: {
    name: "Cozy Tidy",
    tagline: {
      es: "Un juego tranquilo de ordenar habitaciones pequeñas, pieza a pieza.",
      en: "A calm game about tidying small rooms, one piece at a time."
    },
    // "released" (publicado) | "soon" (próximamente) | "dev" (en desarrollo)
    status: "dev",
    platforms: ["iPhone"],
    // Icono cuadrado opcional, por ejemplo "assets/img/icon.png". "" para no mostrarlo.
    icon: "",
    // Enlaces de las tiendas. "" mientras no exista.
    stores: { appStore: "", googlePlay: "" },
    // Deciden qué apartados salen en privacidad, términos y soporte.
    features: {
      ads: false,       // muestra anuncios (Unity Ads)
      iap: false,       // tiene compras integradas
      analytics: false, // envía estadísticas o informes de fallos
      accounts: false,  // tiene cuentas o guardado en la nube
      offline: true     // se puede jugar sin conexión
    }
  },

  developer: {
    // Persona o empresa responsable. Sale en los textos legales.
    name: "Men Chen",
    // Buzón real: Apple y Google comprueban que funciona.
    email: "men.chen05@icloud.com",
    country: { es: "España", en: "Spain" }
  },

  // Fecha de la última revisión de los textos legales (AAAA-MM-DD).
  legal: { privacyUpdated: "2026-12-18", termsUpdated: "2026-12-18" }
};
