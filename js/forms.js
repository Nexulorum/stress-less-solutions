/* =========================================================
   CORE JS — Forms Utility
   Used for:
   - contact forms
   - intake forms
   - booking forms
========================================================= */

document.querySelectorAll("[data-form]").forEach((form) => {
  const message =
    form.querySelector("[data-form-message]");

  form.addEventListener("submit", (event) => {

    let valid = true;

    form
      .querySelectorAll("[data-required]")
      .forEach((field) => {

        field.classList.remove("is-error");

        if (!field.value.trim()) {
          valid = false;
          field.classList.add("is-error");
        }

      });

    form
      .querySelectorAll("[data-email]")
      .forEach((field) => {

        const emailPattern =
          /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (
          field.value.trim() &&
          !emailPattern.test(field.value)
        ) {

          valid = false;
          field.classList.add("is-error");
        }

      });

    if (!valid) {

      event.preventDefault();

      if (message) {
        message.textContent =
          "Please complete all required fields.";
      }

      return;
    }

    if (message) {

      message.textContent =
        "Form looks good.";

    }

  });

});