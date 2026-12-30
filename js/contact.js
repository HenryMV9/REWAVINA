/* =========================================================
   REWAVINA — CONTACT PAGE JAVASCRIPT
========================================================= */

import "./common.js";

import { CONTACT_FORM_ENDPOINT } from "./config.js";

import {
    checkEmail,
    checkText,
    clearStatus,
    setButtonLoading,
    setFieldError,
    showStatus,
    validateFields,
} from "./forms.js";


/* =========================================================
   CONTACT FORM

   Messages are sent to CONTACT_FORM_ENDPOINT (js/config.js).
   Until that is set the form cannot deliver anything, so it
   says so and points visitors to the phone numbers.
========================================================= */

const contactForm =
    document.getElementById("contactForm");

if (contactForm) {
    setUpContactForm();
}


function setUpContactForm() {

    const submitButton =
        contactForm.querySelector(".form-submit");

    const notice =
        document.getElementById("formNotice");

    const unavailableNotice =
        document.getElementById("formUnavailable");

    const [name, email, subject, message] =
        ["name", "email", "subject", "message"].map(
            (id) => document.getElementById(id)
        );


    if (!CONTACT_FORM_ENDPOINT) {

        unavailableNotice.hidden = false;

        submitButton.disabled = true;

        return;

    }


    [name, email, subject, message].forEach((field) => {
        field.addEventListener("input", () => setFieldError(field, ""));
    });


    contactForm.addEventListener("submit", async (event) => {

        event.preventDefault();

        if (submitButton.disabled) {
            return;
        }

        clearStatus(notice);

        const isValid = validateFields([
            [name, (field) =>
                checkText(field, "Please enter your full name.")],
            [email, checkEmail],
            [subject, (field) =>
                checkText(field, "Please enter a subject.")],
            [message, (field) =>
                checkText(field, "Please write your message.")],
        ]);

        if (!isValid) {
            return;
        }


        setButtonLoading(submitButton, true, "Sending…");

        try {

            const response = await fetch(CONTACT_FORM_ENDPOINT, {
                method: "POST",
                headers: { Accept: "application/json" },
                body: new FormData(contactForm),
            });

            if (!response.ok) {
                throw new Error(`Form service replied ${response.status}`);
            }

            contactForm.reset();

            showStatus(
                notice,
                "success",
                "Thank you for reaching out. Your message has been sent."
            );

        } catch (error) {

            console.error("Contact form could not be sent:", error);

            showStatus(
                notice,
                "error",
                "Your message could not be sent. Please try again, or call us on 08038045928 or 07011480620."
            );

        }

        setButtonLoading(submitButton, false);

    });

}
