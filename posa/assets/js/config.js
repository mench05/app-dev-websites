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
    name: "Posa",
    tagline: {
      es: "Posa: guía de poses para fotos. Modelos 3D, cámara que te guía y RA.",
      en: "Posa: Photo Pose Guide. 3D models, a camera that coaches you, and AR."
    },
    // "released" (publicada) | "soon" (próximamente) | "dev" (en desarrollo)
    status: "soon",
    platforms: ["iPhone"],
    // Icono cuadrado opcional, por ejemplo "assets/img/icon.png". "" para no mostrarlo.
    icon: "",
    // Enlaces de las tiendas. "" mientras no exista.
    stores: { appStore: "", googlePlay: "" },
    // Deciden qué apartados salen en privacidad, términos y soporte.
    features: {
      ads: false,       // muestra anuncios
      iap: true,        // tiene compras integradas (suscripciones y compra vitalicia)
      analytics: false, // envía estadísticas o informes de fallos
      accounts: false,  // tiene cuentas o guardado en la nube
      offline: true     // se puede usar sin conexión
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
  legal: { privacyUpdated: "2026-12-20", termsUpdated: "2026-12-20" }
};
