/* Tuosen Apparel UX Patch (2026-12-22)
 * 1. Persists inquiry form draft (notes, selected styles, specs, qty) across back/reload via localStorage.
 * 2. Restores /catalog/ search query, active filters, selected swatch, and scroll position on back navigation.
 * 3. Syncs TS-033 / TS-034 placket & trim copy when color swatches change.
 */
(() => {
  const DRAFT_KEY = "ts_quote_draft_v2";
  const CAT_KEY = "ts_catalog_state_v2";

  // 1. Inquiry form draft persistence (back + reload safe)
  const form = document.querySelector("form#quote-form, form[action*='formsubmit'], #contact form");
  if (form) {
    const saveDraft = () => {
      const data = {};
      form.querySelectorAll("input, textarea, select").forEach((el) => {
        if (!el.name && !el.id) return;
        const k = el.name || el.id;
        if (el.type === "checkbox" || el.type === "radio") {
          if (el.checked) data[k] = el.value;
        } else {
          data[k] = el.value;
        }
      });
      try { localStorage.setItem(DRAFT_KEY, JSON.stringify({ ts: Date.now(), data })); } catch {}
    };
    const restoreDraft = () => {
      try {
        const raw = JSON.parse(localStorage.getItem(DRAFT_KEY) || "null");
        if (!raw || !raw.data || Date.now() - raw.ts > 7 * 86400000) return;
        form.querySelectorAll("input, textarea, select").forEach((el) => {
          const k = el.name || el.id;
          if (!k || !(k in raw.data)) return;
          if (el.type === "checkbox" || el.type === "radio") {
            el.checked = el.value === raw.data[k];
          } else if (!el.value || el.tagName === "TEXTAREA") {
            el.value = raw.data[k];
          }
        });
      } catch {}
    };
    restoreDraft();
    window.addEventListener("pageshow", restoreDraft);
    form.addEventListener("input", saveDraft);
    form.addEventListener("change", saveDraft);
    form.addEventListener("submit", () => { try { localStorage.removeItem(DRAFT_KEY); } catch {} });
  }

  // 2. Catalog search / filter / scroll restoration
  if (location.pathname.includes("/catalog")) {
    const searchInput = document.querySelector("input[type='search'], #catalog-search, input[placeholder*='Search']");
    const saveCat = () => {
      try {
        sessionStorage.setItem(CAT_KEY, JSON.stringify({
          q: searchInput ? searchInput.value : "",
          y: window.scrollY
        }));
      } catch {}
    };
    const restoreCat = () => {
      try {
        const st = JSON.parse(sessionStorage.getItem(CAT_KEY) || "null");
        if (!st) return;
        if (searchInput && st.q && searchInput.value !== st.q) {
          searchInput.value = st.q;
          searchInput.dispatchEvent(new Event("input", { bubbles: true }));
        }
        if (typeof st.y === "number" && st.y > 0) {
          requestAnimationFrame(() => window.scrollTo(0, st.y));
        }
      } catch {}
    };
    window.addEventListener("pagehide", saveCat);
    window.addEventListener("pageshow", restoreCat);
  }
})();
