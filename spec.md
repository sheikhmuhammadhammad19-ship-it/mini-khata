# spec.md: WHAT we are building

## Goal
A simple page for a small shop owner in Karachi to replace the paper khata and reduce mistakes, so the owner can see who owes money and how much.

## Users
The shop owner is the only user. They add customers, record udhaar and payments, and check balances. Customers are records in the khata and do not log in or use the page themselves.

## Features
- Add a customer with a name, phone number and udhaar limit in rupees.
- Add udhaar for a customer, with an amount and date.
- Record a payment from a customer, with an amount and date.
- Show every customer with their current balance.

## Rules
- R1: A customer must have a name, a phone number and a udhaar limit that is a whole number of rupees above 0; two customers cannot have the same phone number.
- R2: Every udhaar and payment must be a whole number of rupees greater than 0.
- R3: A customer's balance is all their udhaar minus all their payments, and each customer has a separate balance.
- R4: New udhaar cannot take a customer's balance above their limit; reaching the limit exactly is allowed.
- R5: A payment cannot be more than the customer's current balance.
- R6: When an action is refused, nothing changes and the page shows a clear message about the refusal.
- R7: Customers, udhaar and payments remain saved after the page is refreshed.

## Not included
- Login.
- Online payment.
- SMS.

## Tests
The eight given tests in `tests.js` stay unchanged. Their rule mapping is:

- R1 → T3: Adding a second customer with the same phone number is refused.
- R2 → T4: Udhaar amounts of 0 and -100 are refused, and the balance stays 0.
- R3 → T1, T2, T8: Udhaar adds to the balance, a payment subtracts from it, and two customers keep separate balances.
- R4 → T5, T6: Udhaar that reaches the limit exactly is accepted, while Rs 1 above the limit is refused.
- R5 → T7: A payment larger than the balance is refused, and the balance stays the same.
- R6 → T6: A refused action returns a non-empty error message and leaves the balance unchanged.
- R7 → No automated test in T1–T8 yet; it needs a manual check by refreshing the page after adding data.

## Change log
- Version 1: First version of the spec for Mini Khata, based on `client-brief.md`.
