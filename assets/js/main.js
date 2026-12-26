/* ==========================================================================
   DIGITAL AD MARKETING AGENCY — Interactive Client Logic
   No dependencies • Accessible • GitHub Pages Static Friendly
   ========================================================================== */

(function () {
  "use strict";

  const WHATSAPP_NUMBER = "923281470616";
  const WHATSAPP_BASE = `https://wa.me/${WHATSAPP_NUMBER}`;

  /* Sticky Header Shadow */
  const header = document.querySelector(".site-header");
  if (header) {
    const onScroll = () => {
      header.classList.toggle("scrolled", window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* Graceful Official Logo Handling (never shows broken image icon before original logo file is placed) */
  document.querySelectorAll(".brand-logo-img").forEach((img) => {
    const hideIfMissing = () => img.classList.add("is-missing");
    img.addEventListener("error", hideIfMissing, { once: true });
    if (img.complete && img.naturalWidth === 0) {
      hideIfMissing();
    }
  });

  /* Desktop Dropdown Keyboard Toggle */
  document.querySelectorAll(".nav-dropdown").forEach((dropdown) => {
    const toggle = dropdown.querySelector(".nav-dropdown-toggle");
    if (!toggle) return;
    toggle.addEventListener("click", (e) => {
      const expanded = dropdown.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(expanded));
      if (toggle.tagName === "BUTTON") e.preventDefault();
    });
    document.addEventListener("click", (e) => {
      if (!dropdown.contains(e.target)) {
        dropdown.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
    dropdown.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        dropdown.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  });

  /* Mobile Drawer Navigation */
  const menuToggle = document.querySelector("[data-menu-open]");
  const drawer = document.querySelector("[data-mobile-drawer]");
  const menuClose = document.querySelector("[data-menu-close]");

  const closeDrawer = () => {
    if (!drawer) return;
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
    document.body.classList.remove("nav-open");
    if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
  };

  const openDrawer = () => {
    if (!drawer) return;
    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
    document.body.classList.add("nav-open");
    if (menuToggle) menuToggle.setAttribute("aria-expanded", "true");
  };

  if (menuToggle && drawer) {
    menuToggle.addEventListener("click", openDrawer);
  }
  if (menuClose) {
    menuClose.addEventListener("click", closeDrawer);
  }
  if (drawer) {
    drawer.addEventListener("click", (e) => {
      if (e.target === drawer) closeDrawer();
    });
    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeDrawer);
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeDrawer();
      closeArticleModal();
    }
  });

  /* Scroll Reveal Observer */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  /* Category Filters (Portfolio & Blog) */
  document.querySelectorAll("[data-filter-group]").forEach((group) => {
    const targetSelector = group.getAttribute("data-filter-group");
    const items = document.querySelectorAll(targetSelector);
    const buttons = group.querySelectorAll("[data-filter]");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const value = btn.getAttribute("data-filter");
        buttons.forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-pressed", "true");
        items.forEach((item) => {
          const cats = (item.getAttribute("data-category") || "").split(/\s+/);
          const match = value === "all" || cats.includes(value);
          item.classList.toggle("is-hidden", !match);
        });
      });
    });
  });

  /* Blog Article Modal Reader */
  const articleModal = document.querySelector("[data-article-modal]");
  const articleContent = document.querySelector("[data-article-content]");
  const articleClose = document.querySelector("[data-article-close]");

  function closeArticleModal() {
    if (!articleModal) return;
    articleModal.classList.remove("open");
    articleModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("nav-open");
  }

  document.querySelectorAll("[data-read-article]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!articleModal || !articleContent) return;
      const sourceId = btn.getAttribute("data-read-article");
      const template = document.getElementById(sourceId);
      if (!template) return;
      articleContent.innerHTML = template.innerHTML;
      articleModal.classList.add("open");
      articleModal.setAttribute("aria-hidden", "false");
      document.body.classList.add("nav-open");
    });
  });

  if (articleClose) articleClose.addEventListener("click", closeArticleModal);
  if (articleModal) {
    articleModal.addEventListener("click", (e) => {
      if (e.target === articleModal) closeArticleModal();
    });
  }

  /* FAQ Accordions */
  document.querySelectorAll(".faq-item").forEach((item) => {
    const trigger = item.querySelector(".faq-trigger");
    const panel = item.querySelector(".faq-panel");
    if (!trigger || !panel) return;
    trigger.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item.open").forEach((other) => {
        if (other !== item) {
          other.classList.remove("open");
          const otherTrigger = other.querySelector(".faq-trigger");
          const otherPanel = other.querySelector(".faq-panel");
          if (otherTrigger) otherTrigger.setAttribute("aria-expanded", "false");
          if (otherPanel) otherPanel.style.maxHeight = null;
        }
      });
      item.classList.toggle("open", !isOpen);
      trigger.setAttribute("aria-expanded", String(!isOpen));
      panel.style.maxHeight = !isOpen ? panel.scrollHeight + "px" : null;
    });
  });

  /* Consultation Form → Honest Static-Hosting WhatsApp Redirect */
  const waForm = document.querySelector("[data-whatsapp-form]");
  if (waForm) {
    const statusBox = waForm.querySelector("[data-form-status]");
    const copyBtn = waForm.querySelector("[data-copy-inquiry]");

    const buildMessage = () => {
      const data = new FormData(waForm);
      const name = (data.get("name") || "").toString().trim();
      const business = (data.get("business") || "").toString().trim();
      const phone = (data.get("phone") || "").toString().trim();
      const service = (data.get("service") || "").toString().trim();
      const budget = (data.get("budget") || "").toString().trim();
      const details = (data.get("details") || "").toString().trim();

      const lines = [
        "Hello DIGITAL AD MARKETING AGENCY,",
        "",
        `Name: ${name || "Not specified"}`,
        business ? `Business / Brand: ${business}` : null,
        phone ? `Contact Number: ${phone}` : null,
        `Service Division: ${service || "General Consultation"}`,
        budget ? `Country / Time Zone: ${budget}` : null,
        "",
        "Project Details:",
        details || "I would like to discuss my business growth goals."
      ].filter((l) => l !== null);

      return lines.join("\n");
    };

    waForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!waForm.checkValidity()) {
        waForm.reportValidity();
        return;
      }
      const message = buildMessage();
      const url = `${WHATSAPP_BASE}?text=${encodeURIComponent(message)}`;
      if (statusBox) {
        statusBox.textContent = "Opening WhatsApp with your project brief pre-filled for official number 03281470616. If WhatsApp did not open automatically, click the WhatsApp button below.";
        statusBox.classList.add("show");
      }
      window.open(url, "_blank", "noopener,noreferrer");
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const message = buildMessage();
        try {
          await navigator.clipboard.writeText(message);
          if (statusBox) {
            statusBox.textContent = "Project brief copied to clipboard. You can paste it directly into WhatsApp (03281470616).";
            statusBox.classList.add("show");
          }
        } catch {
          if (statusBox) {
            statusBox.textContent = "Please use the Send on WhatsApp button to launch your pre-filled inquiry.";
            statusBox.classList.add("show");
          }
        }
      });
    }
  }

  /* Dynamic Copyright Year */
  const yearEl = document.querySelector("[data-year]");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
