/* ==========================================================================
   VELZ CELULARES — Catálogo 2026
   Apple-Grade Showcase Engine · Preloading · Lenis + GSAP ScrollTrigger
   ========================================================================== */

(() => {
  "use strict";

  const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const WHATSAPP_BASE = "https://wa.me/51930278973";

  // Catálogo oficial 2026: precios, capacidades, especificaciones y fotografías transparentes reales
  const MODELS = {
    "iphone-13": {
      id: "iphone-13",
      series: "13",
      name: "IPHONE 13",
      slideNote: "SERIE 13 · LÁMINA 03",
      defaultColor: "ROSADO",
      capacities: [{ cap: "128 GB", price: "$1500 SOLES" }],
      specs: ['6,1" Super Retina XDR', "A15 BIONIC", "4 GB RAM", "128 GB ALMACENAMIENTO"],
      colors: [
        { key: "BLANCO", label: "Blanco (Starlight)", swatch: "#F2F2EE", file: "assets/phones/iphone-13-blanco.png" },
        { key: "NEGRO", label: "Negro (Midnight)", swatch: "#1F2024", file: "assets/phones/iphone-13-negro.png" },
        { key: "ROJO", label: "Rojo (PRODUCT)RED", swatch: "#BA1E2A", file: "assets/phones/iphone-13-rojo.png" },
        { key: "AZUL", label: "Azul", swatch: "#29698E", file: "assets/phones/iphone-13-azul.png" },
        { key: "ROSADO", label: "Rosado", swatch: "#F3CFD6", file: "assets/phones/iphone-13-rosado.png" }
      ]
    },
    "iphone-13-pro": {
      id: "iphone-13-pro",
      series: "13",
      name: "IPHONE 13 PRO",
      slideNote: "SERIE 13 · LÁMINA 04",
      defaultColor: "GRAFITO",
      capacities: [
        { cap: "128 GB", price: "$1890 SOLES" },
        { cap: "256 GB", price: "$1990 SOLES" }
      ],
      specs: ["SUPER RETINA XDR 6,1\"", "A15 BIONIC", "6 GB RAM", "12 · 12 · 12 MP"],
      colors: [
        { key: "NEGRO", label: "Negro Grafito", swatch: "#232326", file: "assets/phones/iphone-13-pro-negro.png" },
        { key: "BLANCO", label: "Blanco (Plata)", swatch: "#F1F2F4", file: "assets/phones/iphone-13-pro-blanco.png" },
        { key: "DORADO", label: "Dorado", swatch: "#DFC79A", file: "assets/phones/iphone-13-pro-dorado.png" },
        { key: "AZUL", label: "Azul Sierra", swatch: "#6F92B2", file: "assets/phones/iphone-13-pro-azul.png" },
        { key: "GRAFITO", label: "Grafito", swatch: "#59595D", file: "assets/phones/iphone-13-pro-grafito.png" }
      ]
    },
    "iphone-13-pro-max": {
      id: "iphone-13-pro-max",
      series: "13",
      name: "IPHONE 13 PRO MAX",
      slideNote: "SERIE 13 · LÁMINA 04",
      defaultColor: "AZUL",
      capacities: [
        { cap: "128 GB", price: "$2190 SOLES" },
        { cap: "256 GB", price: "$2290 SOLES" }
      ],
      specs: ["A15 BIONIC", "48 · 12 · 12 MP", "6 GB RAM LPDDR5X", "256 GB ALMACENAMIENTO"],
      colors: [
        { key: "NEGRO", label: "Negro Grafito", swatch: "#232326", file: "assets/phones/iphone-13-pro-max-negro.png" },
        { key: "PLATA", label: "Plata", swatch: "#E4E6E8", file: "assets/phones/iphone-13-pro-max-plata.png" },
        { key: "DORADO", label: "Dorado", swatch: "#DFC79A", file: "assets/phones/iphone-13-pro-max-dorado.png" },
        { key: "AZUL", label: "Azul Sierra", swatch: "#6F92B2", file: "assets/phones/iphone-13-pro-max-azul.png" },
        { key: "GRAFITO", label: "Grafito", swatch: "#59595D", file: "assets/phones/iphone-13-pro-max-grafito.png" }
      ]
    },
    "iphone-14": {
      id: "iphone-14",
      series: "14",
      name: "IPHONE 14",
      slideNote: "SERIE 14 · LÁMINA 05",
      defaultColor: "AZUL",
      capacities: [{ cap: "128 GB", price: "$1699 SOLES" }],
      specs: ['6,1" Super Retina XDR', "A15 BIONIC", "6 GB RAM LPDDR5X", "128 GB ALMACENAMIENTO"],
      colors: [
        { key: "BLANCO", label: "Blanco (Starlight)", swatch: "#F5F5F0", file: "assets/phones/iphone-14-blanco.png" },
        { key: "NEGRO", label: "Negro (Midnight)", swatch: "#1C2127", file: "assets/phones/iphone-14-negro.png" },
        { key: "ROJO", label: "Rojo (PRODUCT)RED", swatch: "#E11D2D", file: "assets/phones/iphone-14-rojo.png" },
        { key: "AZUL", label: "Azul", swatch: "#8CA8BE", file: "assets/phones/iphone-14-azul.png" }
      ]
    },
    "iphone-14-pro": {
      id: "iphone-14-pro",
      series: "14",
      name: "IPHONE 14 PRO",
      slideNote: "SERIE 14 · LÁMINA 06",
      defaultColor: "MORADO",
      capacities: [
        { cap: "128 GB", price: "$2190 SOLES" },
        { cap: "256 GB", price: "$2290 SOLES" }
      ],
      specs: ["PANTALLA DE 120 Hz", "48 · 12 · 12 MP", "6 GB RAM", "256 GB ALMACENAMIENTO"],
      colors: [
        { key: "MORADO", label: "Morado Oscuro", swatch: "#594F63", file: "assets/phones/iphone-14-pro-morado.png" },
        { key: "NEGRO", label: "Negro Espacial", swatch: "#1F2022", file: "assets/phones/iphone-14-pro-negro.png" },
        { key: "PLATA", label: "Plata", swatch: "#EAEAE6", file: "assets/phones/iphone-14-pro-plata.png" },
        { key: "ORO", label: "Oro", swatch: "#DFCBA1", file: "assets/phones/iphone-14-pro-oro.png" }
      ]
    },
    "iphone-14-pro-max": {
      id: "iphone-14-pro-max",
      series: "14",
      name: "IPHONE 14 PRO MAX",
      slideNote: "SERIE 14 · LÁMINA 07",
      defaultColor: "MORADO",
      capacities: [
        { cap: "128 GB", price: "$2550 SOLES" },
        { cap: "256 GB", price: "$2650 SOLES" }
      ],
      specs: ["A16 BIONIC", "48 · 12 · 12 MP", "6 GB RAM LPDDR5X", "256 GB ALMACENAMIENTO"],
      colors: [
        { key: "MORADO", label: "Morado Oscuro", swatch: "#594F63", file: "assets/phones/iphone-14-pro-max-morado.png" },
        { key: "NEGRO", label: "Negro Espacial", swatch: "#1F2022", file: "assets/phones/iphone-14-pro-max-negro.png" },
        { key: "PLATA", label: "Plata", swatch: "#EAEAE6", file: "assets/phones/iphone-14-pro-max-plata.png" },
        { key: "DORADO", label: "Dorado", swatch: "#DFCBA1", file: "assets/phones/iphone-14-pro-max-dorado.png" }
      ]
    },
    "iphone-15": {
      id: "iphone-15",
      series: "15",
      name: "IPHONE 15",
      slideNote: "SERIE 15 · LÁMINA 08",
      defaultColor: "ROSADO",
      capacities: [{ cap: "128 GB", price: "$2150 SOLES" }],
      specs: ["A16 BIONIC", "DYNAMIC ISLAND", "6 GB RAM", "128 GB ALMACENAMIENTO"],
      colors: [
        { key: "ROSADO", label: "Rosado", swatch: "#F2D5DB", file: "assets/phones/iphone-15-rosado.png" },
        { key: "BLANCO", label: "Blanco Glacial", swatch: "#F5F5F7", file: "assets/phones/iphone-15-blanco.png" },
        { key: "NEGRO", label: "Negro", swatch: "#282A2E", file: "assets/phones/iphone-15-negro.png" },
        { key: "CELESTE", label: "Celeste", swatch: "#CBDCE8", file: "assets/phones/iphone-15-celeste.png" }
      ]
    },
    "iphone-15-pro": {
      id: "iphone-15-pro",
      series: "15",
      name: "IPHONE 15 PRO",
      slideNote: "SERIE 15 · LÁMINA 09",
      defaultColor: "TIT. BLANCO",
      capacities: [
        { cap: "128 GB", price: "$2650 SOLES" },
        { cap: "256 GB", price: "$2750 SOLES" }
      ],
      specs: ["48 · 12 · 12 MP", "3.290 MAH", "8 GB DE RAM", "256 GB ALMACENAMIENTO"],
      colors: [
        { key: "TIT. NATURAL", label: "Titanio Natural", swatch: "#B7B2A8", file: "assets/phones/iphone-15-pro-tit-natural.png" },
        { key: "TIT. AZUL", label: "Titanio Azul", swatch: "#37495E", file: "assets/phones/iphone-15-pro-tit-azul.png" },
        { key: "TIT. BLANCO", label: "Titanio Blanco", swatch: "#F1F1ED", file: "assets/phones/iphone-15-pro-tit-blanco.png" },
        { key: "TIT. NEGRO", label: "Titanio Negro", swatch: "#2B2C2F", file: "assets/phones/iphone-15-pro-tit-negro.png" }
      ]
    },
    "iphone-15-pro-max": {
      id: "iphone-15-pro-max",
      series: "15",
      name: "IPHONE 15 PRO MAX",
      slideNote: "SERIE 15 · LÁMINA 10",
      defaultColor: "AZUL",
      capacities: [{ cap: "256 GB", price: "$3100 SOLES" }],
      specs: ["A17 PRO BIONIC", "48 · 12 · 12 MP · 4.422 MAH", "8 GB DE RAM", "256 GB ALMACENAMIENTO"],
      colors: [
        { key: "NEGRO", label: "Titanio Negro", swatch: "#2D2E32", file: "assets/phones/iphone-15-pro-max-negro.png" },
        { key: "BLANCO", label: "Titanio Blanco", swatch: "#F1F1EE", file: "assets/phones/iphone-15-pro-max-blanco.png" },
        { key: "AZUL", label: "Titanio Azul", swatch: "#3D516B", file: "assets/phones/iphone-15-pro-max-azul.png" },
        { key: "NATURAL", label: "Titanio Natural", swatch: "#BEB9AF", file: "assets/phones/iphone-15-pro-max-natural.png" }
      ]
    },
    "iphone-16": {
      id: "iphone-16",
      series: "16",
      name: "IPHONE 16",
      slideNote: "SERIE 16 · LÁMINA 11",
      defaultColor: "MORADO",
      capacities: [
        { cap: "128 GB", price: "$2650 SOLES" },
        { cap: "256 GB", price: "$2750 SOLES" }
      ],
      specs: ["A18 BIONIC", '6,1" Super Retina XDR', "6 GB RAM", "128 GB ALMACENAMIENTO"],
      colors: [
        { key: "MORADO", label: "Morado (Ultramarino)", swatch: "#7B8CE8", file: "assets/phones/iphone-16-morado.png" },
        { key: "ROSADO", label: "Rosado", swatch: "#F1A7D2", file: "assets/phones/iphone-16-rosado.png" },
        { key: "BLANCO", label: "Blanco", swatch: "#F5F5F7", file: "assets/phones/iphone-16-blanco.png" },
        { key: "VERDE", label: "Verde Azulado", swatch: "#98CEC6", file: "assets/phones/iphone-16-verde.png" },
        { key: "NEGRO", label: "Negro", swatch: "#222327", file: "assets/phones/iphone-16-negro.png" }
      ]
    },
    "iphone-16-pro": {
      id: "iphone-16-pro",
      series: "16",
      name: "IPHONE 16 PRO",
      slideNote: "SERIE 16 · LÁMINA 12",
      defaultColor: "TIT. NEGRO",
      capacities: [
        { cap: "128 GB", price: "$3150 SOLES" },
        { cap: "256 GB", price: "$3350 SOLES" }
      ],
      specs: ["A18 PRO BIONIC", 'SUPER RETINA XDR 6,3"', "48 · 48 · 12 MP", "256 GB ALMACENAMIENTO"],
      colors: [
        { key: "TIT. DESIERTO", label: "Titanio Desierto", swatch: "#C5A891", file: "assets/phones/iphone-16-pro-tit-desierto.png" },
        { key: "TIT. NATURAL", label: "Titanio Natural", swatch: "#B7B2A8", file: "assets/phones/iphone-16-pro-tit-natural.png" },
        { key: "TIT. BLANCO", label: "Titanio Blanco", swatch: "#F1F1EE", file: "assets/phones/iphone-16-pro-tit-blanco.png" },
        { key: "TIT. NEGRO", label: "Titanio Negro", swatch: "#262629", file: "assets/phones/iphone-16-pro-tit-negro.png" }
      ]
    },
    "iphone-16-pro-max": {
      id: "iphone-16-pro-max",
      series: "16",
      name: "IPHONE 16 PRO MAX",
      slideNote: "SERIE 16 · LÁMINA 12",
      defaultColor: "TIT. NATURAL",
      capacities: [{ cap: "256 GB", price: "$3650 SOLES" }],
      specs: ["A18 PRO BIONIC", 'SUPER RETINA XDR 6,9"', "48 · 48 · 12 MP", "256 GB ALMACENAMIENTO"],
      colors: [
        { key: "TIT. DESIERTO", label: "Titanio Desierto", swatch: "#C5A891", file: "assets/phones/iphone-16-pro-max-tit-desierto.png" },
        { key: "TIT. NATURAL", label: "Titanio Natural", swatch: "#B7B2A8", file: "assets/phones/iphone-16-pro-max-tit-natural.png" },
        { key: "TIT. BLANCO", label: "Titanio Blanco", swatch: "#F1F1EE", file: "assets/phones/iphone-16-pro-max-tit-blanco.png" },
        { key: "TIT. NEGRO", label: "Titanio Negro", swatch: "#262629", file: "assets/phones/iphone-16-pro-max-tit-negro.png" }
      ]
    },
    "iphone-17": {
      id: "iphone-17",
      series: "17",
      name: "IPHONE 17",
      slideNote: "SERIE 17 · LÁMINA 13 · NUEVA GENERACIÓN",
      defaultColor: "ROSADO",
      capacities: [{ cap: "256 GB", price: "$3450 SOLES" }],
      specs: ["120 Hz", 'LTPO OLED 6,3"', "8 GB RAM", "256 GB ALMACENAMIENTO"],
      colors: [
        { key: "BLANCO", label: "Blanco", swatch: "#F5F5F7", file: "assets/phones/iphone-17-blanco.png" },
        { key: "NEGRO", label: "Negro", swatch: "#1F2024", file: "assets/phones/iphone-17-negro.png" },
        { key: "ROSADO", label: "Rosado (Lavanda)", swatch: "#E5CFE8", file: "assets/phones/iphone-17-rosado.png" },
        { key: "VERDE", label: "Verde Salvia", swatch: "#98C7B4", file: "assets/phones/iphone-17-verde.png" },
        { key: "AZUL", label: "Azul Neblina", swatch: "#7EA7D9", file: "assets/phones/iphone-17-azul.png" }
      ]
    },
    "iphone-17-pro": {
      id: "iphone-17-pro",
      series: "17",
      name: "IPHONE 17 PRO",
      slideNote: "SERIE 17 · LÁMINA 14 · 48MP ON ALL THREE CAMERAS",
      defaultColor: "ANARANJADO",
      capacities: [{ cap: "256 GB", price: "$4650 SOLES" }],
      specs: ['OLED XDR 6,3"', "48 · 48 · 48 MP", "8 GB RAM", "256 GB ALMACENAMIENTO"],
      colors: [
        { key: "ANARANJADO", label: "Anaranjado Cósmico", swatch: "#E97A35", file: "assets/phones/iphone-17-pro-anaranjado.png" },
        { key: "NEGRO", label: "Negro (Azul Profundo)", swatch: "#2B3448", file: "assets/phones/iphone-17-pro-negro.png" },
        { key: "PLATA", label: "Plata", swatch: "#E6E7EB", file: "assets/phones/iphone-17-pro-plata.png" }
      ]
    },
    "iphone-17-pro-max": {
      id: "iphone-17-pro-max",
      series: "17",
      name: "IPHONE 17 PRO MAX",
      slideNote: "SERIE 17 · LÁMINA 15 · 48MP ON ALL THREE CAMERAS",
      defaultColor: "ANARANJADO",
      capacities: [{ cap: "256 GB", price: "$4790 SOLES" }],
      specs: ['OLED XDR 6,3"', "48 · 48 · 48 MP", "8 GB RAM", "256 GB ALMACENAMIENTO"],
      colors: [
        { key: "ANARANJADO", label: "Anaranjado Cósmico", swatch: "#E97A35", file: "assets/phones/iphone-17-pro-max-anaranjado.png" },
        { key: "NEGRO", label: "Negro (Azul Profundo)", swatch: "#2B3448", file: "assets/phones/iphone-17-pro-max-negro.png" },
        { key: "PLATA", label: "Plata", swatch: "#E6E7EB", file: "assets/phones/iphone-17-pro-max-plata.png" }
      ]
    }
  };

  /* ------------------------------------------------------------------------
     Image Preloader (Zero-flicker Apple-style color switching)
     ------------------------------------------------------------------------ */
  const preloadedUrls = new Set();
  function preloadImage(src) {
    if (!src || preloadedUrls.has(src)) return;
    preloadedUrls.add(src);
    const img = new Image();
    img.decoding = "async";
    img.src = src;
  }

  function preloadSeries(seriesKey) {
    Object.values(MODELS).forEach((model) => {
      if (model.series === seriesKey) {
        model.colors.forEach((c) => preloadImage(c.file));
      }
    });
  }

  /* ------------------------------------------------------------------------
     Lenis Smooth Scroll + GSAP ScrollTrigger Setup
     ------------------------------------------------------------------------ */
  let lenis = null;
  const hasGSAP = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";

  if (hasGSAP) {
    gsap.registerPlugin(ScrollTrigger);
  }

  if (!REDUCED_MOTION && typeof window.Lenis !== "undefined") {
    lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.35
    });

    if (hasGSAP) {
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0);
    } else {
      const rafLoop = (t) => {
        lenis.raf(t);
        requestAnimationFrame(rafLoop);
      };
      requestAnimationFrame(rafLoop);
    }
  }

  function scrollToTarget(selector) {
    const target = document.querySelector(selector);
    if (!target) return;
    const headerH = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--header-h"), 10) || 58;
    const offset = selector === "#portada" ? 0 : -(headerH - 1);

    if (lenis) {
      lenis.scrollTo(target, { offset, duration: 1.0 });
    } else {
      const top = target.getBoundingClientRect().top + window.scrollY + offset;
      window.scrollTo({ top: Math.max(0, top), behavior: REDUCED_MOTION ? "auto" : "smooth" });
    }
  }

  /* ------------------------------------------------------------------------
     Header Sync, Progress Bar & Active Section
     ------------------------------------------------------------------------ */
  const siteHeader = document.getElementById("siteHeader");
  const topProgressFill = document.getElementById("topProgressFill");
  const seriesLinks = Array.from(document.querySelectorAll(".series-nav__link"));
  const catalogSections = Array.from(document.querySelectorAll(".catalog-section[data-series]"));

  function setActiveSeries(section) {
    if (!section) return;
    const series = section.dataset.series;
    const theme = section.dataset.headerTheme || "light";
    if (siteHeader) siteHeader.dataset.theme = theme;

    seriesLinks.forEach((link) => {
      link.classList.toggle("is-active", link.dataset.seriesLink === series);
    });
  }

  function updateScrollProgress() {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    if (topProgressFill) {
      topProgressFill.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }
  }
  window.addEventListener("scroll", updateScrollProgress, { passive: true });
  updateScrollProgress();

  /* ------------------------------------------------------------------------
     Series Two-Column Showcases (Model Tabs + Storage + Real Image Swatches)
     ------------------------------------------------------------------------ */
  const showcaseControllers = new Map();

  function buildWhatsAppHref(modelName, cap, colorKey, price) {
    const text = `Hola Velz Celulares, me interesa el ${modelName} (${cap}) en color ${colorKey} (${price})`;
    return `${WHATSAPP_BASE}?text=${encodeURIComponent(text)}`;
  }

  document.querySelectorAll("[data-showcase]").forEach((sectionEl) => {
    const seriesKey = sectionEl.dataset.showcase;
    const tabBtns = Array.from(sectionEl.querySelectorAll("[data-model-id]"));
    const stageImg = sectionEl.querySelector("[data-stage-img]");
    const eyebrowEl = sectionEl.querySelector("[data-spec-eyebrow]");
    const titleEl = sectionEl.querySelector("[data-spec-title]");
    const priceEl = sectionEl.querySelector("[data-spec-price]");
    const storageBox = sectionEl.querySelector("[data-storage-pills]");
    const colorCaptionEl = sectionEl.querySelector("[data-color-caption]");
    const swatchRowEl = sectionEl.querySelector("[data-swatch-row]");
    const specListEl = sectionEl.querySelector("[data-spec-list]");
    const waCtaEl = sectionEl.querySelector("[data-wa-cta]");

    const initialTab = tabBtns.find((b) => b.classList.contains("is-active")) || tabBtns[0];
    const initialModelId = initialTab ? initialTab.dataset.modelId : "";
    const initialModel = MODELS[initialModelId];
    if (!initialModel) return;

    const state = {
      modelId: initialModelId,
      capIndex: 0,
      colorKey: initialModel.defaultColor || initialModel.colors[0].key,
      swapToken: 0
    };

    function swapImage(newSrc, newAlt, animateSwap) {
      if (!stageImg) return;
      preloadImage(newSrc);
      const token = ++state.swapToken;

      const commitSrc = () => {
        if (token !== state.swapToken) return;
        stageImg.alt = newAlt;
        stageImg.src = newSrc;
        const done = () => {
          if (token !== state.swapToken) return;
          requestAnimationFrame(() => stageImg.classList.remove("is-swapping"));
        };
        if (typeof stageImg.decode === "function") {
          stageImg.decode().then(done).catch(done);
        } else {
          done();
        }
      };

      if (!animateSwap || REDUCED_MOTION) {
        commitSrc();
        return;
      }

      stageImg.classList.add("is-swapping");
      window.setTimeout(commitSrc, 95);
    }

    function updateCommerceUI(animatePrice) {
      const m = MODELS[state.modelId];
      const capObj = m.capacities[state.capIndex] || m.capacities[0];
      const colorObj = m.colors.find((c) => c.key === state.colorKey) || m.colors[0];

      if (priceEl) {
        priceEl.textContent = capObj.price;
        if (animatePrice && hasGSAP && !REDUCED_MOTION) {
          gsap.fromTo(priceEl, { opacity: 0.35, y: 6 }, { opacity: 1, y: 0, duration: 0.28, ease: "power2.out" });
        }
      }

      if (colorCaptionEl) {
        colorCaptionEl.innerHTML = `ACABADO: <strong>${colorObj.label.toUpperCase()}</strong>`;
      }

      if (specListEl) {
        const specsRendered = m.specs.map((item) => {
          if (item.includes("ALMACENAMIENTO") && m.capacities.length > 1) {
            return `${capObj.cap} ALMACENAMIENTO`;
          }
          return item;
        });
        specListEl.innerHTML = specsRendered.map((s) => `<li>${s}</li>`).join("");
      }

      if (waCtaEl) {
        waCtaEl.href = buildWhatsAppHref(m.name, capObj.cap, colorObj.key, capObj.price);
      }
    }

    function renderModel(modelId, animateTransition) {
      const m = MODELS[modelId];
      if (!m) return;

      state.modelId = modelId;
      state.capIndex = 0;
      state.colorKey = m.defaultColor || m.colors[0].key;

      // Update model tabs
      tabBtns.forEach((btn) => {
        const active = btn.dataset.modelId === modelId;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      });

      if (eyebrowEl) eyebrowEl.textContent = m.slideNote;
      if (titleEl) {
        titleEl.textContent = m.name;
        if (animateTransition && hasGSAP && !REDUCED_MOTION) {
          gsap.fromTo(titleEl, { opacity: 0.25, y: 8 }, { opacity: 1, y: 0, duration: 0.32, ease: "power2.out" });
        }
      }

      // Render storage pills
      if (storageBox) {
        storageBox.innerHTML = "";
        m.capacities.forEach((capItem, idx) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = `storage-pill${idx === 0 ? " is-active" : ""}`;
          btn.dataset.cap = capItem.cap;
          btn.textContent = capItem.cap;
          btn.addEventListener("click", () => {
            state.capIndex = idx;
            storageBox.querySelectorAll(".storage-pill").forEach((b, bi) => b.classList.toggle("is-active", bi === idx));
            updateCommerceUI(true);
          });
          storageBox.appendChild(btn);
        });
      }

      // Render real-finish Apple-style swatches
      if (swatchRowEl) {
        swatchRowEl.innerHTML = "";
        m.colors.forEach((c) => {
          preloadImage(c.file);
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = `finish-swatch${c.key === state.colorKey ? " is-selected" : ""}`;
          btn.dataset.color = c.key;
          btn.setAttribute("aria-label", `${m.name} color ${c.label}`);
          btn.setAttribute("aria-pressed", String(c.key === state.colorKey));
          btn.innerHTML = `<span class="finish-swatch__core" style="--swatch:${c.swatch}"></span>`;

          btn.addEventListener("click", () => {
            if (state.colorKey === c.key) return;
            state.colorKey = c.key;
            swatchRowEl.querySelectorAll(".finish-swatch").forEach((el) => {
              const sel = el.dataset.color === c.key;
              el.classList.toggle("is-selected", sel);
              el.setAttribute("aria-pressed", String(sel));
            });
            updateCommerceUI(false);
            swapImage(c.file, `${m.name} en acabado ${c.label}`, true);
          });

          swatchRowEl.appendChild(btn);
        });
      }

      const activeColor = m.colors.find((c) => c.key === state.colorKey) || m.colors[0];
      updateCommerceUI(animateTransition);
      swapImage(activeColor.file, `${m.name} en acabado ${activeColor.label}`, animateTransition);
    }

    tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.modelId === state.modelId) return;
        renderModel(btn.dataset.modelId, true);
      });
    });

    // Hydrate initial model without fade-out flash
    renderModel(state.modelId, false);
    showcaseControllers.set(seriesKey, {
      selectModel: (modelId) => {
        if (modelId && MODELS[modelId] && modelId !== state.modelId) {
          renderModel(modelId, true);
        }
      },
      preload: () => preloadSeries(seriesKey)
    });
  });

  // Preload all phone images cleanly once page settles so any interaction is instantaneous
  window.addEventListener("load", () => {
    preloadSeries("13");
    preloadSeries("14");
    const runIdle = window.requestIdleCallback || ((cb) => window.setTimeout(cb, 250));
    runIdle(() => {
      preloadSeries("15");
      preloadSeries("16");
      preloadSeries("17");
    });
  });

  /* ------------------------------------------------------------------------
     Drawer Index & Navigation Links
     ------------------------------------------------------------------------ */
  const drawer = document.getElementById("slideDrawer");
  const drawerBackdrop = document.getElementById("drawerBackdrop");
  const drawerOpenBtn = document.getElementById("drawerOpenBtn");
  const drawerCloseBtn = document.getElementById("drawerCloseBtn");

  function openDrawer() {
    if (!drawer || !drawerBackdrop) return;
    drawer.hidden = false;
    drawerBackdrop.hidden = false;
    if (drawerOpenBtn) drawerOpenBtn.setAttribute("aria-expanded", "true");
    if (hasGSAP && !REDUCED_MOTION) {
      gsap.fromTo(drawerBackdrop, { opacity: 0 }, { opacity: 1, duration: 0.22 });
      gsap.fromTo(drawer, { xPercent: 100 }, { xPercent: 0, duration: 0.34, ease: "power3.out" });
    }
  }

  function closeDrawer() {
    if (!drawer || !drawerBackdrop || drawer.hidden) return;
    if (drawerOpenBtn) drawerOpenBtn.setAttribute("aria-expanded", "false");
    if (hasGSAP && !REDUCED_MOTION) {
      gsap.to(drawerBackdrop, { opacity: 0, duration: 0.2 });
      gsap.to(drawer, {
        xPercent: 100,
        duration: 0.26,
        ease: "power2.in",
        onComplete: () => {
          drawer.hidden = true;
          drawerBackdrop.hidden = true;
        }
      });
    } else {
      drawer.hidden = true;
      drawerBackdrop.hidden = true;
    }
  }

  if (drawerOpenBtn) drawerOpenBtn.addEventListener("click", openDrawer);
  if (drawerCloseBtn) drawerCloseBtn.addEventListener("click", closeDrawer);
  if (drawerBackdrop) drawerBackdrop.addEventListener("click", closeDrawer);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeDrawer();
  });

  document.querySelectorAll("[data-scroll-to], [data-jump-series]").forEach((link) => {
    link.addEventListener("click", (e) => {
      const series = link.dataset.jumpSeries;
      const modelId = link.dataset.jumpModel;
      const targetSel = link.dataset.scrollTo || (series ? `#serie-${series}` : link.getAttribute("href"));

      if (series && modelId && showcaseControllers.has(series)) {
        showcaseControllers.get(series).selectModel(modelId);
      }

      if (targetSel && targetSel.startsWith("#")) {
        e.preventDefault();
        closeDrawer();
        scrollToTarget(targetSel);
      }
    });
  });

  /* ------------------------------------------------------------------------
     Interactive Hero Mouse Parallax & GSAP Scroll Animations
     ------------------------------------------------------------------------ */
  const heroStage = document.getElementById("heroStage");
  if (heroStage && hasGSAP && !REDUCED_MOTION && window.matchMedia("(pointer: fine)").matches) {
    const heroPhones = Array.from(heroStage.querySelectorAll(".hero-phone"));
    heroStage.addEventListener("mousemove", (e) => {
      const rect = heroStage.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      heroPhones.forEach((phone) => {
        const img = phone.querySelector("img");
        if (!img) return;
        const depth = parseFloat(phone.dataset.depth || "1");
        gsap.to(img, {
          xPercent: nx * 5 * depth,
          yPercent: ny * 4 * depth,
          duration: 0.55,
          ease: "power2.out",
          overwrite: "auto"
        });
      });
    });

    heroStage.addEventListener("mouseleave", () => {
      heroPhones.forEach((phone) => {
        const img = phone.querySelector("img");
        if (!img) return;
        gsap.to(img, {
          xPercent: 0,
          yPercent: 0,
          duration: 0.7,
          ease: "power3.out",
          overwrite: "auto"
        });
      });
    });
  }

  function revealVisibleFallback() {
    const vh = window.innerHeight || 900;
    document.querySelectorAll("[data-hero-stagger], [data-stagger-item], [data-clip-reveal], .reveal-line__inner, .stage-pedestal, .showcase-spec-col > *").forEach((el) => {
      if (el.getBoundingClientRect().top < vh * 1.15) {
        el.style.opacity = "1";
        el.style.transform = "none";
        el.style.clipPath = "none";
      }
    });
  }

  if (hasGSAP && !REDUCED_MOTION) {
    // Immediate, crisp Hero entrance (never hides phones/text at opacity:0 on frame 0)
    const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
    heroTl
      .from("#portada .reveal-line__inner", { y: 18, duration: 0.45, stagger: 0.06, clearProps: "transform" })
      .from("#portada [data-hero-stagger]", { y: 12, duration: 0.4, stagger: 0.05, clearProps: "transform" }, "-=0.3")
      .from(".hero-phone img", { y: 18, scale: 0.97, duration: 0.5, stagger: 0.06, clearProps: "transform,scale" }, "-=0.35");

    // Headline reveals per section
    document.querySelectorAll(".catalog-section:not(#portada) [data-stagger-lines]").forEach((heading) => {
      const lines = heading.querySelectorAll(".reveal-line__inner");
      if (!lines.length) return;
      gsap.fromTo(
        lines,
        { yPercent: 105, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.78,
          stagger: 0.09,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: heading, start: "top 90%", once: true }
        }
      );
    });

    // Series showcase entrance (phone pedestal + spec column)
    document.querySelectorAll(".series-showcase").forEach((sec) => {
      const stageCol = sec.querySelector(".stage-pedestal");
      const specCol = sec.querySelector(".showcase-spec-col");
      const sKey = sec.dataset.series;

      if (stageCol) {
        gsap.fromTo(
          stageCol,
          { y: 26, opacity: 0, scale: 0.97 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.78,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: sec,
              start: "top 86%",
              once: true,
              onEnter: () => preloadSeries(sKey)
            }
          }
        );
      }

      if (specCol) {
        const items = specCol.children;
        gsap.fromTo(
          items,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.065,
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: sec, start: "top 82%", once: true }
          }
        );
      }
    });

    // General stagger & clip items
    document.querySelectorAll("[data-stagger-item]").forEach((el) => {
      gsap.fromTo(
        el,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.62,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: el, start: "top 92%", once: true }
        }
      );
    });

    document.querySelectorAll("[data-clip-reveal]").forEach((el) => {
      gsap.fromTo(
        el,
        { clipPath: "inset(0% 0% 18% 0%)", opacity: 0, y: 16 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          opacity: 1,
          y: 0,
          duration: 0.72,
          ease: "power3.out",
          clearProps: "transform,opacity,clipPath",
          scrollTrigger: { trigger: el, start: "top 92%", once: true }
        }
      );
    });

    catalogSections.forEach((sec) => {
      ScrollTrigger.create({
        trigger: sec,
        start: "top 46%",
        end: "bottom 46%",
        onEnter: () => setActiveSeries(sec),
        onEnterBack: () => setActiveSeries(sec)
      });
    });

    window.addEventListener("load", () => {
      ScrollTrigger.refresh();
      revealVisibleFallback();
    });
  } else if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSeries(entry.target);
            if (entry.target.dataset.series) preloadSeries(entry.target.dataset.series);
          }
        });
      },
      { rootMargin: "-40% 0px -40% 0px" }
    );
    catalogSections.forEach((sec) => obs.observe(sec));
  }

  /* ------------------------------------------------------------------------
     Mobile Benefits Accordion & Direct Quote Form (#quickQuoteForm)
     ------------------------------------------------------------------------ */
  document.querySelectorAll(".benefit-col").forEach((col) => {
    const trigger = col.querySelector(".benefit-col__trigger");
    const icon = col.querySelector(".benefit-col__icon");
    if (!trigger) return;

    trigger.addEventListener("click", () => {
      if (window.innerWidth >= 768) return;
      const open = col.classList.toggle("is-open");
      trigger.setAttribute("aria-expanded", String(open));
      if (icon) icon.textContent = open ? "−" : "+";
    });
  });

  const qqModel = document.getElementById("qqModel");
  const qqCap = document.getElementById("qqCapacity");
  const qqColor = document.getElementById("qqColor");
  const qqPrice = document.getElementById("qqPrice");
  const qqSubmit = document.getElementById("qqSubmit");

  if (qqModel && qqCap && qqColor && qqPrice && qqSubmit) {
    Object.values(MODELS).forEach((m) => {
      const opt = document.createElement("option");
      opt.value = m.id;
      opt.textContent = m.name;
      qqModel.appendChild(opt);
    });

    const syncQuoteOptions = () => {
      const m = MODELS[qqModel.value] || Object.values(MODELS)[0];
      qqCap.innerHTML = "";
      m.capacities.forEach((c) => {
        const opt = document.createElement("option");
        opt.value = c.cap;
        opt.dataset.price = c.price;
        opt.textContent = `${c.cap} (${c.price})`;
        qqCap.appendChild(opt);
      });

      qqColor.innerHTML = "";
      m.colors.forEach((c) => {
        const opt = document.createElement("option");
        opt.value = c.key;
        opt.textContent = c.label;
        qqColor.appendChild(opt);
      });

      syncQuoteResult();
    };

    const syncQuoteResult = () => {
      const m = MODELS[qqModel.value] || Object.values(MODELS)[0];
      const capOpt = qqCap.selectedOptions[0];
      const priceText = capOpt ? capOpt.dataset.price : m.capacities[0].price;
      const capText = qqCap.value || m.capacities[0].cap;
      const colorText = qqColor.value || m.colors[0].key;

      qqPrice.textContent = priceText;
      qqSubmit.href = buildWhatsAppHref(m.name, capText, colorText, priceText);
    };

    qqModel.addEventListener("change", syncQuoteOptions);
    qqCap.addEventListener("change", syncQuoteResult);
    qqColor.addEventListener("change", syncQuoteResult);
    syncQuoteOptions();
  }
})();
