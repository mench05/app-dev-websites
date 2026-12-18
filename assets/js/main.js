/* Lógica común del sitio. No hace falta editarla: los datos están en config.js. */
(function () {
  "use strict";

  var SITE = window.SITE || {};
  var STUDIO = SITE.studio || {};
  var APPS = SITE.apps || [];
  var LANGS = ["es", "en"];
  var params = new URLSearchParams(location.search);
  var root = document.documentElement;
  var onLang = [];

  /* ---------- Idioma ---------- */

  function detectLang() {
    var q = (params.get("lang") || "").toLowerCase();
    if (LANGS.indexOf(q) >= 0) return q;
    try {
      var saved = localStorage.getItem("lang");
      if (LANGS.indexOf(saved) >= 0) return saved;
    } catch (e) { /* almacenamiento bloqueado */ }
    var prefs = navigator.languages || [navigator.language || ""];
    for (var i = 0; i < prefs.length; i++) {
      var code = String(prefs[i]).slice(0, 2).toLowerCase();
      if (LANGS.indexOf(code) >= 0) return code;
    }
    return "en";
  }

  var lang = detectLang();

  function applyLang() {
    root.lang = lang;
    root.setAttribute("data-lang", lang);
    var title = root.getAttribute("data-title-" + lang);
    if (title) document.title = title.replace("{studio}", STUDIO.name || "");
    onLang.forEach(function (fn) { fn(); });
  }

  function setLang(next) {
    if (LANGS.indexOf(next) < 0 || next === lang) return;
    lang = next;
    try { localStorage.setItem("lang", lang); } catch (e) { /* sin almacenamiento */ }
    if (params.has("lang")) {
      params.set("lang", lang);
      history.replaceState(null, "", location.pathname + "?" + params.toString() + location.hash);
    }
    applyLang();
  }

  // Se fija cuanto antes para que la página no parpadee en el otro idioma.
  root.lang = lang;
  root.setAttribute("data-lang", lang);

  /* ---------- Utilidades ---------- */

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // Texto plano en un idioma.
  function txt(v, l) {
    if (v == null) return "";
    if (typeof v === "string") return v;
    return v[l || lang] || v.es || v.en || "";
  }

  // HTML con los dos idiomas; el CSS muestra solo el activo.
  function bi(v) {
    if (v == null) return "";
    if (typeof v === "string") return esc(v);
    return '<span lang="es">' + esc(v.es || v.en) + '</span><span lang="en">' + esc(v.en || v.es) + "</span>";
  }

  function safeUrl(u) {
    return /^(https?:|mailto:|assets\/|[\w.-]+\.html)/i.test(u || "") ? u : "#";
  }

  function findApp(id) {
    for (var i = 0; i < APPS.length; i++) if (APPS[i].id === id) return APPS[i];
    return null;
  }

  function formatDate(iso, l) {
    var d = new Date(iso + "T12:00:00");
    if (isNaN(d)) return iso || "";
    return new Intl.DateTimeFormat(l === "es" ? "es-ES" : "en-GB", { day: "numeric", month: "long", year: "numeric" }).format(d);
  }

  var T = {
    apps: { es: "Aplicaciones", en: "Apps" },
    support: { es: "Soporte", en: "Support" },
    privacy: { es: "Privacidad", en: "Privacy" },
    terms: { es: "Términos", en: "Terms" },
    privacyLong: { es: "Política de privacidad", en: "Privacy policy" },
    termsLong: { es: "Términos y condiciones", en: "Terms and conditions" },
    skip: { es: "Saltar al contenido", en: "Skip to content" },
    rights: { es: "Todos los derechos reservados.", en: "All rights reserved." },
    released: { es: "Disponible", en: "Available" },
    soon: { es: "Próximamente", en: "Coming soon" },
    dev: { es: "En desarrollo", en: "In development" },
    offline: { es: "Funciona sin conexión", en: "Works offline" },
    online: { es: "Requiere conexión", en: "Requires a connection" },
    ads: { es: "Con anuncios", en: "Contains ads" },
    noAds: { es: "Sin anuncios", en: "No ads" },
    iap: { es: "Compras integradas", en: "In-app purchases" },
    noIap: { es: "Sin compras", en: "No purchases" },
    details: { es: "Ver detalles", en: "View details" },
    yes: { es: "Sí", en: "Yes" },
    no: { es: "No", en: "No" },
    emptyCatalog: { es: "Pronto publicaremos aquí nuestras aplicaciones.", en: "Our apps will be listed here soon." },
    allApps: { es: "Todas las aplicaciones", en: "All apps" },
    generalQuestion: { es: "Consulta general", en: "General enquiry" }
  };

  var PLATFORM = { ios: "iPhone", ipad: "iPad", android: "Android", web: "Web", pc: "PC", mac: "Mac" };

  function appIcon(app, cls) {
    var name = txt(app.name, "es");
    if (app.icon) {
      return '<img class="app-icon ' + (cls || "") + '" src="' + esc(safeUrl(app.icon)) + '" alt="" loading="lazy" width="96" height="96">';
    }
    var c = app.color || ["#7c5cff", "#ff7a8a"];
    var initials = name.split(/\s+/).map(function (w) { return w.charAt(0); }).join("").slice(0, 2).toUpperCase();
    return '<span class="app-icon app-icon--auto ' + (cls || "") + '" aria-hidden="true" style="background:linear-gradient(135deg,' +
      esc(c[0]) + "," + esc(c[1]) + ')">' + esc(initials) + "</span>";
  }

  function chips(app) {
    var f = app.features || {};
    var out = ['<span class="chip chip--' + esc(app.status) + '">' + bi(T[app.status] || T.dev) + "</span>"];
    (app.platforms || []).forEach(function (p) { out.push('<span class="chip">' + esc(PLATFORM[p] || p) + "</span>"); });
    out.push('<span class="chip">' + bi(f.offline ? T.offline : T.online) + "</span>");
    out.push('<span class="chip">' + bi(f.ads ? T.ads : T.noAds) + "</span>");
    out.push('<span class="chip">' + bi(f.iap ? T.iap : T.noIap) + "</span>");
    return '<div class="chips">' + out.join("") + "</div>";
  }

  function storeButtons(app) {
    var s = app.stores || {}, out = "";
    if (s.appStore) out += '<a class="btn btn--store" href="' + esc(safeUrl(s.appStore)) + '" rel="noopener">App Store</a>';
    if (s.googlePlay) out += '<a class="btn btn--store" href="' + esc(safeUrl(s.googlePlay)) + '" rel="noopener">Google Play</a>';
    return out;
  }

  /* ---------- Cabecera y pie ---------- */

  function renderChrome() {
    var page = location.pathname.split("/").pop() || "index.html";
    var nav = [
      ["index.html#catalog", T.apps, page === "index.html" || page === "app.html"],
      ["support.html", T.support, page === "support.html"],
      ["privacy.html", T.privacy, page === "privacy.html"],
      ["terms.html", T.terms, page === "terms.html"]
    ];
    var header = document.getElementById("site-header");
    if (header) {
      header.innerHTML =
        '<a class="skip" href="#main">' + bi(T.skip) + "</a>" +
        '<header class="site-header"><div class="wrap bar">' +
        '<a class="brand" href="index.html"><span class="mark" aria-hidden="true"></span>' + esc(STUDIO.name) + "</a>" +
        '<div class="lang" role="group" aria-label="Idioma / Language">' +
        LANGS.map(function (l) {
          return '<button type="button" class="lang-btn" data-set-lang="' + l + '">' + l.toUpperCase() + "</button>";
        }).join("") + "</div>" +
        '<nav class="nav" aria-label="Principal">' +
        nav.map(function (n) {
          return '<a href="' + n[0] + '"' + (n[2] ? ' aria-current="page"' : "") + ">" + bi(n[1]) + "</a>";
        }).join("") + "</nav></div></header>";
    }

    var footer = document.getElementById("site-footer");
    if (footer) {
      var links = STUDIO.links || {}, extra = "";
      if (links.appStore) extra += '<a href="' + esc(safeUrl(links.appStore)) + '" rel="noopener">App Store</a>';
      if (links.googlePlay) extra += '<a href="' + esc(safeUrl(links.googlePlay)) + '" rel="noopener">Google Play</a>';
      if (links.github) extra += '<a href="' + esc(safeUrl(links.github)) + '" rel="noopener">GitHub</a>';
      footer.innerHTML =
        '<footer class="site-footer"><div class="wrap foot">' +
        "<p>© " + new Date().getFullYear() + " " + esc(STUDIO.legalName || STUDIO.name) + ". " + bi(T.rights) + "</p>" +
        '<nav aria-label="Legal">' +
        '<a href="privacy.html">' + bi(T.privacyLong) + "</a>" +
        '<a href="terms.html">' + bi(T.termsLong) + "</a>" +
        '<a href="support.html">' + bi(T.support) + "</a>" +
        '<a href="mailto:' + esc(STUDIO.email) + '">' + esc(STUDIO.email) + "</a>" + extra +
        "</nav></div></footer>";
    }

    document.addEventListener("click", function (e) {
      var b = e.target.closest && e.target.closest("[data-set-lang]");
      if (b) setLang(b.getAttribute("data-set-lang"));
    });
    onLang.push(function () {
      document.querySelectorAll("[data-set-lang]").forEach(function (b) {
        b.setAttribute("aria-pressed", String(b.getAttribute("data-set-lang") === lang));
      });
    });
  }

  /* ---------- Variables en el texto ---------- */

  function fillVars(app) {
    var values = {
      studio: STUDIO.name,
      legalName: STUDIO.legalName || STUDIO.name,
      email: STUDIO.email,
      country: STUDIO.country,
      tagline: STUDIO.tagline,
      about: STUDIO.about
    };
    document.querySelectorAll("[data-v]").forEach(function (el) {
      var key = el.getAttribute("data-v");
      if (key === "email") {
        el.innerHTML = '<a href="mailto:' + esc(STUDIO.email) + '">' + esc(STUDIO.email) + "</a>";
      } else if (values[key] != null) {
        el.innerHTML = bi(values[key]);
      }
    });
    document.querySelectorAll("[data-date]").forEach(function (el) {
      var key = el.getAttribute("data-date");
      var iso = (app && app[key]) || (SITE.legal || {})[key];
      if (!iso) return;
      el.innerHTML = '<span lang="es">' + esc(formatDate(iso, "es")) + '</span><span lang="en">' + esc(formatDate(iso, "en")) + "</span>";
    });
    // Enlaces que deben conservar la aplicación elegida.
    if (app) {
      document.querySelectorAll("a[data-keep-app]").forEach(function (a) {
        var href = a.getAttribute("href").split("#");
        a.setAttribute("href", href[0] + "?app=" + encodeURIComponent(app.id) + (href[1] ? "#" + href[1] : ""));
      });
    }
  }

  /* ---------- Apartados según la aplicación ---------- */

  function applyFeatures(app) {
    var f = app ? app.features || {} : null;
    document.querySelectorAll("[data-if]").forEach(function (el) {
      el.hidden = f ? !f[el.getAttribute("data-if")] : false;
    });
    document.querySelectorAll("[data-unless]").forEach(function (el) {
      el.hidden = f ? !!f[el.getAttribute("data-unless")] : true;
    });
    document.querySelectorAll("[data-app-only]").forEach(function (el) { el.hidden = !app; });
    document.querySelectorAll("[data-generic-only]").forEach(function (el) { el.hidden = !!app; });
    document.querySelectorAll("[data-app-name]").forEach(function (el) { if (app) el.innerHTML = bi(app.name); });

    var summary = document.getElementById("app-summary");
    if (summary && app) {
      var rows = [
        [{ es: "Anuncios (Unity Ads)", en: "Ads (Unity Ads)" }, f.ads],
        [{ es: "Compras integradas", en: "In-app purchases" }, f.iap],
        [{ es: "Estadísticas o informes de fallos", en: "Analytics or crash reports" }, f.analytics],
        [{ es: "Cuenta de usuario", en: "User account" }, f.accounts],
        [{ es: "Funciona sin conexión", en: "Works offline" }, f.offline]
      ];
      summary.innerHTML = rows.map(function (r) {
        return "<div><dt>" + bi(r[0]) + '</dt><dd class="' + (r[1] ? "is-yes" : "is-no") + '">' + bi(r[1] ? T.yes : T.no) + "</dd></div>";
      }).join("");
    }
  }

  /* ---------- Índice de los textos legales ---------- */

  function buildToc() {
    var toc = document.getElementById("toc");
    if (!toc) return;
    var items = [];
    document.querySelectorAll(".legal section[id]").forEach(function (s) {
      var h = s.querySelector("h2");
      if (s.hidden || !h) return;
      items.push('<li><a href="#' + esc(s.id) + '">' + h.innerHTML + "</a></li>");
    });
    toc.innerHTML = items.join("");
  }

  /* ---------- Catálogo ---------- */

  function renderCatalog() {
    var box = document.getElementById("catalog-grid");
    if (!box) return;
    if (!APPS.length) {
      box.innerHTML = '<p class="empty">' + bi(T.emptyCatalog) + "</p>";
      return;
    }
    box.innerHTML = APPS.map(function (app) {
      var id = encodeURIComponent(app.id);
      return '<article class="card" id="' + esc(app.id) + '">' +
        '<a class="card-head" href="app.html?id=' + id + '">' + appIcon(app) +
        "<span><h3>" + bi(app.name) + "</h3><p>" + bi(app.tagline) + "</p></span></a>" +
        chips(app) +
        '<div class="card-actions">' + storeButtons(app) +
        '<a class="btn btn--ghost" href="app.html?id=' + id + '">' + bi(T.details) + "</a></div>" +
        '<p class="card-links"><a href="privacy.html?app=' + id + '">' + bi(T.privacy) + "</a>" +
        '<a href="terms.html?app=' + id + '">' + bi(T.terms) + "</a>" +
        '<a href="support.html?app=' + id + '">' + bi(T.support) + "</a></p></article>";
    }).join("");
  }

  /* ---------- Ficha de una aplicación ---------- */

  function renderAppPage(app) {
    var box = document.getElementById("app-detail");
    if (!box) return;
    if (!app) {
      box.innerHTML = '<div class="notfound"><h1><span lang="es">No encontramos esa aplicación</span><span lang="en">We could not find that app</span></h1>' +
        '<p><a class="btn" href="index.html#catalog">' + bi(T.allApps) + "</a></p></div>";
      return;
    }
    root.setAttribute("data-title-es", txt(app.name, "es") + " · {studio}");
    root.setAttribute("data-title-en", txt(app.name, "en") + " · {studio}");
    var id = encodeURIComponent(app.id);
    var shots = (app.screenshots || []).map(function (src) {
      return '<img src="' + esc(safeUrl(src)) + '" alt="" loading="lazy">';
    }).join("");
    var stores = storeButtons(app);
    box.innerHTML =
      '<p class="crumb"><a href="index.html#catalog">← ' + bi(T.allApps) + "</a></p>" +
      '<div class="app-hero">' + appIcon(app, "app-icon--lg") +
      "<div><h1>" + bi(app.name) + '</h1><p class="lead">' + bi(app.tagline) + "</p>" + chips(app) +
      (stores ? '<div class="card-actions">' + stores + "</div>" : "") + "</div></div>" +
      '<p class="app-desc">' + bi(app.description) + "</p>" +
      (shots ? '<div class="shots">' + shots + "</div>" : "") +
      '<div class="app-links">' +
      '<a class="tile" href="privacy.html?app=' + id + '"><strong>' + bi(T.privacyLong) + '</strong><span><span lang="es">Qué datos trata esta aplicación y cuáles no.</span><span lang="en">What data this app handles, and what it does not.</span></span></a>' +
      '<a class="tile" href="terms.html?app=' + id + '"><strong>' + bi(T.termsLong) + '</strong><span><span lang="es">Las condiciones de uso.</span><span lang="en">The conditions of use.</span></span></a>' +
      '<a class="tile" href="support.html?app=' + id + '"><strong>' + bi(T.support) + '</strong><span><span lang="es">Ayuda, preguntas frecuentes y contacto.</span><span lang="en">Help, frequently asked questions and contact.</span></span></a>' +
      "</div>";
  }

  /* ---------- Soporte ---------- */

  function renderSupport(app) {
    var select = document.getElementById("support-app");
    var mail = document.getElementById("support-mail");
    if (!select || !mail) return;

    function options() {
      var current = select.value || (app ? app.id : "");
      select.innerHTML = '<option value="">' + esc(txt(T.generalQuestion)) + "</option>" +
        APPS.map(function (a) { return '<option value="' + esc(a.id) + '">' + esc(txt(a.name)) + "</option>"; }).join("");
      select.value = current;
    }

    function update() {
      var chosen = findApp(select.value);
      var name = chosen ? txt(chosen.name) : STUDIO.name;
      var subject = lang === "es" ? "Soporte: " + name : "Support: " + name;
      var body = lang === "es"
        ? "Describe aquí lo que ocurre:\n\n\n---\nAplicación: " + name + "\nVersión de la aplicación: \nDispositivo y sistema (por ejemplo, iPhone 15, iOS 18): \n"
        : "Describe what is happening here:\n\n\n---\nApp: " + name + "\nApp version: \nDevice and system (for example, iPhone 15, iOS 18): \n";
      mail.href = "mailto:" + STUDIO.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      applyFeatures(chosen);
      document.querySelectorAll("a[data-app-link]").forEach(function (a) {
        a.href = a.getAttribute("data-app-link") + (chosen ? "?app=" + encodeURIComponent(chosen.id) : "");
      });
    }

    select.addEventListener("change", update);
    onLang.push(function () { options(); update(); });

    var copy = document.getElementById("copy-mail");
    if (copy && navigator.clipboard) {
      copy.hidden = false;
      copy.addEventListener("click", function () {
        navigator.clipboard.writeText(STUDIO.email).then(function () {
          copy.classList.add("is-done");
          setTimeout(function () { copy.classList.remove("is-done"); }, 1800);
        });
      });
    }
  }

  /* ---------- Arranque ---------- */

  document.addEventListener("DOMContentLoaded", function () {
    var app = findApp(params.get("app") || params.get("id"));
    renderChrome();
    renderCatalog();
    renderAppPage(app);
    fillVars(app);
    applyFeatures(app);
    renderSupport(app);
    buildToc();
    applyLang();
  });
})();
