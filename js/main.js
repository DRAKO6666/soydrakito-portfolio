/* ============================================================
   Portafolio — SOY DRAKITO
   Interacciones: tema, menú, scroll, filtros y formulario
   ============================================================ */
(function () {
  "use strict";

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Tema claro / escuro ---------- */
  const root = document.documentElement;
  const themeToggle = $("#themeToggle");
  const themeMeta = $('meta[name="theme-color"]');

  const getStoredTheme = () => {
    try { return localStorage.getItem("theme"); } catch (e) { return null; }
  };
  const storeTheme = (value) => {
    try { localStorage.setItem("theme", value); } catch (e) { /* modo privado */ }
  };

  const applyTheme = (theme) => {
    root.setAttribute("data-theme", theme);
    if (themeMeta) themeMeta.setAttribute("content", theme === "dark" ? "#07090f" : "#f6f7fb");
    if (themeToggle) {
      themeToggle.setAttribute(
        "aria-label",
        theme === "dark" ? "Activar tema claro" : "Activar tema oscuro"
      );
    }
  };

  const storedTheme = getStoredTheme();
  applyTheme(storedTheme === "light" || storedTheme === "dark" ? storedTheme : "dark");

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      storeTheme(next);
    });
  }

  /* ---------- Header ao rolar ---------- */
  const header = $("#header");
  const toTop = $("#toTop");

  const onScroll = () => {
    const y = window.scrollY;
    const nearBottom =
      window.innerHeight + y >= document.documentElement.scrollHeight - 120;

    if (header) header.classList.toggle("is-scrolled", y > 10);
    if (toTop) toTop.classList.toggle("is-visible", y > 600 && !nearBottom);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  }

  /* ---------- Menu mobile ---------- */
  const menuToggle = $("#menuToggle");
  const nav = $("#nav");

  const closeMenu = () => {
    if (!nav || !menuToggle) return;
    nav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menú");
    document.body.style.overflow = "";
  };

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
      document.body.style.overflow = isOpen ? "hidden" : "";
    });

    $$(".nav-link", nav).forEach((link) => link.addEventListener("click", closeMenu));

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 900) closeMenu();
    });
  }

  /* ---------- Link ativo conforme a seção visível ---------- */
  const sections = $$("main section[id]");
  const navLinks = $$(".nav-link");

  if ("IntersectionObserver" in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((section) => spy.observe(section));
  }

  /* ---------- Reveal ao rolar ---------- */
  const revealEls = $$(".reveal");

  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------- Barras de habilidade ---------- */
  const bars = $$(".bar span");

  const fillBar = (bar) => {
    const level = Number(bar.dataset.level) || 0;
    bar.style.width = `${Math.min(100, Math.max(0, level))}%`;
  };

  if ("IntersectionObserver" in window && bars.length) {
    const barObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            fillBar(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    bars.forEach((bar) => barObserver.observe(bar));
  } else {
    bars.forEach(fillBar);
  }

  /* ---------- Contadores ---------- */
  const counters = $$("[data-count]");

  const animateCounter = (el) => {
    const target = Number(el.dataset.count) || 0;
    if (prefersReducedMotion) {
      el.textContent = String(target);
      return;
    }
    const duration = 1400;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = String(Math.round(target * eased));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  if ("IntersectionObserver" in window && counters.length) {
    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.6 }
    );
    counters.forEach((el) => counterObserver.observe(el));
  } else {
    counters.forEach((el) => (el.textContent = el.dataset.count));
  }

  /* ---------- Filtro de projetos ---------- */
  const filters = $$(".filter");
  const projects = $$(".project");

  filters.forEach((button) => {
    button.addEventListener("click", () => {
      const category = button.dataset.filter;

      filters.forEach((btn) => {
        const active = btn === button;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      });

      projects.forEach((project) => {
        const match = category === "all" || project.dataset.category === category;
        project.classList.toggle("is-hidden", !match);
      });
    });
  });

  /* ---------- Formulário de contato ---------- */
  const form = $("#contactForm");
  const formNote = $("#formNote");
  const submitBtn = $("#submitBtn");

  const siteConfig = window.SITE_CONFIG || {};
  const contactEmail = siteConfig.email || "juancarlospopa09@gmail.com";
  const formEndpoint = (siteConfig.formEndpoint || "").trim();
  const formSubject = siteConfig.formSubject || "Nuevo mensaje desde el portafolio";

  const setNote = (message, color) => {
    if (!formNote) return;
    formNote.textContent = message;
    formNote.style.color = color || "var(--muted)";
  };

  const setLoading = (loading) => {
    if (!submitBtn) return;
    submitBtn.classList.toggle("is-loading", loading);
    submitBtn.disabled = loading;
  };

  const buildMailto = (data) => {
    const body = [`Nombre: ${data.nome}`, `Correo: ${data.email}`, "", data.mensagem].join("\n");
    return `mailto:${contactEmail}?subject=${encodeURIComponent(formSubject)}&body=${encodeURIComponent(body)}`;
  };

  const postToEndpoint = async (data) => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch(formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...data, _subject: formSubject, _replyto: data.email }),
        signal: controller.signal,
      });
      return response.ok;
    } catch (error) {
      return false;
    } finally {
      window.clearTimeout(timeout);
    }
  };

  const validators = {
    nome: (value) =>
      value.trim().length >= 2 ? "" : "Escribe tu nombre (mínimo 2 caracteres).",
    email: (value) =>
      /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(value.trim())
        ? ""
        : "Escribe un correo electrónico válido.",
    mensagem: (value) =>
      value.trim().length >= 10 ? "" : "Cuéntame un poco más (mínimo 10 caracteres).",
  };

  const setFieldError = (field, message) => {
    const wrapper = field.closest(".field");
    const errorEl = wrapper ? $(".error-msg", wrapper) : null;
    if (wrapper) wrapper.classList.toggle("is-invalid", Boolean(message));
    if (errorEl) errorEl.textContent = message;
  };

  if (form) {
    $$("input, textarea", form).forEach((field) => {
      field.addEventListener("input", () => {
        if (field.closest(".field")?.classList.contains("is-invalid")) {
          const validator = validators[field.name];
          if (validator) setFieldError(field, validator(field.value));
        }
      });
    });

    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      let firstInvalid = null;

      Object.keys(validators).forEach((name) => {
        const field = form.elements.namedItem(name);
        if (!field) return;
        const message = validators[name](field.value);
        setFieldError(field, message);
        if (message && !firstInvalid) firstInvalid = field;
      });

      if (firstInvalid) {
        firstInvalid.focus();
        setNote("Revisa los campos marcados.", "#ff8fa0");
        return;
      }

      const data = {
        nome: form.elements.namedItem("nome").value.trim(),
        email: form.elements.namedItem("email").value.trim(),
        mensagem: form.elements.namedItem("mensagem").value.trim(),
      };

      // Trampa anti-spam: si un bot rellena este campo oculto, no se envía nada.
      const trap = form.elements.namedItem("_gotcha");
      if (trap && trap.value) {
        setNote("¡Mensaje enviado! Te responderé en español en menos de 24 horas. ✅", "#3ddc97");
        form.reset();
        return;
      }

      // Evita envíos duplicados seguidos.
      let lastSent = 0;
      try {
        lastSent = Number(window.localStorage.getItem("contact:last") || 0);
      } catch (error) {
        lastSent = 0;
      }
      if (Date.now() - lastSent < 30000) {
        setNote("Espera unos segundos antes de enviar otro mensaje.", "#ff8fa0");
        return;
      }

      setLoading(true);
      setNote("Enviando mensaje...");

      let sent = false;
      if (formEndpoint) sent = await postToEndpoint(data);

      if (sent) {
        try {
          window.localStorage.setItem("contact:last", String(Date.now()));
        } catch (error) {
          /* modo privado */
        }
        setNote("¡Mensaje enviado! Te responderé en español en menos de 24 horas. ✅", "#3ddc97");
        form.reset();
        $$(".field", form).forEach((field) => field.classList.remove("is-invalid"));
        $$(".error-msg", form).forEach((el) => (el.textContent = ""));
      } else {
        // Respaldo: abre el cliente de correo con el mensaje ya redactado.
        setNote(
          "No pudimos enviarlo automáticamente. Abrimos tu correo con el mensaje listo; si no ocurre, escríbeme a " +
            contactEmail +
            ".",
          "#ffd479"
        );
        window.location.href = buildMailto(data);
      }

      setLoading(false);
    });
  }

  /* ---------- Ano do rodapé ---------- */
  const year = $("#year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
