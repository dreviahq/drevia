
// DREVIA WEBSITE INTERACTIONS
document.addEventListener("DOMContentLoaded", () => {
  const WEBHOOK_URL =
    "https://hook.us2.make.com/dhkhkftgcdrjpjffog6i1yhw9ttyzyok";

  // Mobile navigation
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
      );
    });

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open navigation");
      });
    });
  }

  // Automatic copyright year
  document.querySelectorAll("[data-year]").forEach(el => {
    el.textContent = new Date().getFullYear();
  });

  // Contact form → Make webhook
  const form = document.getElementById("contact-form");

  if (form) {
    const submitButton = form.querySelector('[type="submit"]');
    const note = document.getElementById("form-note");

    if (note) note.setAttribute("aria-live", "polite");

    form.addEventListener("submit", async event => {
      event.preventDefault();

      if (!form.reportValidity()) return;

      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = "Sending...";
      }

      if (note) {
        note.textContent = "Submitting your inquiry securely...";
      }

      const data = new FormData(form);

      const payload = new URLSearchParams({
        name: data.get("name")?.trim() || "",
        business: data.get("business")?.trim() || "",
        email: data.get("email")?.trim() || "",
        phone: data.get("phone")?.trim() || "",
        type: data.get("type") || "",
        message: data.get("message")?.trim() || "",
        consent: data.get("consent") ? "Yes" : "No"
      });

      try {
        const response = await fetch(WEBHOOK_URL, {
          method: "POST",
          body: payload
        });

        if (!response.ok) {
          throw new Error("Submission failed");
        }

        form.reset();

        if (note) {
          note.textContent =
            "Thank you! Your inquiry has been received. Drevia will be in touch soon.";
        }

        if (submitButton) {
          submitButton.textContent = "Inquiry submitted ✓";
        }

      } catch (error) {
        console.error("Drevia form submission error:", error);

        if (note) {
          note.textContent =
            "We couldn't submit your inquiry. Please try again or email dreviahq@gmail.com.";
        }

        if (submitButton) {
          submitButton.disabled = false;
          submitButton.innerHTML =
            'Submit inquiry <span aria-hidden="true">↗</span>';
        }
      }
    });
  }
});
