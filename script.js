
// DREVIA WEBSITE INTERACTIONS
document.addEventListener("DOMContentLoaded", () => {
  const WEBHOOK_URL =
    "https://hook.us2.make.com/dhkhkftgcdrjpjffog6i1yhw9ttyzyok";

  console.log("Drevia script loaded.");

  // Mobile navigation
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label",
        isOpen ? "Close navigation" : "Open navigation");
    });

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open navigation");
      });
    });
  }

  // Copyright year
  document.querySelectorAll("[data-year]").forEach(el => {
    el.textContent = new Date().getFullYear();
  });

  // Contact form → Make
  const form = document.getElementById("contact-form");

  if (!form) {
    console.error("Drevia: contact form not found.");
    return;
  }

  console.log("Drevia contact form found.");

  const submitButton = form.querySelector('[type="submit"]');
  const note = document.getElementById("form-note");

  form.addEventListener("submit", async event => {
    event.preventDefault();

    if (!form.reportValidity()) return;

    console.log("Drevia: form submission started.");

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "Sending...";
    }

    if (note) note.textContent = "Sending your inquiry...";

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
      console.log("Drevia: sending request to Make.");

      const response = await fetch(WEBHOOK_URL, {
        method: "POST",
        body: payload
      });

      console.log("Make response status:", response.status);

      if (!response.ok) {
        throw new Error("Make returned HTTP " + response.status);
      }

      form.reset();

      if (note) {
        note.textContent =
          "Thank you! Your inquiry has been received.";
      }

      if (submitButton) {
        submitButton.textContent = "Inquiry submitted ✓";
      }

    } catch (error) {
      console.error("Drevia submission error:", error);

      if (note) {
        note.textContent =
          "Submission failed. Please email dreviahq@gmail.com.";
      }

      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = "Try again";
      }
    }
  });
});
