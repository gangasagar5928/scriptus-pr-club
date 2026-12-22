(() => {
  const NAVBAR_OFFSET = 80;

  function scrollToSection(id) {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - NAVBAR_OFFSET;
    window.scrollTo({ top, behavior: "smooth" });
    if (window.location.hash) {
      history.replaceState(null, "", window.location.pathname);
    }
  }

  // Clean hash on initial load (after optional smooth scroll)
  if (window.location.hash) {
    const targetId = window.location.hash.slice(1);
    setTimeout(() => scrollToSection(targetId), 40);
  }

  // Header scroll backdrop intensity
  const header = document.getElementById("site-header");
  if (header) {
    const onScroll = () => {
      if (window.scrollY > 16) {
        header.classList.remove("bg-[#161513]/80", "border-[#efe9de]/[0.04]");
        header.classList.add("bg-[#161513]/95", "border-[#efe9de]/[0.08]");
      } else {
        header.classList.add("bg-[#161513]/80", "border-[#efe9de]/[0.04]");
        header.classList.remove("bg-[#161513]/95", "border-[#efe9de]/[0.08]");
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // Mobile menu toggle
  const menuBtn = document.getElementById("mobile-menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const iconOpen = document.getElementById("mobile-icon-open");
  const iconClose = document.getElementById("mobile-icon-close");
  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener("click", () => {
      const hidden = mobileDrawer.classList.toggle("hidden");
      if (iconOpen && iconClose) {
        iconOpen.classList.toggle("hidden", !hidden);
        iconClose.classList.toggle("hidden", hidden);
      }
    });
  }

  // Smooth section navigation buttons
  document.querySelectorAll("[data-scroll-target]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-scroll-target");
      if (!target) return;
      if (mobileDrawer) mobileDrawer.classList.add("hidden");
      if (iconOpen && iconClose) {
        iconOpen.classList.remove("hidden");
        iconClose.classList.add("hidden");
      }
      if (window.location.pathname !== "/") {
        window.location.href = `/#${target}`;
        return;
      }
      scrollToSection(target);
    });
  });

  // Back to top button
  const topBtn = document.getElementById("back-to-top");
  if (topBtn) {
    topBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Responsibility protocol modal
  const modal = document.getElementById("protocol-modal");
  const modalTitle = document.getElementById("protocol-modal-title");
  const modalIcon = document.getElementById("protocol-modal-icon");
  const modalOverview = document.getElementById("protocol-modal-overview");
  const modalDuties = document.getElementById("protocol-modal-duties");
  const modalStakeholders = document.getElementById("protocol-modal-stakeholders");
  const modalDeliverables = document.getElementById("protocol-modal-deliverables");

  const closeModal = () => {
    if (!modal) return;
    modal.classList.add("hidden");
    document.body.style.overflow = "";
  };

  if (modal) {
    document.querySelectorAll("[data-resp-trigger]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const raw = btn.getAttribute("data-resp-json");
        if (!raw) return;
        const item = JSON.parse(raw);
        if (modalTitle) modalTitle.textContent = item.title || "";
        if (modalOverview) modalOverview.textContent = item.overview || "";
        if (modalIcon) {
          const iconSrc = btn.querySelector("[data-resp-icon]");
          modalIcon.innerHTML = iconSrc ? iconSrc.innerHTML : "";
        }
        if (modalDuties) {
          modalDuties.innerHTML = "";
          (item.duties || []).forEach((duty) => {
            const li = document.createElement("li");
            li.className =
              "flex items-start gap-3 text-[14px] text-[#aaa398] bg-[#161513] p-3 rounded-lg border border-[#efe9de]/[0.06]";
            li.innerHTML =
              '<svg class="w-4 h-4 text-[#d8b96a] shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>';
            const span = document.createElement("span");
            span.className = "leading-[1.55]";
            span.textContent = duty;
            li.appendChild(span);
            modalDuties.appendChild(li);
          });
        }
        if (modalStakeholders) {
          modalStakeholders.innerHTML = "";
          (item.stakeholders || []).forEach((s) => {
            const tag = document.createElement("span");
            tag.className =
              "px-2.5 py-1 rounded-md text-[12px] bg-[#262421] border border-[#efe9de]/[0.08] text-[#efe9de]";
            tag.textContent = s;
            modalStakeholders.appendChild(tag);
          });
        }
        if (modalDeliverables) {
          modalDeliverables.innerHTML = "";
          (item.deliverables || []).forEach((d) => {
            const tag = document.createElement("span");
            tag.className =
              "px-2.5 py-1 rounded-md text-[12px] bg-[#262421] border border-[#c9a449]/30 text-[#d8b96a]";
            tag.textContent = d;
            modalDeliverables.appendChild(tag);
          });
        }
        modal.classList.remove("hidden");
        document.body.style.overflow = "hidden";
      });
    });

    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    document.querySelectorAll("[data-modal-close]").forEach((el) => {
      el.addEventListener("click", closeModal);
    });
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.classList.contains("hidden")) {
        closeModal();
      }
    });
  }

  // Coordinator live search filter
  const searchInput = document.getElementById("coord-search");
  const coordCards = Array.from(document.querySelectorAll("[data-coord-card]"));
  const emptyState = document.getElementById("coord-empty");
  const emptyTerm = document.getElementById("coord-empty-term");
  if (searchInput && coordCards.length > 0) {
    searchInput.addEventListener("input", () => {
      const q = searchInput.value.toLowerCase().trim();
      let visible = 0;
      coordCards.forEach((card) => {
        const haystack = card.getAttribute("data-search") || "";
        const match = !q || haystack.includes(q);
        card.classList.toggle("hidden", !match);
        if (match) visible += 1;
      });
      if (emptyState) {
        emptyState.classList.toggle("hidden", visible > 0);
        if (emptyTerm) emptyTerm.textContent = searchInput.value;
      }
    });
  }
})();
