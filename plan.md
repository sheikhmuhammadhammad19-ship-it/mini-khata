# plan.md: HOW we will build it

## How the app is built
- Plain HTML, CSS and JavaScript only. No install, no build step, no server and no login.
- `index.html` is the page. It loads `logic.js` first, then `ui.js`, with normal `<script src="...">` tags, not modules.
- `logic.js` holds the rules and the khata data. It never touches the page or `localStorage`.
- `ui.js` reads the forms and buttons, calls the logic functions, shows customers, balances and refusal messages, and handles browser storage.
- `localStorage` keeps the data in the browser so R7 holds after a refresh. Data stays on that browser and device.

## Files
- `index.html` – page structure and CSS; customer, udhaar and payment forms; customer list and message area; script tags.
- `logic.js` – rules and data: `createKhata`, `addCustomer`, `addUdhaar`, `addPayment`, `getBalance`, `getData`.
- `ui.js` – page wiring: form handlers, rendering customers and balances, showing errors, saving and loading `localStorage`.
- `tests.html` – given test page; do not change.
- `tests.js` – given tests T1–T8; do not change them.
- `test-tool.js` – given test helpers; do not change.

## Data
- The saved data has this shape:

```js
{
  customers: [
    {
      name: "Ahmed",
      phone: "0300-1",
      limit: 5000,
      udhaar: [{ amount: 1500, date: "2026-12-01" }],
      payments: [{ amount: 500, date: "2026-12-02" }]
    }
  ]
}
```

- Balances are not saved separately. `getBalance` calculates each one from that customer's udhaar and payments.
- `getData()` returns the data above. `ui.js` saves it as JSON in `localStorage` under the key `miniKhata`.
- On page load, `ui.js` reads the key, parses the JSON and calls `createKhata(savedData)`. If there is no saved data, it calls `createKhata()`.
- `ui.js` saves only after an accepted add. A refused action changes nothing and is not saved.

## Functions
- `createKhata(savedData)` creates the khata and loads saved customers when `savedData` is given.
- `addCustomer({ name, phone, limit })` checks R1, adds the customer and returns `{ ok: true }` or `{ ok: false, error }`.
- `addUdhaar(phone, amount, date)` checks R2 and R4, records udhaar and returns the same result shape.
- `addPayment(phone, amount, date)` checks R2 and R5, records the payment and returns the same result shape.
- `getBalance(phone)` returns that customer's total udhaar minus total payments.
- `getData()` returns the customers, udhaar and payments to save.

| Rule | Function / file | What it does | Tests |
|---|---|---|---|
| R1 | `addCustomer` in `logic.js` | Requires name, phone, whole-rupee limit above 0 and a unique phone. | T3 |
| R2 | `addUdhaar`, `addPayment` in `logic.js` | Accept only whole-rupee amounts above 0. | T4 |
| R3 | `getBalance` in `logic.js` | Adds up that customer's udhaar, subtracts payments, and keeps each customer separate. | T1, T2, T8 |
| R4 | `addUdhaar` in `logic.js` | Accepts when balance + amount is at or below the limit. | T5, T6 |
| R5 | `addPayment` in `logic.js` | Accepts only when amount is at or below the balance. | T7 |
| R6 | All three `add*` functions in `logic.js` plus `ui.js` | Checks first, changes nothing on refusal, returns an error, and the page shows it. | T6 checks the returned error and unchanged data only. |
| R7 | `ui.js` with `getData()` and `createKhata(savedData)` | Saves accepted changes and loads them before showing the page. | No automated test; check by refreshing. |

## How we will test
- Open `tests.html` and check that all eight given tests pass without changing `tests.html`, `tests.js` or `test-tool.js`.

| Test | Rule(s) | Function / file |
|---|---|---|
| T1 | R3 | `addUdhaar`, `getBalance` in `logic.js` |
| T2 | R3 | `addUdhaar`, `addPayment`, `getBalance` in `logic.js` |
| T3 | R1 | `addCustomer` in `logic.js` |
| T4 | R2 | `addUdhaar`, `getBalance` in `logic.js` |
| T5 | R4 | `addUdhaar`, `getBalance` in `logic.js` |
| T6 | R4, R6 | `addUdhaar`, `getBalance` in `logic.js` |
| T7 | R5 | `addPayment`, `getBalance` in `logic.js` |
| T8 | R3 | `addCustomer`, `addUdhaar`, `getBalance` in `logic.js` |

- Check by hand in `index.html`: add a customer, add udhaar, record a payment, and see every customer's balance update.
- Check refused actions: duplicate phone, amount 0 or negative, udhaar above the limit, and payment above the balance. Each must show a clear message and leave the list and balances unchanged.
- Check R7 by adding data, refreshing the browser, and confirming the customers, udhaar, payments and balances are still there.
