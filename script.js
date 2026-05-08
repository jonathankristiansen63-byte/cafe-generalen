const navToggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector("[data-nav]");

navToggle?.addEventListener("click", () => {
  const isOpen = nav?.classList.toggle("is-open") ?? false;
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".site-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    nav?.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
  });
});

const tabs = document.querySelectorAll("[data-tab]");
const panels = document.querySelectorAll("[data-tab-panel]");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.getAttribute("data-tab");

    tabs.forEach((item) => {
      const active = item === tab;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-selected", String(active));
    });

    panels.forEach((panel) => {
      panel.classList.toggle("hidden", panel.getAttribute("data-tab-panel") !== target);
    });
  });
});

const filters = document.querySelectorAll("[data-filter]");
const events = document.querySelectorAll("[data-type]");

filters.forEach((filter) => {
  filter.addEventListener("click", () => {
    const target = filter.getAttribute("data-filter");

    filters.forEach((item) => item.classList.toggle("is-active", item === filter));
    events.forEach((event) => {
      event.classList.toggle("hidden", target !== "all" && event.getAttribute("data-type") !== target);
    });
  });
});

if (window.lucide) {
  window.lucide.createIcons();
}
