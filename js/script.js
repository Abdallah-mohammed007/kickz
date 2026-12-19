/* ==========================================================================
   KICKZ - Main JavaScript File
   Handles five simple interactions:
   1. Light / Dark theme toggle (saved in localStorage)
   2. Mobile navigation menu toggle
   3. Sneaker details modal (Home & Collection pages)
   4. Contact form validation and confirmation message (Contact page)
   5. Automatic current year in the footer
   ========================================================================== */

// Apply saved theme immediately so the preference persists across pages
const THEME_STORAGE_KEY = "kickz-theme";
const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);

if (savedTheme === "dark") {
  document.documentElement.setAttribute("data-theme", "dark");
}

// Wait until the HTML document has fully loaded before wiring events
document.addEventListener("DOMContentLoaded", () => {
  /* ------------------------------------------------------------------------
     1. Light / Dark Theme Toggle
     Toggles data-theme="dark" on <html> and saves the choice in localStorage.
     ------------------------------------------------------------------------ */
  const themeToggleButton = document.getElementById("theme-toggle");

  // Keep button accessibility attributes in sync with the active theme
  const updateThemeButtonState = (isDark) => {
    if (!themeToggleButton) return;
    themeToggleButton.setAttribute("aria-pressed", String(isDark));
    themeToggleButton.setAttribute(
      "aria-label",
      isDark ? "Switch to light mode" : "Switch to dark mode"
    );
  };

  updateThemeButtonState(
    document.documentElement.getAttribute("data-theme") === "dark"
  );

  if (themeToggleButton) {
    themeToggleButton.addEventListener("click", () => {
      const isCurrentlyDark =
        document.documentElement.getAttribute("data-theme") === "dark";
      const nextTheme = isCurrentlyDark ? "light" : "dark";

      if (nextTheme === "dark") {
        document.documentElement.setAttribute("data-theme", "dark");
      } else {
        document.documentElement.removeAttribute("data-theme");
      }

      localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
      updateThemeButtonState(nextTheme === "dark");
    });
  }

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Menu Toggle
     ------------------------------------------------------------------------ */
  const menuToggleButton = document.getElementById("menu-toggle");
  const mainNavigation = document.getElementById("main-nav");

  if (menuToggleButton && mainNavigation) {
    menuToggleButton.addEventListener("click", () => {
      const isOpen = mainNavigation.classList.toggle("open");
      menuToggleButton.setAttribute("aria-expanded", String(isOpen));
    });
  }

  /* ------------------------------------------------------------------------
     3. Sneaker Details Modal
     Reads information stored in each card's data-* attributes.
     ------------------------------------------------------------------------ */
  const modalOverlay = document.getElementById("sneaker-modal");
  const modalCloseButton = document.getElementById("modal-close");
  const detailButtons = document.querySelectorAll(".details-button");

  if (modalOverlay && detailButtons.length > 0) {
    const modalImage = document.getElementById("modal-image");
    const modalCategory = document.getElementById("modal-category");
    const modalTitle = document.getElementById("modal-title");
    const modalPrice = document.getElementById("modal-price");
    const modalDescription = document.getElementById("modal-description");
    const modalColorway = document.getElementById("modal-colorway");
    const modalYear = document.getElementById("modal-year");

    // Open the modal and fill it with the clicked sneaker's data
    detailButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const card = button.closest(".sneaker-card");
        if (!card) return;

        modalImage.src = card.dataset.image;
        modalImage.alt = card.dataset.name;
        modalCategory.textContent = card.dataset.category;
        modalTitle.textContent = card.dataset.name;
        modalPrice.textContent = card.dataset.price;
        modalDescription.textContent = card.dataset.description;
        modalColorway.textContent = card.dataset.colorway;
        modalYear.textContent = card.dataset.year;

        modalOverlay.classList.add("open");
      });
    });

    // Helper function to close the modal
    const closeModal = () => {
      modalOverlay.classList.remove("open");
    };

    // Close when clicking the X button
    if (modalCloseButton) {
      modalCloseButton.addEventListener("click", closeModal);
    }

    // Close when clicking the dark backdrop outside the dialog box
    modalOverlay.addEventListener("click", (event) => {
      if (event.target === modalOverlay) {
        closeModal();
      }
    });

    // Close when pressing the Escape key
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && modalOverlay.classList.contains("open")) {
        closeModal();
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Contact Form Validation
     Checks required fields and shows a clear message without reloading.
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById("contact-form");
  const formFeedback = document.getElementById("form-feedback");

  if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", (event) => {
      // Stop the browser from refreshing the page (no backend server)
      event.preventDefault();

      const fullName = document.getElementById("full-name").value.trim();
      const emailAddress = document.getElementById("email-address").value.trim();
      const messageText = document.getElementById("message").value.trim();

      // Simple check for a valid email shape (name@domain.com)
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (fullName === "" || emailAddress === "" || messageText === "") {
        formFeedback.textContent = "Please fill in your name, email address, and message.";
        formFeedback.className = "form-feedback error";
        return;
      }

      if (!emailPattern.test(emailAddress)) {
        formFeedback.textContent = "Please enter a valid email address.";
        formFeedback.className = "form-feedback error";
        return;
      }

      // Show success message and clear the form inputs
      formFeedback.textContent = `Thank you, ${fullName}. Your message has been received (demo form).`;
      formFeedback.className = "form-feedback success";
      contactForm.reset();
    });
  }

  /* ------------------------------------------------------------------------
     5. Automatic Copyright Year in Footer
     ------------------------------------------------------------------------ */
  const yearElement = document.getElementById("current-year");
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
});
