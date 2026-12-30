/* =========================================================
   REWAVINA — DONATIONS (PAYSTACK INLINE CHECKOUT)

   IMPORTANT — WHAT THIS CODE CAN AND CANNOT PROVE

   This is a static website with no server, so it can open
   Paystack's checkout and hear back from it, but it cannot
   independently verify a payment. The messages shown to donors
   are a courtesy, NOT proof of payment. The Paystack Dashboard
   is the only record to rely on. See README.md.
========================================================= */

import {
    PAYSTACK_PUBLIC_KEY,
    DONATION_CURRENCY,
    MIN_DONATION,
} from "./config.js";

import {
    checkEmail,
    checkText,
    clearStatus,
    setButtonLoading,
    setFieldError,
    showStatus,
    validateFields,
} from "./forms.js";


const PAYSTACK_SCRIPT = "https://js.paystack.co/v2/inline.js";

const SCRIPT_TIMEOUT = 20000;

const SLOW_CONNECTION_NOTICE = 12000;


/* =========================================================
   LOAD PAYSTACK

   The official script is loaded when a donor first uses the
   form, so other visitors never download it. A failed load
   can be retried by pressing Donate again.
========================================================= */

let paystackLoader = null;

function loadPaystack() {

    if (paystackLoader) {
        return paystackLoader;
    }

    paystackLoader = new Promise((resolve, reject) => {

        const script = document.createElement("script");

        const fail = () => {

            clearTimeout(timer);

            script.remove();

            paystackLoader = null;

            reject(new Error("Paystack could not be loaded"));

        };

        const timer = setTimeout(fail, SCRIPT_TIMEOUT);

        script.src = PAYSTACK_SCRIPT;

        script.onerror = fail;

        script.onload = () => {

            if (!window.PaystackPop) {
                fail();
                return;
            }

            clearTimeout(timer);

            resolve(new window.PaystackPop());

        };

        document.head.append(script);

    });

    return paystackLoader;

}


/* =========================================================
   SMALL HELPERS
========================================================= */

function formatNaira(amount) {

    return "₦" + Number(amount).toLocaleString("en-NG");

}


/* A fresh reference for every attempt. Paystack accepts only
   letters, numbers and - . = in a reference. */

function createReference() {

    const random = crypto.getRandomValues(new Uint32Array(2));

    const suffix = Array.from(
        random,
        (value) => value.toString(36)
    ).join("");

    return `RWV-${Date.now().toString(36)}-${suffix}`.toUpperCase();

}


/* =========================================================
   DONATION FORM
========================================================= */

const donationForm =
    document.getElementById("donationForm");

if (donationForm) {
    setUpDonationForm();
}


