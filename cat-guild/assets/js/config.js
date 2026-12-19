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
    name: "Cat Guild",
    tagline: {
      es: "Cat Guild: Idle Adventure Tycoon. Dirige un gremio de gatos aventureros.",
      en: "Cat Guild: Idle Adventure Tycoon. Run a guild of adventurer cats."
    },
    // "released" (publicado) | "soon" (próximamente) | "dev" (en desarrollo)
    status: "soon",
    platforms: ["iPhone"],
    // Icono cuadrado opcional, por ejemplo "assets/img/icon.png". "" para no mostrarlo.
    icon: "",
    // Enlaces de las tiendas. "" mientras no exista.
    stores: { appStore: "", googlePlay: "" },
    // Deciden qué apartados salen en privacidad, términos y soporte.
    features: {
      ads: true,        // muestra anuncios (Unity LevelPlay)
      iap: true,        // tiene compras integradas
      analytics: false, // envía estadísticas o informes de fallos
      accounts: false,  // tiene cuentas o guardado en la nube
      offline: true     // se puede jugar sin conexión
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
  legal: { privacyUpdated: "2026-12-19", termsUpdated: "2026-12-19" }
};
