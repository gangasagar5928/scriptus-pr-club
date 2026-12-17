/**
 * Smooth scrolling utility that navigates to section without mutating URL hash.
 * Keeps browser address bar clean and professional (e.g. `scriptus.web.app` instead of `scriptus.web.app/#heads`).
 */
export function scrollToSection(targetId: string, offset = 80): void {
  if (typeof window === "undefined") return;

  const cleanId = targetId.replace(/^#/, "");
  const element = document.getElementById(cleanId);

  if (element) {
    const bodyRect = document.body.getBoundingClientRect().top;
    const elementRect = element.getBoundingClientRect().top;
    const elementPosition = elementRect - bodyRect;
    const offsetPosition = elementPosition - offset;

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth",
    });
  }

  // Ensure URL remains clean without #heads or any anchor hash
  if (window.location.hash) {
    window.history.replaceState(null, "", window.location.pathname + window.location.search);
  }
}

/**
 * Strips any residual hash from URL and scrolls to section if found.
 */
export function initCleanUrl(): void {
  if (typeof window === "undefined") return;

  if (window.location.hash) {
    const targetId = window.location.hash.replace(/^#/, "");
    // Clean URL bar immediately
    window.history.replaceState(null, "", window.location.pathname + window.location.search);

    // Scroll gracefully if element exists
    setTimeout(() => {
      scrollToSection(targetId);
    }, 150);
  }

  // Global listener to prevent any stray hash from lingering in address bar
  window.addEventListener("hashchange", () => {
    if (window.location.hash) {
      const targetId = window.location.hash.replace(/^#/, "");
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
      scrollToSection(targetId);
    }
  });
}
