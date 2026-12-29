/* =========================================================
   REWAVINA — FORM HELPERS
   Shared by the donation form and the contact form
========================================================= */


const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;


/* ---------------------------------------------------------
   Show an error beneath a field, or clear it when the message
   is empty. The error element's id is the field id + "Error".
--------------------------------------------------------- */

export function setFieldError(field, message) {

    const errorElement =
        document.getElementById(`${field.id}Error`);

    errorElement.textContent = message;

    if (message) {
        field.setAttribute("aria-invalid", "true");
    } else {
        field.removeAttribute("aria-invalid");
    }

}


/* ---------------------------------------------------------
   Returns an error message, or "" when the field is valid.
--------------------------------------------------------- */

export function checkText(field, message) {

    return field.value.trim() ? "" : message;

}

export function checkEmail(field) {

    const email = field.value.trim();

    if (!email) {
        return "Please enter your email address.";
    }

    if (!field.validity.valid || !EMAIL_PATTERN.test(email)) {
        return "Please enter a valid email address, like name@example.com.";
    }

    return "";

}


/* ---------------------------------------------------------
   Validate [field, check] pairs. Shows every error, moves to
   the first one and returns whether everything is valid.
--------------------------------------------------------- */

export function validateFields(rules) {

    let firstInvalid = null;

    rules.forEach(([field, check]) => {

        const message = check(field);

        setFieldError(field, message);

        if (message && !firstInvalid) {
            firstInvalid = field;
        }

    });

    if (firstInvalid) {
        firstInvalid.focus();
    }

    return !firstInvalid;

}


/* ---------------------------------------------------------
   Put a submit button into, or out of, its loading state.
--------------------------------------------------------- */

export function setButtonLoading(button, isLoading, loadingText) {

    if (isLoading) {

        button.dataset.idleHtml = button.innerHTML;

        button.textContent = loadingText;

        const spinner = document.createElement("i");

        spinner.className = "fa-solid fa-spinner fa-spin";

        spinner.setAttribute("aria-hidden", "true");

        button.append(spinner);

    } else if (button.dataset.idleHtml) {

        button.innerHTML = button.dataset.idleHtml;

        delete button.dataset.idleHtml;

    }

    button.disabled = isLoading;

}


/* ---------------------------------------------------------
   Show a result message. "type" is success, error or info.
--------------------------------------------------------- */

export function showStatus(element, type, message) {

    element.dataset.type = type;

    element.textContent = message;

}

export function clearStatus(element) {

    delete element.dataset.type;

    element.textContent = "";

}
