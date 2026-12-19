// DREVIA WEBSITE INTERACTIONS
// This URL is the Make Custom Webhook URL supplied for Drevia.
const DREVIA_MAKE_WEBHOOK = "https://hook.us2.make.com/dhkhkftgcdrjpjffog6i1yhw9ttyzyok";

document.addEventListener("DOMContentLoaded", () => {
  console.info("Drevia website script loaded.");

  // Mobile navigation
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation");
    }));
  }

  // Current copyright year
  document.querySelectorAll("[data-year]").forEach(el => {
    el.textContent = new Date().getFullYear();
  });

  // Contact form → Make Custom Webhook
  const form = document.getElementById("contact-form");
  if (!form) return;
  const submit = form.querySelector('button[type="submit"]');
  const note = document.getElementById("form-note");

  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const originalText = submit ? submit.textContent : "Send inquiry";
    if (submit) { submit.disabled = true; submit.textContent = "Sending..."; }
    if (note) { note.className = "form-note"; note.textContent = "Sending your inquiry..."; }

    const fields = new FormData(form);
    const payload = new URLSearchParams({
      name: String(fields.get("name") || "").trim(),
      business: String(fields.get("business") || "").trim(),
      email: String(fields.get("email") || "").trim(),
      phone: String(fields.get("phone") || "").trim(),
      type: String(fields.get("type") || ""),
      message: String(fields.get("message") || "").trim(),
      consent: fields.get("consent") ? "Yes" : "No",
      source: "Drevia website",
      submitted_at: new Date().toISOString()
    });

    try {
      console.info("Drevia: posting contact inquiry to Make.");
      // no-cors permits a simple cross-origin form POST. The response is opaque,
      // so the browser cannot confirm Make's downstream Airtable/Telegram actions.
      await fetch(DREVIA_MAKE_WEBHOOK, {
        method: "POST",
        mode: "no-cors",
        body: payload
      });
      form.reset();
      if (note) {
        note.className = "form-note success";
        note.textContent = "Your inquiry has been sent. If you need a direct reply, email dreviahq@gmail.com.";
      }
      if (submit) { submit.disabled = false; submit.textContent = "Inquiry sent ✓"; }
      console.info("Drevia: browser sent the webhook request. Verify the bundle in Make.");
    } catch (error) {
      console.error("Drevia: webhook network request failed.", error);
      if (note) {
        note.className = "form-note error";
        note.textContent = "We couldn't send your inquiry. Please email dreviahq@gmail.com or call (970) 307-2514.";
      }
      if (submit) { submit.disabled = false; submit.textContent = originalText; }
    }
  });
});
