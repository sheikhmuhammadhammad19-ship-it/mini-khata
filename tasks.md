# tasks.md: small steps in order

Each task is sized for 30 minutes or less. Work in order, one task at a time.

- [x] 1 (setup) Create the `index.html` shell with the customer, udhaar and payment forms, customer balance list, message area, and placeholder `logic.js` and `ui.js` loaded with normal script tags. Done when: `index.html` opens with no console errors and all sections are visible.
- [x] 2 (R1, R6, T3) Add the khata data model and `addCustomer` in `logic.js`; check name, phone, whole-rupee limit above 0 and unique phone before adding. Done when: T3 is green, and a refused duplicate phone returns an error and leaves customers unchanged.
- [x] 3 (R3, T1, T8) Add `addUdhaar` and `getBalance` in `logic.js`; store udhaar per customer and calculate each customer's balance separately. Done when: T1 and T8 are green.
- [x] 4 (R2, R4, R6, T4, T5, T6) Add whole-rupee above 0 and limit checks to `addUdhaar`; on refusal return `{ ok: false, error }` before changing any data. Done when: T4, T5 and T6 are green.
- [x] 5 (R2, R3, R5, R6, T2, T7) Add `addPayment` with whole-rupee above 0 and cannot-exceed-balance checks, make `getBalance` subtract payments, and return errors before changing any data. Done when: T2 and T7 are green and all tests T1–T8 stay green.
- [x] 6 (R1, R3, R6) Wire the customer form and customer list in `ui.js`: add a customer on submit, show every customer with their `getBalance`, and show the returned error without changing the list. Done when: a new customer appears on the page, and a duplicate phone shows a message and leaves the list unchanged.
- [x] 7 (R2, R4, R5, R6) Wire the udhaar and payment forms with date fields to `addUdhaar` and `addPayment`, refresh balances after accepted actions, and show errors on refusal without changing balances. Done when: at-limit, over-limit, overpayment and invalid-amount cases behave correctly on the page and every refusal shows a clear message.
- [x] 8 (R7, T1–T8) Add `getData()` and storage wiring in `ui.js`: save after each accepted change under `localStorage` key `miniKhata`, and load it with `createKhata(savedData)` on page start. Done when: all 8 tests T1–T8 are green in `tests.html`, and customers, udhaar, payments and balances are still shown after a browser refresh.
