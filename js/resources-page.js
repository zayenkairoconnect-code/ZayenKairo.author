
document.addEventListener("DOMContentLoaded", () => {

  const cards = document.querySelectorAll(".resource-card");

  // =========================================
  // GA4 RESOURCE DOWNLOAD CLICK TRACKING
  // =========================================

  cards.forEach(card => {

    const downloadButton = card.querySelector(
      ".resource-button-primary"
    );

    if (!downloadButton) return;

    downloadButton.addEventListener("click", () => {

      const resourceName =
        downloadButton.dataset.resourceName ||
        card.querySelector("h3")?.textContent.trim() ||
        "Unknown Resource";

      const resourceCategory =
        card.querySelector(".resource-category")?.textContent.trim() || "Uncategorized";

      const destination = downloadButton.href;

      if (typeof window.gtag === "function") {

        window.gtag("event", "resource_download_click", {
          resource_name: resourceName,
          resource_category: resourceCategory,
          link_url: destination,
          transport_type: "beacon"
        });

      }

    });

  });

  // =========================================
  // EXISTING RESOURCE CARD ANIMATIONS
  // =========================================

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (reducedMotion || !("IntersectionObserver" in window)) {

    cards.forEach(card => card.classList.add("is-visible"));
    return;

  }

  const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);

      }

    });

  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -35px 0px"
  });

  cards.forEach((card, index) => {

    card.style.transitionDelay = `${index * 100}ms`;
    observer.observe(card);

  });

});