function setUpDonationForm() {

    const amountButtons =
        [...donationForm.querySelectorAll(".amount-btn")];

    const customAmountInput =
        document.getElementById("customAmount");

    const nameInput =
        document.getElementById("donorName");

    const emailInput =
        document.getElementById("donorEmail");

    const selectedAmountDisplay =
        document.getElementById("selectedAmount");

    const donateButton =
        document.getElementById("donateButton");

    const status =
        document.getElementById("donationStatus");


    let presetAmount = 5000;

    let isProcessing = false;


    /* -----------------------------------------------------
       AMOUNT
    ----------------------------------------------------- */

    /* A half-typed number such as "5e" reads as an empty value,
       so badInput tells "nothing entered" from "not a number". */

    function isUsingCustomAmount() {

        return (
            customAmountInput.value !== "" ||
            customAmountInput.validity.badInput
        );

    }


    function checkCustomAmount() {

        if (!isUsingCustomAmount()) {
            return "";
        }

        const amount = Number(customAmountInput.value);

        if (
            customAmountInput.validity.badInput ||
            !Number.isSafeInteger(amount * 100)
        ) {
            return "Please enter a valid amount.";
        }

        if (amount < MIN_DONATION) {
            return `The minimum donation is ${formatNaira(MIN_DONATION)}.`;
        }

        if (!Number.isInteger(amount)) {
            return "Please enter a whole Naira amount, without kobo.";
        }

        return "";

    }


    /* The amount to charge, or null when it is not valid */

    function getDonationAmount() {

        if (!isUsingCustomAmount()) {
            return presetAmount;
        }

        return checkCustomAmount()
            ? null
            : Number(customAmountInput.value);

    }


    /* What is displayed is always what will be charged */

    function renderAmount() {

        const usingCustom = isUsingCustomAmount();

        amountButtons.forEach((button) => {

            const isSelected =
                !usingCustom &&
                Number(button.dataset.amount) === presetAmount;

            button.classList.toggle("active", isSelected);

            button.setAttribute("aria-pressed", String(isSelected));

        });

        const amount = getDonationAmount();

        selectedAmountDisplay.textContent =
            amount === null ? "—" : formatNaira(amount);

    }


    amountButtons.forEach((button) => {

        button.addEventListener("click", () => {

            presetAmount = Number(button.dataset.amount);

            customAmountInput.value = "";

            setFieldError(customAmountInput, "");

            renderAmount();

        });

    });


    customAmountInput.addEventListener("input", () => {

        setFieldError(customAmountInput, "");

        renderAmount();

    });


    /* Say what is wrong when the donor leaves the field */

    customAmountInput.addEventListener("change", () => {
        setFieldError(customAmountInput, checkCustomAmount());
    });


    /* Scrolling the page must never change the amount */

    customAmountInput.addEventListener("wheel", () => {
        customAmountInput.blur();
    }, { passive: true });


    [nameInput, emailInput].forEach((input) => {
        input.addEventListener("input", () => setFieldError(input, ""));
    });


    renderAmount();


    /* -----------------------------------------------------
       PAYMENT
    ----------------------------------------------------- */

    /* Start fetching Paystack early so checkout opens faster */

    donationForm.addEventListener("focusin", () => {
        loadPaystack().catch(() => {});
    }, { once: true });


    function setProcessing(processing) {

        isProcessing = processing;

        setButtonLoading(
            donateButton,
            processing,
            "Opening secure checkout…"
        );

    }


    function finish(type, message) {

        setProcessing(false);

        showStatus(status, type, message);

        status.focus();

    }


    donationForm.addEventListener("submit", async (event) => {

        event.preventDefault();


        /* Ignore repeated clicks while a payment is in progress */

        if (isProcessing) {
            return;
        }

        clearStatus(status);

        const isValid = validateFields([
            [customAmountInput, checkCustomAmount],
            [nameInput, (field) =>
                checkText(field, "Please enter your full name.")],
            [emailInput, checkEmail],
        ]);

        if (!isValid) {
            return;
        }


        const amount = getDonationAmount();

        const name = nameInput.value.trim().replace(/\s+/g, " ");

        const email = emailInput.value.trim();

        const reference = createReference();

        const [firstName, ...otherNames] = name.split(" ");


        setProcessing(true);

        const slowNotice = setTimeout(() => {
            showStatus(
                status,
                "info",
                "Still connecting to Paystack. Please keep this page open."
            );
        }, SLOW_CONNECTION_NOTICE);


        let paystack;

        try {

            paystack = await loadPaystack();

        } catch {

            clearTimeout(slowNotice);

            finish(
                "error",
                "We could not reach Paystack. Please check your internet connection, turn off any ad blocker for this page and try again. You have not been charged."
            );

            return;

        }


        try {

            await paystack.checkout({

                key: PAYSTACK_PUBLIC_KEY,
                email,
                firstName,
                lastName: otherNames.join(" "),

                /* Paystack expects kobo: ₦1 = 100 kobo */
                amount: amount * 100,

                currency: DONATION_CURRENCY,
                reference,

                /* Shown next to the payment on the dashboard */
                metadata: {
                    custom_fields: [
                        {
                            display_name: "Donor name",
                            variable_name: "donor_name",
                            value: name,
                        },
                        {
                            display_name: "Payment for",
                            variable_name: "payment_for",
                            value: "Website donation",
                        },
                    ],
                },


                onSuccess: (response) => {

                    const paidReference =
                        response?.reference || reference;

                    if (response?.status && response.status !== "success") {

                        finish(
                            "info",
                            `Thank you, ${firstName}. Paystack is still confirming your ${formatNaira(amount)} donation, so please do not pay again. Your reference is ${paidReference}.`
                        );

                        return;

                    }

                    donationForm.reset();

                    renderAmount();

                    finish(
                        "success",
                        `Thank you, ${firstName}! Paystack has reported your ${formatNaira(amount)} donation as successful. Please keep your reference: ${paidReference}. If you do not receive a receipt by email, contact us with this reference.`
                    );

                },


                onCancel: () => {

                    finish(
                        "info",
                        `Checkout was closed before the donation was completed. You can try again whenever you are ready. If money has already left your account, please do not pay again. Contact us with this reference: ${reference}.`
                    );

                },


                /* A bank transfer was sent but has not arrived yet.
                   Paystack calls onCancel first, then this. */

                onBankTransferConfirmationPending: () => {

                    finish(
                        "info",
                        `Thank you, ${firstName}. Paystack is waiting for your bank transfer to arrive, so please do not pay again. Your reference is ${reference}.`
                    );

                },

            });

            clearTimeout(slowNotice);

            clearStatus(status);

        } catch (error) {

            /* Checkout never opened, so no payment was taken */

            clearTimeout(slowNotice);

            console.error("Paystack checkout could not start:", error);

            finish(
                "error",
                "We could not start the payment. Please check your details and internet connection, then try again. You have not been charged."
            );

        }

    });

}
