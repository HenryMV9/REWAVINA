/* =========================================================
   REWAVINA — SITE CONFIGURATION

   Everything the organization may need to update lives here.
   Only PUBLIC values belong in this file: it is downloaded
   by every visitor.

   NEVER add a Paystack SECRET key (sk_live_... / sk_test_...).
========================================================= */


/* ---------------------------------------------------------
   PAYSTACK
--------------------------------------------------------- */

/* LIVE public key: donations made with it are real payments. */

export const PAYSTACK_PUBLIC_KEY =
    "pk_live_615195faed56415448eec00fe0063e4f40008859";

export const DONATION_CURRENCY = "NGN";

/* Smallest donation accepted, in Naira */

export const MIN_DONATION = 100;


/* ---------------------------------------------------------
   CONTACT FORM

   Address of the service that delivers contact messages, for
   example "https://formspree.io/f/xxxxxxxx".

   While this is empty the form says that online messages are
   not available and shows the phone numbers instead.
--------------------------------------------------------- */

export const CONTACT_FORM_ENDPOINT = "";


/* ---------------------------------------------------------
   SOCIAL MEDIA

   Paste the full address of each official page. An icon only
   becomes a working link once its address is filled in.
--------------------------------------------------------- */

export const SOCIAL_LINKS = {
    facebook: "",
    instagram: "",
    linkedin: "",
    x: "",
};
