/* ==========================================================================
   VELZ CELULARES — Catálogo 2026
   GSAP + ScrollTrigger + Lenis Smooth Experience & Interactive Components
   ========================================================================== */

(() => {
  "use strict";

  const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Exact catalog inventory extracted from the 16 Canva slides
  const CATALOG_DATA = [
    {
      id: "iphone-13",
      name: "IPHONE 13",
      colors: ["BLANCO", "NEGRO", "ROJO", "AZUL", "ROSADO"],
      capacities: [{ cap: "128 GB", price: "$1500 SOLES" }]
    },
    {
      id: "iphone-13-pro",
      name: "IPHONE 13 PRO",
      colors: ["NEGRO", "BLANCO", "DORADO", "AZUL", "GRAFITO"],
      capacities: [
        { cap: "128 GB", price: "$1890 SOLES" },
        { cap: "256 GB", price: "$1990 SOLES" }
      ]
    },
    {
      id: "iphone-13-pro-max",
      name: "IPHONE 13 PRO MAX",
      colors: ["NEGRO", "PLATA", "DORADO", "AZUL", "GRAFITO"],
      capacities: [
        { cap: "128 GB", price: "$2190 SOLES" },
        { cap: "256 GB", price: "$2290 SOLES" }
      ]
    },
    {
      id: "iphone-14",
      name: "IPHONE 14",
      colors: ["BLANCO", "NEGRO", "ROJO", "AZUL"],
      capacities: [{ cap: "128 GB", price: "$1699 SOLES" }]
    },
    {
      id: "iphone-14-pro",
      name: "IPHONE 14 PRO",
      colors: ["MORADO", "NEGRO", "PLATA", "ORO"],
      capacities: [
        { cap: "128 GB", price: "$2190 SOLES" },
        { cap: "256 GB", price: "$2290 SOLES" }
      ]
    },
    {
      id: "iphone-14-pro-max",
      name: "IPHONE 14 PRO MAX",
      colors: ["MORADO", "NEGRO", "PLATA", "DORADO"],
      capacities: [
        { cap: "128 GB", price: "$2550 SOLES" },
        { cap: "256 GB", price: "$2650 SOLES" }
      ]
    },
    {
      id: "iphone-15",
      name: "IPHONE 15",
      colors: ["ROSADO", "BLANCO", "NEGRO", "CELESTE"],
      capacities: [{ cap: "128 GB", price: "$2150 SOLES" }]
    },
    {
      id: "iphone-15-pro",
      name: "IPHONE 15 PRO",
      colors: ["TIT. NATURAL", "TIT. AZUL", "TIT. BLANCO", "TIT. NEGRO"],
      capacities: [
        { cap: "128 GB", price: "$2650 SOLES" },
        { cap: "256 GB", price: "$2750 SOLES" }
      ]
    },
    {
      id: "iphone-15-pro-max",
      name: "IPHONE 15 PRO MAX",
      colors: ["NEGRO", "BLANCO", "AZUL", "NATURAL"],
      capacities: [{ cap: "256 GB", price: "$3100 SOLES" }]
    },
    {
      id: "iphone-16",
      name: "IPHONE 16",
      colors: ["MORADO", "ROSADO", "BLANCO", "VERDE", "NEGRO"],
      capacities: [
        { cap: "128 GB", price: "$2650 SOLES" },
        { cap: "256 GB", price: "$2750 SOLES" }
      ]
    },
    {
      id: "iphone-16-pro",
      name: "IPHONE 16 PRO",
      colors: ["TIT. DESIERTO", "TIT. NATURAL", "TIT. BLANCO", "TIT. NEGRO"],
      capacities: [
        { cap: "128 GB", price: "$3150 SOLES" },
        { cap: "256 GB", price: "$3350 SOLES" }
      ]
    },
    {
      id: "iphone-16-pro-max",
      name: "IPHONE 16 PRO MAX",
      colors: ["TIT. DESIERTO", "TIT. NATURAL", "TIT. BLANCO", "TIT. NEGRO"],
      capacities: [{ cap: "256 GB", price: "$3650 SOLES" }]
    },
    {
      id: "iphone-17",
      name: "IPHONE 17",
      colors: ["BLANCO", "NEGRO", "ROSADO", "VERDE", "AZUL"],
      capacities: [{ cap: "256 GB", price: "$3450 SOLES" }]
    },
    {
      id: "iphone-17-pro",
      name: "IPHONE 17 PRO",
      colors: ["ANARANJADO", "NEGRO", "PLATA"],
      capacities: [{ cap: "256 GB", price: "$4650 SOLES" }]
    },
    {
      id: "iphone-17-pro-max",
      name: "IPHONE 17 PRO MAX",
      colors: ["ANARANJADO", "NEGRO", "PLATA"],
      capacities: [{ cap: "256 GB", price: "$4790 SOLES" }]
    }
  ];

  const SERIE17_MODELS = {
    "17": {
      badge: "LÁMINA 13 / 16 · 48MP On all three cameras",
      name: "IPHONE 17",
      price: "$3450 SOLES",
      specs: ["120 Hz", 'LTPO OLED 6,3"', "8 GB RAM", "256 GB ALMACENAMIENTO"],
      colors: "Colores: BLANCO · NEGRO · ROSADO · VERDE · AZUL",
      img: "assets/iphone-17.svg",
      alt: "iPhone 17 Lavanda",
      target: "#slide-13"
    },
    "17pro": {
      badge: "LÁMINA 14 / 16 · 48MP On all three cameras",
      name: "IPHONE 17 PRO",
      price: "$4650 SOLES",
      specs: ['OLED XDR 6,3"', "48. 48. 48 mp", "8 GB RAM", "256 GB ALMACENAMIENTO"],
      colors: "Colores: ANARANJADO · NEGRO · PLATA",
      img: "assets/iphone-17-pro.svg",
      alt: "iPhone 17 Pro Plata, Anaranjado y Negro",
      target: "#slide-14"
    },
    "17pm": {
      badge: "LÁMINA 15 / 16 · 48MP On all three cameras",
      name: "IPHONE 17 PRO MAX",
      price: "$4790 SOLES",
      specs: ['OLED XDR 6,3"', "48. 48. 48 mp", "8 GB RAM", "256 GB ALMACENAMIENTO"],
      colors: "Colores: ANARANJADO · NEGRO · PLATA",
      img: "assets/iphone-17-pro.svg",
      alt: "iPhone 17 Pro Max Plata, Anaranjado y Negro",
      target: "#slide-15"
    }
  };

  /* ------------------------------------------------------------------------
     1. Lenis Smooth Scroll + GSAP ScrollTrigger Setup
     ------------------------------------------------------------------------ */
  let lenis = null;
  const hasGSAP = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";

  if (hasGSAP) {
    gsap.registerPlugin(ScrollTrigger);
  }

  if (!REDUCED_MOTION && typeof window.Lenis !== "undefined") {
    lenis = new Lenis({
      duration: 1.08,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4
    });

    if (hasGSAP) {
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0);
    } else {
      const rafLoop = (time) => {
        lenis.raf(time);
        requestAnimationFrame(rafLoop);
      };
      requestAnimationFrame(rafLoop);
    }
  }

  function scrollToTarget(selector) {
    const target = document.querySelector(selector);
    if (!target) return;
    const headerH = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--header-h"), 10) || 64;
    const offset = selector === "#slide-01" ? 0 : -(headerH + 2);

    if (lenis) {
      lenis.scrollTo(target, { offset, duration: 1.05 });
    } else {
      const top = target.getBoundingClientRect().top + window.scrollY + offset;
      window.scrollTo({ top: Math.max(0, top), behavior: REDUCED_MOTION ? "auto" : "smooth" });
    }
  }

  /* ------------------------------------------------------------------------
     2. Active Slide State, Progress Bars & Theme Sync
     ------------------------------------------------------------------------ */
  const siteHeader = document.getElementById("siteHeader");
  const headerBearImg = document.getElementById("headerBearImg");
  const slideCounter = document.getElementById("headerSlideCounter");
  const topProgressFill = document.getElementById("topProgressFill");
  const railProgress = document.getElementById("railProgress");
  const slideRail = document.getElementById("slideRail");
  const railDots = Array.from(document.querySelectorAll(".rail-dot"));
  const seriesLinks = Array.from(document.querySelectorAll(".series-nav__link"));
  const drawerLinks = Array.from(document.querySelectorAll(".drawer-link"));
  const slideSections = Array.from(document.querySelectorAll(".slide-section[data-slide]"));

  const s14TitleEl = document.getElementById("s14ActiveTitle");
  const s14PriceEl = document.getElementById("s14ActivePrice");
  const s14Tabs = Array.from(document.querySelectorAll("[data-s14-tab]"));

  function setActiveSlide(section) {
    if (!section) return;
    const slideNum = section.dataset.slide;
    const series = section.dataset.series;
    const theme = section.dataset.headerTheme || "light";

    if (slideCounter) slideCounter.textContent = `${slideNum} / 16`;
    if (siteHeader) siteHeader.dataset.theme = theme;
    if (headerBearImg) {
      headerBearImg.src = theme === "dark" ? "assets/velz-bear-light.svg" : "assets/velz-bear.svg";
    }
    document.body.dataset.theme = theme;
    if (slideRail) slideRail.classList.toggle("is-dark", theme === "dark");

    railDots.forEach((dot) => {
      dot.classList.toggle("is-active", dot.dataset.target === `#slide-${slideNum}`);
    });

    seriesLinks.forEach((link) => {
      link.classList.toggle("is-active", link.dataset.series === series);
    });

    drawerLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === `#slide-${slideNum}`);
    });

    if (section.dataset.s14Title && s14TitleEl && s14PriceEl) {
      s14TitleEl.textContent = section.dataset.s14Title;
      s14PriceEl.textContent = section.dataset.s14Price || "";
      s14Tabs.forEach((tab) => {
        tab.classList.toggle("is-active", tab.dataset.s14Tab === slideNum);
      });
    }
  }

  function updateScrollProgress() {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
    if (topProgressFill) {
      topProgressFill.style.transform = `scaleX(${pct})`;
    }
    if (railProgress) {
      railProgress.style.transform = `scaleY(${pct})`;
    }
    if (window.scrollY < 40 && slideSections.length) {
      setActiveSlide(slideSections[0]);
    }
  }

  window.addEventListener("scroll", updateScrollProgress, { passive: true });
  updateScrollProgress();

  /* ------------------------------------------------------------------------
     3. GSAP Scroll Animations (GPU-only: transform, opacity, clip-path)
     ------------------------------------------------------------------------ */
  function revealPassedElements() {
    const vh = window.innerHeight || 800;
    document.querySelectorAll("[data-stagger-item], [data-clip-reveal], [data-stagger-lines] .reveal-line__inner").forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.96) {
        el.style.opacity = "1";
        el.style.transform = "none";
        el.style.clipPath = "none";
      }
    });
  }

  if (hasGSAP && !REDUCED_MOTION) {
    // Hero entrance timeline
    const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
    heroTl
      .from(".hero-cover .crest-emblem", { y: 22, opacity: 0, duration: 0.65, clearProps: "transform,opacity" })
      .from(".hero-cover .reveal-line__inner", { yPercent: 108, opacity: 0, duration: 0.72, stagger: 0.1, clearProps: "transform,opacity" }, "-=0.35")
      .from(".hero-cover__phones", { y: 34, opacity: 0, duration: 0.85, clearProps: "transform,opacity" }, "-=0.45");

    // Staggered line reveals on headings
    document.querySelectorAll("[data-stagger-lines]").forEach((heading) => {
      const inners = heading.querySelectorAll(".reveal-line__inner");
      if (!inners.length) return;
      gsap.fromTo(
        inners,
        { yPercent: 105, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: heading,
            start: "top 90%",
            once: true,
            fastScrollEnd: true
          }
        }
      );
    });

    // Clean GPU clip-path wipe reveals
    document.querySelectorAll("[data-clip-reveal]").forEach((el) => {
      gsap.fromTo(
        el,
        { clipPath: "inset(0% 0% 18% 0%)", opacity: 0, y: 18 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          opacity: 1,
          y: 0,
          duration: 0.72,
          ease: "power3.out",
          clearProps: "transform,opacity,clipPath",
          scrollTrigger: {
            trigger: el,
            start: "top 92%",
            once: true,
            fastScrollEnd: true
          }
        }
      );
    });

    // Staggered item groups per section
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
          scrollTrigger: {
            trigger: el,
            start: "top 92%",
            once: true,
            fastScrollEnd: true
          }
        }
      );
    });

    // Subtle scroll-linked parallax on phone visuals
    document.querySelectorAll("[data-parallax]").forEach((visual) => {
      const shift = visual.dataset.parallax === "hero-phones" ? -26 : -22;
      gsap.fromTo(
        visual,
        { y: 18 },
        {
          y: shift,
          ease: "none",
          scrollTrigger: {
            trigger: visual.closest("section") || visual,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.55
          }
        }
      );
    });

    // Active slide tracking via ScrollTrigger
    slideSections.forEach((section) => {
      ScrollTrigger.create({
        trigger: section,
        start: "top 48%",
        end: "bottom 48%",
        onEnter: () => setActiveSlide(section),
        onEnterBack: () => setActiveSlide(section)
      });
    });

    window.addEventListener("load", () => {
      ScrollTrigger.refresh();
      revealPassedElements();
    });
  } else {
    // Fallback / reduced-motion observer for slide indicator
    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveSlide(entry.target);
          });
        },
        { rootMargin: "-42% 0px -42% 0px" }
      );
      slideSections.forEach((s) => obs.observe(s));
    }
  }

  // Failsafe scroll check so fast jumps never leave passed items faded
  let scrollCheckTimer = null;
  window.addEventListener(
    "scroll",
    () => {
      if (scrollCheckTimer) clearTimeout(scrollCheckTimer);
      scrollCheckTimer = setTimeout(revealPassedElements, 180);
    },
    { passive: true }
  );

  /* ------------------------------------------------------------------------
     4. Smooth Jump Links & Slide Drawer
     ------------------------------------------------------------------------ */
  const drawer = document.getElementById("slideIndexDrawer");
  const drawerBackdrop = document.getElementById("drawerBackdrop");
  const indexToggle = document.getElementById("indexToggle");
  const indexClose = document.getElementById("indexClose");

  function openDrawer() {
    if (!drawer || !drawerBackdrop) return;
    drawerBackdrop.hidden = false;
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    if (indexToggle) indexToggle.setAttribute("aria-expanded", "true");
    if (lenis) lenis.stop();
  }

  function closeDrawer() {
    if (!drawer || !drawerBackdrop) return;
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    drawerBackdrop.hidden = true;
    if (indexToggle) indexToggle.setAttribute("aria-expanded", "false");
    if (lenis) lenis.start();
  }

  if (indexToggle) indexToggle.addEventListener("click", openDrawer);
  if (indexClose) indexClose.addEventListener("click", closeDrawer);
  if (drawerBackdrop) drawerBackdrop.addEventListener("click", closeDrawer);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer && drawer.classList.contains("is-open")) {
      closeDrawer();
    }
  });

  document.querySelectorAll("[data-scroll-to], .rail-dot").forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      const targetSel = trigger.dataset.scrollTo || trigger.dataset.target || trigger.getAttribute("href");
      if (targetSel && targetSel.startsWith("#")) {
        e.preventDefault();
        closeDrawer();
        scrollToTarget(targetSel);
      }
    });
  });

  /* ------------------------------------------------------------------------
     5. Interactive Color Swatches (Real Body Recoloring & Lineup Spotlight)
     ------------------------------------------------------------------------ */
  const COLOR_FINISH_MAP = {
    BLANCO: { hex: "#F7F7F5", sheen: 0.08 },
    PLATA: { hex: "#EFEFF2", sheen: 0.08 },
    NEGRO: { hex: "#23252A", sheen: 0.06 },
    GRAFITO: { hex: "#5B5D63", sheen: 0.05 },
    ROJO: { hex: "#C81E2E", sheen: 0.02 },
    AZUL: { hex: "#296B91", sheen: 0.02 },
    CELESTE: { hex: "#CBE0EE", sheen: 0.04 },
    ROSADO: { hex: "#F3D1DA", sheen: 0.02 },
    DORADO: { hex: "#DFC697", sheen: 0.03 },
    ORO: { hex: "#E2CE9F", sheen: 0.03 },
    MORADO: { hex: "#625670", sheen: 0.04 },
    VERDE: { hex: "#8FCECA", sheen: 0.02 },
    NATURAL: { hex: "#C2BCB2", sheen: 0.03 },
    "TIT. NATURAL": { hex: "#C2BCB2", sheen: 0.03 },
    "TIT. AZUL": { hex: "#3E526A", sheen: 0.04 },
    "TIT. BLANCO": { hex: "#F4F4F0", sheen: 0.08 },
    "TIT. NEGRO": { hex: "#2D2E32", sheen: 0.06 },
    "TIT. DESIERTO": { hex: "#D0B199", sheen: 0.03 },
    ANARANJADO: { hex: "#E97A35", sheen: 0.02 }
  };

  const MODEL_COLOR_OVERRIDES = {
    "iphone-13-pro": { AZUL: { hex: "#769AB9", sheen: 0.02 } },
    "iphone-13-pro-max": { AZUL: { hex: "#769AB9", sheen: 0.02 } },
    "iphone-16": {
      MORADO: { hex: "#6E7FEB", sheen: 0.02 },
      ROSADO: { hex: "#F2A7D4", sheen: 0.02 },
      BLANCO: { hex: "#F6F6F8", sheen: 0.08 },
      NEGRO: { hex: "#24262B", sheen: 0.06 }
    },
    "iphone-16-pro": { "TIT. NEGRO": { hex: "#2B2C30", sheen: 0.06 } },
    "iphone-16-pro-max": { "TIT. NEGRO": { hex: "#2B2C30", sheen: 0.06 } },
    "iphone-17": {
      ROSADO: { hex: "#E8CFE6", sheen: 0.04 },
      VERDE: { hex: "#9AD0BA", sheen: 0.02 },
      AZUL: { hex: "#87B0E0", sheen: 0.02 }
    }
  };

  const LINEUP_SPOTS = {
    "iphone-14": {
      NEGRO: [0, 13.4],
      BLANCO: [13.4, 26.3],
      ROJO: [26.3, 39.4],
      AZUL: [39.4, 52.3]
    },
    "iphone-14-pro-max": {
      NEGRO: [0, 18.8],
      PLATA: [18.8, 39.7],
      DORADO: [39.7, 58.7],
      MORADO: [58.7, 100]
    },
    "iphone-15": {
      NEGRO: [0, 15.4],
      CELESTE: [15.4, 32.7],
      BLANCO: [15.4, 32.7, true],
      ROSADO: [62.9, 100]
    },
    "iphone-15-pro-max": {
      NEGRO: [0, 19.0],
      BLANCO: [19.0, 37.7],
      AZUL: [37.7, 56.6],
      NATURAL: [56.6, 100]
    },
    "iphone-17-pro": {
      PLATA: [0, 30.5],
      ANARANJADO: [30.5, 60.3],
      NEGRO: [60.3, 100]
    },
    "iphone-17-pro-max": {
      PLATA: [0, 30.5],
      ANARANJADO: [30.5, 60.3],
      NEGRO: [60.3, 100]
    }
  };

  function resolvePhoneFinish(rigKey, colorName) {
    const modelMap = MODEL_COLOR_OVERRIDES[rigKey];
    if (modelMap && modelMap[colorName]) return modelMap[colorName];
    return COLOR_FINISH_MAP[colorName] || { hex: "#ECECEE", sheen: 0.04 };
  }

  function syncWhatsAppLink(scope, list, color) {
    const waLink = scope ? scope.querySelector("[data-wa-link]") : null;
    if (!waLink) return;
    const model = waLink.dataset.baseModel || list.dataset.model || "iPhone";
    const price = waLink.dataset.basePrice || "";
    const msg = `Hola Velz Celulares, me interesa el ${model} en color ${color} (${price})`;
    waLink.href = `https://wa.me/51930278973?text=${encodeURIComponent(msg)}`;
  }

  document.querySelectorAll("[data-interactive-colors]").forEach((list) => {
    const scope = list.closest(".dual-half") || list.closest(".slide-section");
    const phoneRig = scope ? scope.querySelector("[data-phone-rig]") : null;
    const lineupRig = scope ? scope.querySelector("[data-lineup-rig]") : null;
    const resetBtn = lineupRig ? lineupRig.querySelector("[data-lineup-reset]") : null;
    const chips = Array.from(list.querySelectorAll(".color-chip"));

    const applyColor = (colorName, isUserAction) => {
      if (phoneRig) {
        const rigKey = phoneRig.dataset.phoneRig || "";
        const finish = resolvePhoneFinish(rigKey, colorName);
        phoneRig.style.setProperty("--finish", finish.hex);
        phoneRig.style.setProperty("--sheen", String(finish.sheen));
        if (isUserAction && hasGSAP && !REDUCED_MOTION) {
          gsap.fromTo(phoneRig, { scale: 0.985 }, { scale: 1, duration: 0.32, ease: "power2.out" });
        }
      }

      if (lineupRig && isUserAction) {
        const lineupKey = lineupRig.dataset.lineupRig || "";
        const spot = LINEUP_SPOTS[lineupKey] && LINEUP_SPOTS[lineupKey][colorName];
        if (spot) {
          lineupRig.style.setProperty("--spot-x0", `${spot[0]}%`);
          lineupRig.style.setProperty("--spot-x1", `${spot[1]}%`);
          lineupRig.classList.add("is-spotlit");
          lineupRig.classList.toggle("is-white-mode", Boolean(spot[2]));
          if (hasGSAP && !REDUCED_MOTION) {
            gsap.fromTo(lineupRig, { scale: 0.99 }, { scale: 1, duration: 0.3, ease: "power2.out" });
          }
        }
      }

      syncWhatsAppLink(scope, list, colorName);
    };

    if (resetBtn && lineupRig) {
      resetBtn.addEventListener("click", () => {
        lineupRig.classList.remove("is-spotlit", "is-white-mode");
      });
    }

    // Apply initial selected state (solo phone finish & WA link)
    const initialChip = chips.find((c) => c.classList.contains("is-selected")) || chips[0];
    if (initialChip) {
      applyColor(initialChip.dataset.color || "", false);
    }

    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        const wasSelected = chip.classList.contains("is-selected");
        if (lineupRig && wasSelected && lineupRig.classList.contains("is-spotlit")) {
          lineupRig.classList.remove("is-spotlit", "is-white-mode");
          return;
        }

        chips.forEach((c) => c.classList.remove("is-selected"));
        chip.classList.add("is-selected");

        if (hasGSAP && !REDUCED_MOTION) {
          gsap.fromTo(chip, { scale: 0.96 }, { scale: 1, duration: 0.28, ease: "back.out(2)" });
        }

        applyColor(chip.dataset.color || "", true);
      });
    });
  });

  document.querySelectorAll("[data-capacity-group]").forEach((group) => {
    const groupKey = group.dataset.capacityGroup;
    const buttons = Array.from(group.querySelectorAll(".cap-btn"));
    const targets = Array.from(document.querySelectorAll(`[data-capacity-target="${groupKey}"]`));

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const cap = btn.dataset.cap;
        buttons.forEach((b) => b.classList.toggle("is-active", b === btn));

        targets.forEach((box) => {
          const tiers = Array.from(box.querySelectorAll(".price-tier"));
          tiers.forEach((tier) => {
            const match = tier.dataset.tier === cap;
            tier.classList.toggle("is-highlighted", match);
            if (match && hasGSAP && !REDUCED_MOTION) {
              gsap.fromTo(tier, { scale: 0.97 }, { scale: 1, duration: 0.28, ease: "power2.out" });
            }
          });
        });
      });
    });
  });

  /* ------------------------------------------------------------------------
     6. Serie 17 Tabbed Spotlight
     ------------------------------------------------------------------------ */
  const s17Buttons = Array.from(document.querySelectorAll("[data-s17-model]"));
  const s17Spot = document.getElementById("s17Spotlight");
  const s17Badge = document.getElementById("s17SpotBadge");
  const s17Name = document.getElementById("s17SpotName");
  const s17Price = document.getElementById("s17SpotPrice");
  const s17Specs = document.getElementById("s17SpotSpecs");
  const s17Colors = document.getElementById("s17SpotColors");
  const s17Img = document.getElementById("s17SpotImg");
  const s17Rig = document.getElementById("s17Rig");
  const s17Jump = document.getElementById("s17SpotJump");

  s17Buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const modelKey = btn.dataset.s17Model;
      const data = SERIE17_MODELS[modelKey];
      if (!data) return;

      s17Buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });

      const applyData = () => {
        if (s17Badge) s17Badge.textContent = data.badge;
        if (s17Name) s17Name.textContent = data.name;
        if (s17Price) s17Price.textContent = data.price;
        if (s17Colors) s17Colors.textContent = data.colors;
        if (s17Specs) {
          s17Specs.innerHTML = data.specs.map((item) => `<li>${item}</li>`).join("");
        }
        if (s17Rig) {
          s17Rig.classList.toggle("is-unmasked", modelKey !== "17");
        }
        if (s17Img) {
          s17Img.src = data.img;
          s17Img.alt = data.alt;
          if (modelKey === "17") {
            s17Img.width = 389;
            s17Img.height = 680;
          } else {
            s17Img.width = 312;
            s17Img.height = 349;
          }
        }
        if (s17Jump) {
          s17Jump.href = data.target;
          s17Jump.dataset.scrollTo = data.target;
        }
      };

      if (hasGSAP && !REDUCED_MOTION && s17Spot) {
        gsap.to(s17Spot, {
          opacity: 0.15,
          y: 8,
          duration: 0.16,
          ease: "power1.in",
          onComplete: () => {
            applyData();
            gsap.to(s17Spot, { opacity: 1, y: 0, duration: 0.28, ease: "power2.out" });
          }
        });
      } else {
        applyData();
      }
    });
  });

  /* ------------------------------------------------------------------------
     7. Mobile Benefits Accordion (Desktop stays cleanly open in 3 columns)
     ------------------------------------------------------------------------ */
  document.querySelectorAll(".benefit-col").forEach((col) => {
    const trigger = col.querySelector(".benefit-col__trigger");
    const icon = col.querySelector(".benefit-col__icon");
    if (!trigger) return;

    trigger.addEventListener("click", () => {
      if (window.innerWidth >= 768) return;
      const isOpen = col.classList.toggle("is-open");
      trigger.setAttribute("aria-expanded", String(isOpen));
      if (icon) icon.textContent = isOpen ? "−" : "+";
    });
  });

  /* ------------------------------------------------------------------------
     8. Quick Quote Selector (Section 16)
     ------------------------------------------------------------------------ */
  const qqModel = document.getElementById("qqModel");
  const qqCapacity = document.getElementById("qqCapacity");
  const qqColor = document.getElementById("qqColor");
  const qqPrice = document.getElementById("qqPrice");
  const qqSubmit = document.getElementById("qqSubmit");

  if (qqModel && qqCapacity && qqColor && qqPrice && qqSubmit) {
    CATALOG_DATA.forEach((item) => {
      const opt = document.createElement("option");
      opt.value = item.id;
      opt.textContent = item.name;
      qqModel.appendChild(opt);
    });

    const updateQuoteDetails = (resetOptions) => {
      const selected = CATALOG_DATA.find((m) => m.id === qqModel.value) || CATALOG_DATA[0];

      if (resetOptions) {
        qqCapacity.innerHTML = "";
        selected.capacities.forEach((c) => {
          const opt = document.createElement("option");
          opt.value = c.cap;
          opt.textContent = c.cap;
          qqCapacity.appendChild(opt);
        });

        qqColor.innerHTML = "";
        selected.colors.forEach((colorName) => {
          const opt = document.createElement("option");
          opt.value = colorName;
          opt.textContent = colorName;
          qqColor.appendChild(opt);
        });
      }

      const capEntry = selected.capacities.find((c) => c.cap === qqCapacity.value) || selected.capacities[0];
      const chosenColor = qqColor.value || selected.colors[0];
      qqPrice.textContent = capEntry.price;

      const msg = `Hola Velz Celulares, quiero consultar disponibilidad del ${selected.name} (${capEntry.cap}, color ${chosenColor}) a ${capEntry.price}.`;
      qqSubmit.href = `https://wa.me/51930278973?text=${encodeURIComponent(msg)}`;
    };

    qqModel.addEventListener("change", () => updateQuoteDetails(true));
    qqCapacity.addEventListener("change", () => updateQuoteDetails(false));
    qqColor.addEventListener("change", () => updateQuoteDetails(false));
    updateQuoteDetails(true);
  }
})();
