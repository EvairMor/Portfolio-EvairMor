(() => {
  "use strict";

  const body = document.body;
  const header = document.querySelector("[data-header]");
  const menuButton = document.querySelector("[data-menu-toggle]");
  const siteNav = document.querySelector("[data-site-nav]");
  const progressBar = document.querySelector("[data-progress-bar]");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (window.lucide && typeof window.lucide.createIcons === "function") {
    window.lucide.createIcons({
      attrs: {
        "stroke-width": 1.7,
      },
    });
  }

  const setNavigation = (open) => {
    if (!menuButton) {
      return;
    }
    body.classList.toggle("nav-open", open);
    menuButton.setAttribute("aria-expanded", String(open));
  };

  if (menuButton) {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.addEventListener("click", () => {
      setNavigation(!body.classList.contains("nav-open"));
    });
  }

  if (siteNav) {
    siteNav.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        setNavigation(false);
      }
    });
  }

  const setDisclosure = (disclosure, open) => {
    const toggle = disclosure.querySelector("[data-disclosure-toggle]");
    const label = disclosure.querySelector("[data-disclosure-label]");
    const panel = disclosure.querySelector("[data-disclosure-content]");

    if (!toggle || !label || !panel) {
      return;
    }

    disclosure.setAttribute("data-open", String(open));
    toggle.setAttribute("aria-expanded", String(open));
    label.textContent = open ? "点击收起" : "点击展开";
    panel.hidden = !open;
  };

  const openDisclosureAncestors = (target) => {
    let disclosure = target.closest("[data-disclosure]");

    while (disclosure) {
      setDisclosure(disclosure, true);
      disclosure = disclosure.parentElement.closest("[data-disclosure]");
    }
  };

  document.addEventListener("click", (event) => {
    const toggle = event.target.closest("[data-disclosure-toggle]");
    if (!toggle) {
      return;
    }

    const disclosure = toggle.closest("[data-disclosure]");
    if (!disclosure) {
      return;
    }

    setDisclosure(
      disclosure,
      disclosure.getAttribute("data-open") !== "true",
    );
    updateOnFrame();
  });

  document.addEventListener("click", (event) => {
    if (
      body.classList.contains("nav-open") &&
      !event.target.closest("[data-site-nav]") &&
      !event.target.closest("[data-menu-toggle]")
    ) {
      setNavigation(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setNavigation(false);
    }
  });

  const updateHeader = () => {
    if (header) {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    }
  };

  const updateProgress = () => {
    if (!progressBar) {
      return;
    }
    const scrollable =
      document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? Math.min(1, window.scrollY / scrollable) : 0;
    progressBar.style.width = `${progress * 100}%`;
  };

  const toc = document.querySelector("[data-work-toc]");
  const tocLinks = toc
    ? Array.from(toc.querySelectorAll('a[href^="#"]'))
    : [];
  const tocSections = tocLinks
    .map((link) => {
      const target = document.getElementById(link.hash.slice(1));
      return target ? { link, target } : null;
    })
    .filter(Boolean);
  let activeTocLink = null;

  const revealTocLink = (link) => {
    if (!toc || toc.scrollWidth <= toc.clientWidth) {
      return;
    }
    const targetLeft =
      link.offsetLeft - (toc.clientWidth - link.offsetWidth) / 2;
    toc.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: reduceMotion.matches ? "auto" : "smooth",
    });
  };

  const updateToc = () => {
    if (!tocSections.length) {
      return;
    }
    const visibleSections = tocSections.filter(
      ({ target }) => !target.closest("[hidden]"),
    );
    if (!visibleSections.length) {
      return;
    }
    const marker = (header ? header.offsetHeight : 0) + 64;
    let current = visibleSections[0];
    for (const section of visibleSections) {
      if (section.target.getBoundingClientRect().top <= marker) {
        current = section;
      } else {
        break;
      }
    }
    if (
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 4
    ) {
      current = visibleSections[visibleSections.length - 1];
    }
    if (current.link === activeTocLink) {
      return;
    }
    if (activeTocLink) {
      activeTocLink.classList.remove("is-active");
      activeTocLink.removeAttribute("aria-current");
    }
    activeTocLink = current.link;
    activeTocLink.classList.add("is-active");
    activeTocLink.setAttribute("aria-current", "location");
    revealTocLink(activeTocLink);
  };

  let framePending = false;
  const updateOnFrame = () => {
    if (framePending) {
      return;
    }
    framePending = true;
    window.requestAnimationFrame(() => {
      framePending = false;
      updateHeader();
      updateProgress();
      updateToc();
    });
  };

  tocLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const target = document.getElementById(link.hash.slice(1));
      if (!target) {
        return;
      }

      event.preventDefault();
      openDisclosureAncestors(target);
      history.pushState(null, "", link.hash);
      window.requestAnimationFrame(() => {
        target.scrollIntoView({
          block: "start",
          behavior: reduceMotion.matches ? "auto" : "smooth",
        });
      });

      if (activeTocLink && activeTocLink !== link) {
        activeTocLink.classList.remove("is-active");
        activeTocLink.removeAttribute("aria-current");
      }
      activeTocLink = link;
      link.classList.add("is-active");
      link.setAttribute("aria-current", "location");
      updateOnFrame();
    });
  });

  const revealHashTarget = () => {
    if (!window.location.hash) {
      return;
    }
    const target = document.getElementById(window.location.hash.slice(1));
    if (!target) {
      return;
    }
    openDisclosureAncestors(target);
    window.requestAnimationFrame(() => {
      target.scrollIntoView({
        block: "start",
        behavior: reduceMotion.matches ? "auto" : "smooth",
      });
    });
    updateOnFrame();
  };

  window.addEventListener("hashchange", revealHashTarget);
  if (window.location.hash) {
    window.requestAnimationFrame(revealHashTarget);
  }

  window.addEventListener("scroll", updateOnFrame, { passive: true });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 880) {
      setNavigation(false);
    }
    updateOnFrame();
  });

  updateOnFrame();
})();
