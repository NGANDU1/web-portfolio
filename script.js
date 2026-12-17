/* =========================================================
   Portfolio interactions — vanilla JavaScript, no dependencies
   ========================================================= */

(function () {
  "use strict";

  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Year ---------- */

  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Mobile navigation ---------- */

  const menuToggle = $("#menuToggle");
  const navLinks = $("#navLinks");

  function setMenu(open) {
    if (!menuToggle || !navLinks) return;
    navLinks.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", "Menu");
    document.body.classList.toggle("menu-open", open);
  }

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
    });

    $$("a", navLinks).forEach((link) => {
      link.addEventListener("click", () => setMenu(false));
    });

    document.addEventListener("click", (event) => {
      if (!navLinks.contains(event.target) && !menuToggle.contains(event.target)) setMenu(false);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        menuToggle.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 900) setMenu(false);
    });
  }

  /* ---------- Header shadow + animated nav indicator ---------- */

  const header = $("#siteHeader");
  const navItems = $$(".nav-links > a[href^='#']");
  const indicator = $("#navIndicator");
  const sections = navItems
    .map((link) => document.getElementById(link.getAttribute("href").slice(1)))
    .filter(Boolean);

  let scrollQueued = false;

  function moveIndicator(link) {
    if (!indicator || !link || window.innerWidth <= 900) {
      if (indicator) indicator.style.opacity = "0";
      return;
    }
    indicator.style.width = `${link.offsetWidth}px`;
    indicator.style.transform = `translateX(${link.offsetLeft}px)`;
    indicator.style.opacity = "1";
  }

  function updateOnScroll() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 12);

    const marker = window.scrollY + 130;
    let current = null;
    sections.forEach((section) => {
      if (section.offsetTop <= marker) current = section.id;
    });

    navItems.forEach((link) => {
      const active = link.getAttribute("href") === `#${current}`;
      link.classList.toggle("is-current", active);
      if (active) moveIndicator(link);
    });

    if (!current && indicator) indicator.style.opacity = "0";
  }

  function requestScrollUpdate() {
    if (scrollQueued) return;
    scrollQueued = true;
    window.requestAnimationFrame(() => {
      updateOnScroll();
      scrollQueued = false;
    });
  }

  window.addEventListener("scroll", requestScrollUpdate, { passive: true });
  window.addEventListener("resize", requestScrollUpdate);
  window.addEventListener("load", updateOnScroll);
  updateOnScroll();

  /* ---------- Reveal on scroll ---------- */

  const revealEls = $$(".reveal");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* ---------- Skills tabs ---------- */

  const tabs = $$(".skill-tab");
  const panels = $$(".skills-panel");

  function activateTab(tab, focus = false) {
    tabs.forEach((item) => {
      const selected = item === tab;
      item.classList.toggle("is-active", selected);
      item.setAttribute("aria-selected", String(selected));
      item.tabIndex = selected ? 0 : -1;
    });

    panels.forEach((panel) => {
      const selected = panel.id === tab.getAttribute("aria-controls");
      panel.hidden = !selected;
      panel.classList.toggle("is-active", selected);
    });

    if (focus) tab.focus();
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activateTab(tab));

    tab.addEventListener("keydown", (event) => {
      let nextIndex = null;
      if (event.key === "ArrowRight" || event.key === "ArrowDown") nextIndex = (index + 1) % tabs.length;
      if (event.key === "ArrowLeft" || event.key === "ArrowUp") nextIndex = (index - 1 + tabs.length) % tabs.length;
      if (event.key === "Home") nextIndex = 0;
      if (event.key === "End") nextIndex = tabs.length - 1;
      if (nextIndex === null) return;
      event.preventDefault();
      activateTab(tabs[nextIndex], true);
    });
  });

  /* ---------- Contact form validation ---------- */

  const form = $("#contactForm");
  if (!form) return;

  const fields = {
    name: { el: $("#name"), error: $("#nameError"), min: 2, label: "name" },
    email: { el: $("#email"), error: $("#emailError") },
    subject: { el: $("#subject"), error: $("#subjectError"), min: 3, label: "subject" },
    message: { el: $("#message"), error: $("#messageError"), min: 10, label: "message" }
  };

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function messageFor(key) {
    if (key === "email") {
      return emailPattern.test(fields.email.el.value.trim()) ? "" : "Enter a valid email address.";
    }
    const field = fields[key];
    const value = field.el.value.trim();
    if (!value) return `Please enter your ${field.label}.`;
    if (value.length < field.min) return `Please use at least ${field.min} characters.`;
    return "";
  }

  function validateField(key) {
    const field = fields[key];
    const message = messageFor(key);
    field.error.textContent = message;
    field.el.closest(".field").classList.toggle("has-error", Boolean(message));
    field.el.setAttribute("aria-invalid", String(Boolean(message)));
    return !message;
  }

  Object.keys(fields).forEach((key) => {
    fields[key].el.addEventListener("input", () => {
      if (fields[key].el.closest(".field").classList.contains("has-error")) validateField(key);
    });
    fields[key].el.addEventListener("blur", () => validateField(key));
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const status = $("#formStatus");
    const results = Object.keys(fields).map(validateField);

    if (results.includes(false)) {
      if (status) status.textContent = "Please check the highlighted fields before continuing.";
      const firstInvalid = form.querySelector(".has-error input, .has-error textarea");
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const name = fields.name.el.value.trim();
    const email = fields.email.el.value.trim();
    const subject = fields.subject.el.value.trim();
    const message = fields.message.el.value.trim();
    const body = `${message}\n\nFrom: ${name}\nEmail: ${email}`;

    if (status) {
      status.textContent = "Your email app will open with the message ready. Review it there and send it yourself.";
    }

    window.location.href = `mailto:katongongandu999@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
})();
