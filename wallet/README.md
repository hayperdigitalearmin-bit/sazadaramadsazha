# Wallet & Payment Routing Standard

## Requested destination
The project owner requested this destination for payment-related handoff:
- https://www.daramadsaza.ing.ng

## Current safety status
This URL is recorded as the requested destination, but it has not been verified as a live payment checkout endpoint or payment processor. Do not treat a general information/payment-instructions page as proof that funds were collected. Do not route a customer's final payment button to it until its checkout flow, supported currencies, merchant eligibility, order reference, payment confirmation and refund path are verified.

## Required payment flow
1. Calculate the order total on the server from the selected products/services.
2. Show the final amount, currency, scope and order reference to the customer.
3. Create a unique payment/invoice reference with the verified payment provider.
4. Redirect to the provider's hosted checkout URL (or to the owner's destination only if that destination is confirmed to host the actual checkout).
5. Verify payment server-to-server through a signed webhook or provider verification API. Never trust a browser redirect as proof of payment.
6. Make order settlement idempotent; prevent duplicate payment attempts and double fulfilment.
7. Record status, provider transaction ID, amount, currency, timestamps and refund/dispute state.
8. Keep API secrets in hosting environment variables; never commit secrets or expose them in browser code.

## Merchant eligibility
The merchant profile previously supplied for this project is individual / country IR, with crypto settlement preferred. Provider eligibility must be checked against the real merchant country, residence, legal status and current terms before integration. Do not bypass sanctions, geographic restrictions, identity checks or provider controls.

## Repository-wide standard
Every project repository must keep its own wallet configuration and payment adapter. Never assume that one provider or destination is valid for every project. Non-payment buttons must never use the payment destination.
