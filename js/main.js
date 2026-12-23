const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#site-nav");

if (menuButton && navigation) {
  menuButton.hidden = false;
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement && window.matchMedia("(max-width: 600px)").matches) {
      menuButton.setAttribute("aria-expanded", "false");
      navigation.classList.remove("is-open");
    }
  });
}

document.querySelectorAll("[data-current-year]").forEach((year) => {
  year.textContent = String(new Date().getFullYear());
});

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

if (contactForm instanceof HTMLFormElement && formStatus) {
  const fields = [
    { input: contactForm.elements.namedItem("name"), error: document.querySelector("#name-error"), label: "Your name" },
    { input: contactForm.elements.namedItem("email"), error: document.querySelector("#email-error"), label: "Email address" },
    { input: contactForm.elements.namedItem("message"), error: document.querySelector("#message-error"), label: "Your message" }
  ];

  const validateField = ({ input, error, label }) => {
    if (!(input instanceof HTMLInputElement || input instanceof HTMLTextAreaElement) || !(error instanceof HTMLElement)) {
      return false;
    }

    if (input instanceof HTMLInputElement && input.type === "email") {
      input.value = input.value.trim();
    }

    let message = "";
    if (!input.value.trim()) {
      message = `${label} is required.`;
    } else if (input instanceof HTMLInputElement && input.type === "email" && input.validity.typeMismatch) {
      message = "Enter a valid email address, such as name@example.com.";
    }

    error.textContent = message;
    input.setAttribute("aria-invalid", String(Boolean(message)));
    return message === "";
  };

  fields.forEach((field) => {
    if (field.input instanceof HTMLElement) {
      field.input.addEventListener("input", () => {
        validateField(field);
        formStatus.textContent = "";
      });
    }
  });

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const isValid = fields.map(validateField).every(Boolean);
    if (!isValid) {
      formStatus.textContent = "Please correct the highlighted fields.";
      const firstInvalidField = fields.find(({ input }) =>
        input instanceof HTMLElement && input.getAttribute("aria-invalid") === "true"
      );
      if (firstInvalidField && firstInvalidField.input instanceof HTMLElement) {
        firstInvalidField.input.focus();
      }
      return;
    }

    formStatus.textContent = "Your details are valid. This demo does not send or store messages.";
    contactForm.reset();
    fields.forEach(({ input }) => {
      if (input instanceof HTMLElement) input.removeAttribute("aria-invalid");
    });
  });
}
