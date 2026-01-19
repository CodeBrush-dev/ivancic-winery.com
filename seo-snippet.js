// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.ivancic-winery.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.ivancic-winery.com/","title_tag":"Wine Tasting Novigrad & Wine Shop | Moreno Ivančić Winery","meta_description":"Book a wine tasting experience at our family-owned Novigrad winery. Taste premium Istrian wine like Malvazija, Teran and Muscat, and shop extra virgin olive oil and Istrian brandy."},{"page_url":"https://www.ivancic-winery.com/copy-of-apartment-for-rent","title_tag":"Premium Istrian Wine & Olive Oil | Moreno Ivančić Winery","meta_description":"Shop our wine shop in Novigrad for premium Istrian wine: Malvazija, Teran, Muscat. Buy extra virgin olive oil, Istrian brandy and liqueurs — limited editions available."},{"page_url":"https://www.ivancic-winery.com/winetasting","title_tag":"Wine Tasting Novigrad Experience | Moreno Ivančić Winery","meta_description":"Join guided and group wine tastings in Novigrad. Choose small, medium or large packages featuring Malvazija, Teran and local grapes. Reserve your authentic Istrian wine experience."},{"page_url":"https://www.ivancic-winery.com/gallery","title_tag":"Wine Experience Novigrad Gallery | Moreno Ivančić Winery","meta_description":"Explore photos of our wine tasting, wine shop and family-owned Novigrad winery. See Malvazija, Teran and the Istrian wine experience before your visit."},{"page_url":"https://www.ivancic-winery.com/services-4","title_tag":"Apartment & Wine Stay Novigrad | Moreno Ivančić Winery","meta_description":"Stay at our Relax & Wine apartment on the family-owned winery estate in Novigrad. Guests receive a bottle on arrival and easy access to wine tasting and the wine shop."}],"keywords":["wine tasting novigrad","wine shop novigrad","novigrad winery","premium istrian wine","wine experience novigrad","istrian olive oil","family-owned winery","local grapes novigrad","malvazija","istrian brandy","extra virgin olive oil","wine tasting experience","group wine tasting","teran","muscat"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "MORENO IVANČIĆ WINERY",
  "image": "https://static.wixstatic.com/media/02916c_3590f6c691384b8fae92c11ae85fa563%7Emv2_d_2336_4160_s_2.jpg/v1/fit/w_2500,h_1330,al_c/02916c_3590f6c691384b8fae92c11ae85fa563%7Emv2_d_2336_4160_s_2.jpg",
  "url": "https://www.ivancic-winery.com/",
  "telephone": "+385959768006",
  "email": "ivancic.wines@gmail.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "A Domovinskih žrtava 20",
    "addressLocality": "Novigrad-Cittanova",
    "postalCode": "52466",
    "addressCountry": "HR"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 45.327667,
    "longitude": 13.575056
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "https://schema.org/Monday",
        "https://schema.org/Tuesday",
        "https://schema.org/Wednesday",
        "https://schema.org/Thursday",
        "https://schema.org/Friday",
        "https://schema.org/Saturday"
      ],
      "opens": "10:00",
      "closes": "16:00"
    }
  ],
  "description": "Family-owned boutique winery in Novigrad-Cittanova producing Istrian wines, liqueurs, brandy and extra virgin olive oil. Tasting room and wine shop offering guided wine tasting packages and product sales.",
  "contactPoint": [
    {
      "@type": "ContactPoint",
      "contactType": "customer service",
      "telephone": "+385959768006",
      "email": "ivancic.wines@gmail.com",
      "areaServed": "HR"
    }
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Wine, olive oil and spirits catalog",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Product",
          "name": "Malvazija Salis 2024",
          "description": "Dry white wine. Grape variety: Istrian Malvazija. Alcohol: 12,5 %. Vinification: stainless steel. Bottle size: 0,75 l. Serving temperature: 10-12 °C."
        },
        "price": "11.00",
        "priceCurrency": "EUR"
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Product",
          "name": "Malvazija Betonika 2021 (limited edition)",
          "description": "Dry white wine. Grape variety: Istrian Malvazija. Alcohol: 13 %. Vinification: 2 years in concrete, 4 days maceration. Bottle size: 0,75 l."
        },
        "price": "22.00",
        "priceCurrency": "EUR"
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Product",
          "name": "Sparkling wine San Vidal (extra brut)",
          "description": "Sparkling wine. Grape variety: 80% Istrian Malvazija, 20% Chardonnay. Alcohol: 12 %. Classic method; 2 years on yeast. Bottle size: 0,75 l."
        },
        "price": "19.70",
        "priceCurrency": "EUR"
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Product",
          "name": "Teran San Cosmo 2023",
          "description": "Dry red wine. Grape variety: Teran. Alcohol: 13 %. Vinification: barrique. Bottle size: 0,75 l. Serving temperature: 18 °C."
        },
        "price": "13.00",
        "priceCurrency": "EUR"
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Product",
          "name": "Cabernet Sauvignon Vigna nera 2022",
          "description": "Dry red wine. Grape variety: Cabernet sauvignon. Alcohol: 13 %. Vinification: 2 years in barrique. Bottle size: 0,75 l."
        },
        "price": "22.00",
        "priceCurrency": "EUR"
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Product",
          "name": "Extra Virgin Olive Oil 2024 (0.25 l)",
          "description": "Istrian blend extra virgin olive oil. Bottle 0,25 l."
        },
        "price": "9.00",
        "priceCurrency": "EUR"
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Product",
          "name": "Extra Virgin Olive Oil 2024 (0.50 l)",
          "description": "Istrian blend extra virgin olive oil. Bottle 0,50 l."
        },
        "price": "17.00",
        "priceCurrency": "EUR"
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Product",
          "name": "Teranino Liqueur",
          "description": "Teranino liqueur. Alcohol: 20 %. Package: 0,70 l."
        },
        "price": "22.00",
        "priceCurrency": "EUR"
      }
    ]
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
