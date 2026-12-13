// Mobile menu + dropdowns. No jQuery needed.
// Add data-accordion to the <nav> to keep dropdowns open when clicking elsewhere.
(() => {
    const nav = document.querySelector(".nav");
    if (!nav) return;

    const toggle = nav.querySelector(".nav__toggle");
    const dropdownToggles = nav.querySelectorAll(".nav__dropdown-toggle");
    const accordion = nav.hasAttribute("data-accordion");

    const setOpen = (button, open) => button.setAttribute("aria-expanded", String(open));
    const isOpen = (button) => button.getAttribute("aria-expanded") === "true";

    const closeDropdowns = (except) => {
        dropdownToggles.forEach((btn) => {
            if (btn !== except) setOpen(btn, false);
        });
    };

    toggle?.addEventListener("click", () => {
        const open = !isOpen(toggle);
        setOpen(toggle, open);
        nav.classList.toggle("is-open", open);
        if (!open) closeDropdowns();
    });

    dropdownToggles.forEach((btn) => {
        btn.addEventListener("click", () => {
            if (!accordion) closeDropdowns(btn);
            setOpen(btn, !isOpen(btn));
        });
    });

    // Close on outside click
    document.addEventListener("click", (event) => {
        if (!accordion && !nav.contains(event.target)) closeDropdowns();
    });

    // Close on Escape and return focus to the button that opened it
    document.addEventListener("keydown", (event) => {
        if (event.key !== "Escape") return;
        const open = [...dropdownToggles].find(isOpen);
        if (open) {
            setOpen(open, false);
            open.focus();
        } else if (toggle && isOpen(toggle)) {
            toggle.click();
            toggle.focus();
        }
    });

    // Reset the mobile menu when the viewport grows past the breakpoint
    matchMedia("(min-width: 56.0625rem)").addEventListener("change", (event) => {
        if (event.matches && toggle) {
            setOpen(toggle, false);
            nav.classList.remove("is-open");
        }
    });
})();
