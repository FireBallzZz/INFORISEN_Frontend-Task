/* Inforisen landing page — vanilla JS, no dependencies. */
(() => {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const IMG = "assets/images";

  /* ---------------------------------------------------------------------
     Content data
     --------------------------------------------------------------------- */
  const PLATFORMS = [
    { id: "facebook", name: "Facebook", logo: "services/facebook" },
    { id: "instagram", name: "Instagram" },
    { id: "youtube", name: "YouTube" },
    { id: "linkedin", name: "LinkedIn" },
    { id: "x", name: "X (Twitter)" },
    { id: "tiktok", name: "TikTok" },
    { id: "telegram", name: "Telegram" },
    { id: "spotify", name: "Spotify" },
    { id: "soundcloud", name: "Sound Cloud" },
    { id: "threads", name: "Threads" },
    { id: "discord", name: "Discord" },
    { id: "traffic", name: "Traffic" },
    { id: "shopee", name: "Shopee" },
  ];

  const serviceText = (name) =>
    `Use our ${name} SMM panel customized advertising and engagement methods to extend your reach and drive meaningful conversations on ${name}. It's essential to choose a reputable and trustworthy provider that prioritizes security and adheres to best practices to ensure the safety of your accounts.`;

  const TESTIMONIALS = [
    { name: "Zin Min Khant", role: "Business Owner", img: "avatars/zin" },
    { name: "Emily", role: "Social Media Influencer", img: "avatars/emily" },
    { name: "Zin Min Khant", role: "Business Owner", img: "avatars/man" },
    { name: "Emily", role: "Social Media Influencer", img: "avatars/emily" },
    { name: "Zin Min Khant", role: "Business Owner", img: "avatars/zin" },
  ];
  const QUOTE =
    "I've been using Inforisen's SMM panel services for a few months now, and the results blew me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!";

  const LOGO_NAMES = {
    visa: "Visa", mastercard: "Mastercard", amex: "American Express", unionpay: "UnionPay", bkash: "bKash",
    nagad: "Nagad", rocket: "Rocket", upay: "Upay", ok: "OK Wallet", tap: "Tap", islamic: "Islamic Wallet",
    cellfin: "CellFin", mtb: "MTB", citytouch: "CityTouch", dmoney: "Dmoney", mcash: "MCash",
    dbbl: "DBBL Nexus", meghna: "MeghnaPay",
  };

  /* ---------------------------------------------------------------------
     Theme toggle (remembers the viewer's choice)
     --------------------------------------------------------------------- */
  function initTheme() {
    const btn = $("#themeToggle");
    const apply = (theme) => {
      document.documentElement.dataset.theme = theme;
      const light = theme === "light";
      btn.setAttribute("aria-pressed", String(light));
      btn.setAttribute("aria-label", light ? "Switch to dark theme" : "Switch to light theme");
    };
    // The saved theme is already applied by an inline script in <head> (no flash);
    // this syncs the button state with it.
    apply(document.documentElement.dataset.theme === "light" ? "light" : "dark");
    btn.addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
      apply(next);
      try { localStorage.setItem("theme", next); } catch { /* ignore */ }
    });
  }

  /* ---------------------------------------------------------------------
     Header: shrink on scroll, hide on scroll-down, mobile menu, active link
     --------------------------------------------------------------------- */
  function initHeader() {
    const header = $("#header");
    const nav = $("#nav");
    const toggle = $("#navToggle");
    const toTop = $("#toTop");
    let lastY = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;
      header.classList.toggle("is-scrolled", y > 20);
      header.classList.toggle("is-hidden", y > 400 && y > lastY && !document.body.classList.contains("menu-open"));
      toTop.classList.toggle("is-visible", y > 900);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const setMenu = (open) => {
      document.body.classList.toggle("menu-open", open);
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };
    toggle.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
    nav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

    toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));

    // Highlight the nav link of the section in view.
    const links = $$(".nav__link");
    const targets = links.map((a) => $(a.getAttribute("href"))).filter(Boolean);
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${entry.target.id}`));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    targets.forEach((t) => spy.observe(t));
  }

  /* ---------------------------------------------------------------------
     Scroll reveal + number counters
     --------------------------------------------------------------------- */
  function initReveal() {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        io.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    $$("[data-reveal]").forEach((el) => io.observe(el));
  }

  function initCounters() {
    // South-Asian digit grouping (13,90,199) as shown in the design.
    const fmt = new Intl.NumberFormat("en-IN");
    const run = (el) => {
      const target = Number(el.dataset.count);
      if (reduceMotion) { el.textContent = fmt.format(target); return; }
      const start = performance.now();
      const dur = 1800;
      const tick = (now) => {
        const p = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - p, 4);
        el.textContent = fmt.format(Math.round(target * eased));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        run(entry.target);
        io.unobserve(entry.target);
      });
    }, { threshold: 0.6 });
    $$("[data-count]").forEach((el) => io.observe(el));
  }

  /* ---------------------------------------------------------------------
     Services: platform tabs
     --------------------------------------------------------------------- */
  function initServiceTabs() {
    const list = $("#serviceTabs");
    const panel = $("#servicePanel");
    const title = $("#serviceTitle");
    const text = $("#serviceText");
    const cta = $("#serviceCta");
    const logo = $("#serviceLogo");

    list.innerHTML = PLATFORMS.map((p, i) => `
      <button class="tab" type="button" role="tab" id="tab-${p.id}" aria-controls="servicePanel"
        aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-id="${p.id}">
        <img src="${IMG}/social/${p.id}.webp" alt="" width="20" height="20" loading="lazy" />${p.name}
      </button>`).join("");
    const tabs = $$(".tab", list);

    let swapTimer = 0;
    const select = (tab, focus = false) => {
      const p = PLATFORMS.find((x) => x.id === tab.dataset.id);
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
      });
      panel.setAttribute("aria-labelledby", tab.id);
      if (focus) tab.focus();

      panel.classList.add("is-swapping");
      logo.classList.add("is-swapping");
      clearTimeout(swapTimer); // rapid clicks: only the last selection wins
      swapTimer = setTimeout(() => {
        title.textContent = `Best SMM Panel for ${p.name}`;
        text.textContent = serviceText(p.name);
        cta.firstChild.textContent = `Our ${p.name} Service `;
        logo.src = `${IMG}/${p.logo || `social/${p.id}`}.webp`;
        panel.classList.remove("is-swapping");
        logo.classList.remove("is-swapping");
      }, 280);
    };

    list.addEventListener("click", (e) => {
      const tab = e.target.closest(".tab");
      if (tab && tab.getAttribute("aria-selected") !== "true") select(tab);
    });
    // Arrow-key navigation (WAI-ARIA tabs pattern)
    list.addEventListener("keydown", (e) => {
      const i = tabs.indexOf(document.activeElement);
      if (i < 0) return;
      const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      select(tabs[(next + tabs.length) % tabs.length], true);
    });
    panel.setAttribute("aria-labelledby", tabs[0].id);
  }

  /* ---------------------------------------------------------------------
     Accordions (single open item per group)
     --------------------------------------------------------------------- */
  function initAccordions() {
    $$("[data-accordion]").forEach((acc) => {
      acc.addEventListener("click", (e) => {
        const head = e.target.closest(".acc-item__head");
        if (!head) return;
        const item = head.closest(".acc-item");
        const willOpen = !item.classList.contains("is-open");
        $$(".acc-item", acc).forEach((it) => {
          it.classList.remove("is-open");
          $(".acc-item__head", it).setAttribute("aria-expanded", "false");
        });
        if (willOpen) {
          item.classList.add("is-open");
          head.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  /* ---------------------------------------------------------------------
     Key-features carousel (scroll-snap + arrows + dots)
     --------------------------------------------------------------------- */
  function initCarousels() {
    $$("[data-carousel]").forEach((root) => {
      const track = $(".carousel__track", root);
      const cards = [...track.children];
      const dots = $("[data-dots]", root);
      dots.innerHTML = cards.map((_, i) => `<button type="button" aria-label="Go to feature ${i + 1}"></button>`).join("");
      const dotBtns = [...dots.children];

      const current = () => {
        const x = track.scrollLeft;
        return cards.reduce((best, c, i) => (Math.abs(c.offsetLeft - track.offsetLeft - x) < Math.abs(cards[best].offsetLeft - track.offsetLeft - x) ? i : best), 0);
      };
      const go = (i) => {
        const idx = (i + cards.length) % cards.length;
        track.scrollTo({ left: cards[idx].offsetLeft - track.offsetLeft, behavior: reduceMotion ? "auto" : "smooth" });
        // When all cards fit (desktop) there is nothing to scroll, so pulse the card instead.
        if (track.scrollWidth <= track.clientWidth + 2) highlight(idx);
      };
      let active = 0;
      const highlight = (idx) => {
        active = idx;
        dotBtns.forEach((d, n) => d.setAttribute("aria-current", String(n === idx)));
        cards.forEach((c, n) => c.style.borderColor = n === idx ? "var(--orange-2)" : "");
      };
      $("[data-prev]", root).addEventListener("click", () => go((track.scrollWidth > track.clientWidth + 2 ? current() : active) - 1));
      $("[data-next]", root).addEventListener("click", () => go((track.scrollWidth > track.clientWidth + 2 ? current() : active) + 1));
      dotBtns.forEach((d, i) => d.addEventListener("click", () => go(i)));
      track.addEventListener("scroll", () => {
        if (track.scrollWidth > track.clientWidth + 2) highlight(current());
      }, { passive: true });
      highlight(0);
    });
  }

  /* ---------------------------------------------------------------------
     Testimonials: infinite auto-scrolling slider with progress bar
     --------------------------------------------------------------------- */
  function initTestimonials() {
    const track = $("#tTrack");
    const bar = $("#tBar");
    const card = (t) => `
      <li class="t-card">
        <blockquote class="t-card__quote">
          <span class="stars" aria-label="Rated 5 out of 5">${'<svg><use href="#i-star"/></svg>'.repeat(5)}</span>
          <p class="t-card__text">${QUOTE}</p>
        </blockquote>
        <div class="t-card__person">
          <img src="${IMG}/${t.img}.webp" alt="" width="54" height="54" loading="lazy" />
          <span><span class="t-card__name">${t.name}</span><span class="t-card__role">${t.role}</span></span>
        </div>
      </li>`;
    // Two copies so the loop is seamless.
    track.innerHTML = TESTIMONIALS.map(card).join("") + TESTIMONIALS.map(card).join("");
    $$(".t-card", track).slice(TESTIMONIALS.length).forEach((li) => li.setAttribute("aria-hidden", "true"));

    let offset = 0;
    let paused = false;
    let onScreen = false;
    let last = performance.now();
    const speed = 40; // px per second
    const slider = $("#tSlider");
    new IntersectionObserver(([e]) => (onScreen = e.isIntersecting)).observe(slider);
    slider.addEventListener("mouseenter", () => (paused = true));
    slider.addEventListener("mouseleave", () => (paused = false));
    slider.addEventListener("focusin", () => (paused = true));
    slider.addEventListener("focusout", () => (paused = false));

    const loop = (now) => {
      const dt = Math.min(64, now - last) / 1000;
      last = now;
      if (onScreen && !paused && !reduceMotion) {
        const half = track.scrollWidth / 2;
        if (half > 0) {
          offset = (offset + speed * dt) % half;
          track.style.transform = `translate3d(${-offset}px,0,0)`;
          bar.style.width = `${(offset / half) * 100}%`;
        }
      }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  /* ---------------------------------------------------------------------
     Payment orbit: logos travel around a tilted ellipse (depth-sorted)
     --------------------------------------------------------------------- */
  function initOrbit() {
    const ring = $("#orbit");
    if (!ring) return;
    const items = [...ring.children];
    let angle = 0;
    let visible = false;
    new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(ring);

    const place = () => {
      const w = ring.clientWidth;
      const h = ring.clientHeight;
      const rx = w * 0.44;
      const ry = h * 0.36;
      items.forEach((el, i) => {
        const a = angle + (i / items.length) * Math.PI * 2;
        const x = Math.cos(a) * rx;
        const y = Math.sin(a) * ry + h * 0.04;
        const depth = (Math.sin(a) + 1) / 2; // 0 = back, 1 = front
        const s = 0.72 + depth * 0.38;
        el.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${s})`;
        el.style.zIndex = String(Math.round(depth * 100));
        el.style.opacity = String(0.55 + depth * 0.45);
      });
    };
    let last = performance.now();
    const loop = (now) => {
      const dt = (now - last) / 1000;
      last = now;
      if (visible) {
        if (!reduceMotion) angle += dt * 0.25;
        place();
      }
      requestAnimationFrame(loop);
    };
    place();
    requestAnimationFrame(loop);
  }

  /* ---------------------------------------------------------------------
     Hero: rotating dotted globe (canvas) + mouse parallax
     --------------------------------------------------------------------- */
  function initGlobe() {
    const canvas = $("#globe");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let size = 0;
    let rot = 0;
    let running = true;

    // Very rough continent mask built from a few overlapping blobs (lon, lat, radius in degrees).
    const LAND = [
      [-100, 45, 28], [-80, 15, 14], [-60, -15, 22], [-65, -40, 12], [15, 50, 18], [30, 10, 26], [25, -20, 16],
      [80, 25, 18], [100, 50, 30], [110, 10, 12], [135, -25, 15], [45, 30, 14], [-40, 70, 12], [140, 38, 6],
    ];
    const isLand = (lon, lat) => LAND.some(([lo, la, r]) => {
      const dLon = ((lon - lo + 540) % 360) - 180;
      return dLon * dLon * Math.cos((lat * Math.PI) / 180) ** 2 + (lat - la) ** 2 < r * r;
    });
    const dots = [];
    for (let lat = -80; lat <= 80; lat += 3.2) {
      const step = 3.2 / Math.max(0.25, Math.cos((lat * Math.PI) / 180));
      for (let lon = -180; lon < 180; lon += step) {
        if (isLand(lon, lat)) dots.push([(lon * Math.PI) / 180, (lat * Math.PI) / 180]);
      }
    }

    const resize = () => {
      size = canvas.clientWidth;
      canvas.width = canvas.height = Math.round(size * dpr);
    };
    const draw = () => {
      const r = (size / 2) * 0.96;
      const c = size / 2;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);

      // Sphere body
      const light = document.documentElement.dataset.theme === "light";
      const body = ctx.createRadialGradient(c * 0.8, c * 0.6, r * 0.1, c, c, r);
      body.addColorStop(0, light ? "#fff4ec" : "#1c1512");
      body.addColorStop(1, light ? "#f6d9c6" : "#060403");
      ctx.fillStyle = body;
      ctx.beginPath();
      ctx.arc(c, c, r, 0, Math.PI * 2);
      ctx.fill();

      // Rim light
      const rim = ctx.createRadialGradient(c, c * 0.7, r * 0.7, c, c, r * 1.02);
      rim.addColorStop(0, "rgba(242,107,42,0)");
      rim.addColorStop(1, "rgba(242,107,42,.35)");
      ctx.fillStyle = rim;
      ctx.fill();

      const tilt = -0.35;
      const ct = Math.cos(tilt), st = Math.sin(tilt);
      const ds = Math.max(1.2, size / 420);
      for (const [lon, lat] of dots) {
        const l = lon + rot;
        const x = Math.cos(lat) * Math.sin(l);
        let y = Math.sin(lat);
        let z = Math.cos(lat) * Math.cos(l);
        const y2 = y * ct - z * st;
        z = y * st + z * ct;
        y = y2;
        if (z <= 0) continue;
        const a = 0.35 + z * 0.65;
        ctx.fillStyle = `rgba(${215 + 40 * z | 0},${125 + 45 * z | 0},70,${a})`;
        ctx.fillRect(c + x * r - ds / 2, c - y * r - ds / 2, ds, ds);
      }
    };
    const loop = () => {
      if (running) {
        rot += reduceMotion ? 0 : 0.0016;
        draw();
      }
      requestAnimationFrame(loop);
    };
    new IntersectionObserver(([e]) => (running = e.isIntersecting)).observe(canvas);
    window.addEventListener("resize", resize);
    resize();
    draw();
    requestAnimationFrame(loop);

    // Gentle parallax on the hero illustration
    const visual = $("[data-parallax]");
    if (visual && !reduceMotion && window.matchMedia("(pointer: fine)").matches) {
      $(".hero").addEventListener("mousemove", (e) => {
        const dx = (e.clientX / window.innerWidth - 0.5) * -18;
        const dy = (e.clientY / window.innerHeight - 0.5) * -12;
        visual.style.setProperty("--px", `${dx}px`);
        visual.style.setProperty("--py", `${dy}px`);
      });
    }
  }

  /* ---------------------------------------------------------------------
     Small extras
     --------------------------------------------------------------------- */
  function initLogoGrids() {
    $$("[data-logos]").forEach((ul) => {
      ul.innerHTML = ul.dataset.logos.split(",").map((id) =>
        `<li><img src="${IMG}/payment/${id}.webp" alt="${LOGO_NAMES[id] || id}" loading="lazy" /></li>`).join("");
    });
  }

  function initCardGlow() {
    // Cursor-following glow on the advantage cards
    $$(".adv-card").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    });
  }

  function initTimeline() {
    // Fill the timeline line as the user scrolls through it
    const tl = $("#timeline");
    if (!tl) return;
    const update = () => {
      const r = tl.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.6 - r.top) / r.height));
      tl.style.setProperty("--progress", `${p * 100}%`);
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  function initWaves() {
    // Flowing line pattern behind "Who can benefit"
    const svg = $("#waves");
    if (!svg) return;
    const paths = [];
    for (let i = 0; i < 26; i++) {
      const y = 120 + i * 22;
      paths.push(`<path d="M0 ${y} C 480 ${y - 160 + i * 6}, 960 ${y + 220 - i * 8}, 1920 ${y - 60}" fill="none" stroke="rgba(242,107,42,${0.08 + (i % 5) * 0.03})" stroke-width="1"/>`);
    }
    svg.innerHTML = paths.join("");
  }

  /* --------------------------------------------------------------------- */
  document.documentElement.classList.remove("no-js");
  $("#year").textContent = new Date().getFullYear();
  initTheme();
  initHeader();
  initLogoGrids();
  initServiceTabs();
  initAccordions();
  initCarousels();
  initTestimonials();
  initOrbit();
  initGlobe();
  initCardGlow();
  initTimeline();
  initWaves();
  initReveal();
  initCounters();
})();
