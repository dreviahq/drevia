// DREVIA site interactions
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open navigation");
      });
    });
  }

  document.querySelectorAll("[data-year]").forEach(el => {
    el.textContent = new Date().getFullYear();
  });

  const form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (!form.reportValidity()) return;

      // Replace this placeholder with your real business inbox before launch.
      const recipient = "dreviahq@gmail.com";
      const data = new FormData(form);
      const subject = encodeURIComponent(`Website inquiry from ${data.get("business")}`);
      const body = encodeURIComponent(
`New Drevia website inquiry

Name: ${data.get("name")}
Business: ${data.get("business")}
Email: ${data.get("email")}
Phone: ${data.get("phone") || "Not provided"}
Business type: ${data.get("type")}

What they want to improve:
${data.get("message")}

Contact permission: They agreed to be contacted about this inquiry.`
      );

      window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
      const note = document.getElementById("form-note");
      if (note) note.textContent = "Your email app should open with the inquiry prepared. Review it and press Send. If it does not open, email hello@drevia.com directly.";
    });
  }
});
