# REWAVINA

Website of REWAVINA (Resettlement For Women Affected by Violence in Africa).

It is a static website: three HTML pages (`index.html`, `about.html`, `contact.html`) with plain CSS and JavaScript, bundled by [Vite](https://vite.dev). There is no server and no database.

## Running the website

Node.js 20 or newer is needed.

```bash
npm install        # first time only
npm run dev        # work on the website locally
npm run build      # create the production version in dist/
npm run preview    # view the production version locally
```

Run `npm run build` after every change, including changes to `js/config.js`. The live website is served from `dist/`.

## Settings

Everything the organization may need to change is in [`js/config.js`](js/config.js).

| Setting | What it does |
| --- | --- |
| `PAYSTACK_PUBLIC_KEY` | Paystack account that receives donations. This is the **live** key, so payments are real. |
| `DONATION_CURRENCY` | Currency of donations (`NGN`). |
| `MIN_DONATION` | Smallest donation in Naira. If you change it, also update the "Minimum donation" text in `index.html`. |
| `CONTACT_FORM_ENDPOINT` | Address of the service that delivers contact messages. While it is empty, the form shows the phone numbers and cannot be submitted. |
| `SOCIAL_LINKS` | Addresses of the official social media pages. An icon works only once its address is filled in. |

The email address on the contact page is a placeholder in `contact.html` (search for "Email coming soon").

If the website moves to its own domain, replace `https://rewavina.bolt.host` in the link preview tags at the top of each page.

## Donations

Donations use Paystack's official Inline Checkout (`https://js.paystack.co/v2/inline.js`). The code is in [`js/donation.js`](js/donation.js).

1. The donor chooses or enters an amount and gives their name and email address.
2. The website checks the details and creates a unique reference that starts with `RWV-`.
3. Paystack's checkout opens on top of the page. Card and bank details go to Paystack only.
4. The website shows the donor the result that Paystack reports, together with the reference.

### Never use the secret key here

Only the public key (`pk_live_...`) belongs in this project. Everything in it can be read by any visitor. If a secret key (`sk_live_...`) is ever added to it, replace that key in the Paystack Dashboard immediately.

### The website does not verify payments

Confirming a payment requires the secret key, which can only be kept safely on a server. This website has no server, so:

- The "thank you" message is **not proof of payment**. It repeats what Paystack told the donor's browser, which someone with technical knowledge could fake.
- The website keeps no record of donations and does not notify REWAVINA.
- A donor may pay and close the page, or lose their connection, before seeing any message. The payment can still be valid.
- The amount is set in the donor's browser, so trust the amount in Paystack, not a screenshot.

**The Paystack Dashboard is the only reliable record of donations.**

### Checking donations by hand

Someone at REWAVINA should do this regularly, for example every week:

1. Sign in to the Paystack Dashboard, make sure it is in **live** mode and open **Transactions**.
2. Count only transactions with the status **Success**. Ignore abandoned, failed and pending ones.
3. For each one, record the reference, amount, date and donor. The donor's name appears under "Donor name" and website donations are marked "Website donation".
4. Compare the payouts with the organization's bank statement. Paystack deducts its fees first, so a payout is lower than the total donated.
5. If a donor contacts you, search for their `RWV-` reference. Acknowledge or refund a donation only after finding it in the dashboard with the status **Success**.

Turn on email notifications for payments in the Paystack Dashboard so that REWAVINA hears about each donation, and check that customer receipts are turned on.

Automatic verification would need a small server that uses Paystack's Verify Transaction API or webhooks.

### Testing without real money

Temporarily replace `PAYSTACK_PUBLIC_KEY` with the **test** public key (`pk_test_...`) from the Paystack Dashboard and use Paystack's test cards. Put the live key back and rebuild before publishing.
