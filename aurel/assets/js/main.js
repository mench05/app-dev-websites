/* Lógica común. Los datos están en config.js. */
(function () {
  "use strict";

  var SITE = window.SITE || {};
  var APP = SITE.app || SITE.game || {};
  var DEV = SITE.developer || {};
  var FEATURES = APP.features || {};
  var LANGS = ["es", "en"];
  var params = new URLSearchParams(location.search);
  var root = document.documentElement;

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
  // Se fija cuanto antes para que la página no parpadee en el otro idioma.
  root.lang = lang;
  root.setAttribute("data-lang", lang);

  function applyLang() {
    root.lang = lang;
    root.setAttribute("data-lang", lang);
    var title = root.getAttribute("data-title-" + lang);
    document.title = title ? title + " · " + txt(APP.name) : txt(APP.name);
    document.querySelectorAll("[data-set-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-set-lang") === lang));
    });
    var mail = document.getElementById("support-mail");
    if (mail) mail.href = supportMailto();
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

  /* ---------- Utilidades ---------- */

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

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
    return /^(https?:|mailto:|assets\/)/i.test(u || "") ? u : "#";
  }

  function formatDate(iso, l) {
    var d = new Date(iso + "T12:00:00");
    if (isNaN(d)) return iso || "";
    return new Intl.DateTimeFormat(l === "es" ? "es-ES" : "en-GB", { day: "numeric", month: "long", year: "numeric" }).format(d);
  }

  var T = {
    privacy: { es: "Privacidad", en: "Privacy" },
    terms: { es: "Términos", en: "Terms" },
    support: { es: "Soporte", en: "Support" },
    skip: { es: "Saltar al contenido", en: "Skip to content" },
    released: { es: "Disponible", en: "Available" },
    soon: { es: "Próximamente", en: "Coming soon" },
    dev: { es: "En desarrollo", en: "In development" },
    offline: { es: "Funciona sin conexión", en: "Works offline" },
    ads: { es: "Con anuncios", en: "Contains ads" },
    noAds: { es: "Sin anuncios", en: "No ads" },
    iap: { es: "Con compras integradas", en: "In-app purchases" },
    noIap: { es: "Sin compras", en: "No purchases" }
  };

  /* ---------- Cabecera y pie ---------- */

  function renderChrome() {
    var page = location.pathname.split("/").pop() || "index.html";
    var isHome = page === "index.html";
    var nav = [["privacy.html", T.privacy], ["terms.html", T.terms], ["support.html", T.support]];

    var header = document.getElementById("site-header");
    if (header) {
      header.innerHTML =
        '<a class="skip" href="#main">' + bi(T.skip) + "</a>" +
        '<header class="top"><div class="wrap top-row">' +
        '<a class="home" href="index.html">' + bi(APP.name) + "</a>" +
        (isHome ? "" : '<nav aria-label="Principal">' + nav.map(function (n) {
          return '<a href="' + n[0] + '"' + (n[0] === page ? ' aria-current="page"' : "") + ">" + bi(n[1]) + "</a>";
        }).join("") + "</nav>") +
        '<div class="lang" role="group" aria-label="Idioma / Language">' +
        LANGS.map(function (l) {
          return '<button type="button" data-set-lang="' + l + '">' + l.toUpperCase() + "</button>";
        }).join('<span aria-hidden="true">/</span>') + "</div>" +
        "</div></header>";
    }

    var footer = document.getElementById("site-footer");
    if (footer) {
      footer.innerHTML =
        '<footer class="bottom"><div class="wrap">' +
        "<p>© " + new Date().getFullYear() + " " + esc(DEV.name) + ' · <a href="mailto:' + esc(DEV.email) + '">' + esc(DEV.email) + "</a></p>" +
        (isHome ? "" : "<p>" + nav.map(function (n) { return '<a href="' + n[0] + '">' + bi(n[1]) + "</a>"; }).join(" · ") + "</p>") +
        "</div></footer>";
    }

    document.addEventListener("click", function (e) {
      var b = e.target.closest && e.target.closest("[data-set-lang]");
      if (b) setLang(b.getAttribute("data-set-lang"));
    });
  }

  /* ---------- Portada ---------- */

  function renderHome() {
    var facts = document.getElementById("facts");
    if (facts) {
      var list = (APP.platforms || []).map(esc);
      list.push(bi(T[APP.status] || T.dev));
      list.push(bi(FEATURES.ads ? T.ads : T.noAds));
      list.push(bi(FEATURES.iap ? T.iap : T.noIap));
      if (FEATURES.offline) list.push(bi(T.offline));
      facts.innerHTML = list.map(function (f) { return "<li>" + f + "</li>"; }).join("");
    }

    var icon = document.getElementById("icon");
    if (icon && APP.icon) {
      icon.innerHTML = '<img src="' + esc(safeUrl(APP.icon)) + '" alt="" width="88" height="88">';
    }

    var stores = document.getElementById("stores");
    var s = APP.stores || {};
    if (stores && (s.appStore || s.googlePlay)) {
      stores.innerHTML =
        (s.appStore ? '<a class="btn" href="' + esc(safeUrl(s.appStore)) + '" rel="noopener">App Store</a>' : "") +
        (s.googlePlay ? '<a class="btn" href="' + esc(safeUrl(s.googlePlay)) + '" rel="noopener">Google Play</a>' : "");
      stores.hidden = false;
    }
  }

  /* ---------- Variables y apartados de los textos ---------- */

  function fillText() {
    var values = { app: APP.name, game: APP.name, tagline: APP.tagline, developer: DEV.name, country: DEV.country };
    document.querySelectorAll("[data-v]").forEach(function (el) {
      var key = el.getAttribute("data-v");
      if (key === "email") {
        el.innerHTML = '<a href="mailto:' + esc(DEV.email) + '">' + esc(DEV.email) + "</a>";
      } else if (values[key] != null) {
        el.innerHTML = bi(values[key]);
      }
    });
    document.querySelectorAll("[data-date]").forEach(function (el) {
      var iso = (SITE.legal || {})[el.getAttribute("data-date")];
      if (!iso) return;
      el.innerHTML = '<span lang="es">' + esc(formatDate(iso, "es")) + '</span><span lang="en">' + esc(formatDate(iso, "en")) + "</span>";
    });
    // data-if="iap": solo si la aplicación tiene esa opción. data-unless="iap": solo si no la tiene.
    document.querySelectorAll("[data-if]").forEach(function (el) {
      el.hidden = !FEATURES[el.getAttribute("data-if")];
    });
    document.querySelectorAll("[data-unless]").forEach(function (el) {
      el.hidden = !!FEATURES[el.getAttribute("data-unless")];
    });
  }

  function buildToc() {
    var toc = document.getElementById("toc");
    if (!toc) return;
    var items = [];
    document.querySelectorAll(".legal section[id]").forEach(function (s) {
      var h = s.querySelector("h2");
      if (!s.hidden && h) items.push('<li><a href="#' + esc(s.id) + '">' + h.innerHTML + "</a></li>");
    });
    toc.innerHTML = items.join("");
  }

  /* ---------- Soporte ---------- */

  function supportMailto() {
    var name = txt(APP.name);
    var subject = (lang === "es" ? "Soporte: " : "Support: ") + name;
    var body = lang === "es"
      ? "Describe aquí lo que ocurre:\n\n\n---\nVersión de la aplicación: \nDispositivo y sistema (por ejemplo, iPhone 17, iOS 26): \n"
      : "Describe what is happening here:\n\n\n---\nApp version: \nDevice and system (for example, iPhone 17, iOS 26): \n";
    return "mailto:" + DEV.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  }

  function renderSupport() {
    var copy = document.getElementById("copy-mail");
    if (!copy || !navigator.clipboard) return;
    copy.hidden = false;
    copy.addEventListener("click", function () {
      navigator.clipboard.writeText(DEV.email).then(function () {
        copy.classList.add("is-done");
        setTimeout(function () { copy.classList.remove("is-done"); }, 2000);
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderChrome();
    renderHome();
    fillText();
    buildToc();
    renderSupport();
    applyLang();
  });
})();
