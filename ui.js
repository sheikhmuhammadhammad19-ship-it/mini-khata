(function () {
  "use strict";

  const STORAGE_KEY = "miniKhata";

  const messageEl = document.getElementById("message");
  const customerForm = document.getElementById("customer-form");
  const customerName = document.getElementById("customer-name");
  const customerPhone = document.getElementById("customer-phone");
  const customerLimit = document.getElementById("customer-limit");
  const udhaarForm = document.getElementById("udhaar-form");
  const udhaarPhone = document.getElementById("udhaar-phone");
  const udhaarAmount = document.getElementById("udhaar-amount");
  const udhaarDate = document.getElementById("udhaar-date");
  const paymentForm = document.getElementById("payment-form");
  const paymentPhone = document.getElementById("payment-phone");
  const paymentAmount = document.getElementById("payment-amount");
  const paymentDate = document.getElementById("payment-date");
  const customerList = document.getElementById("customer-list");

  function showMessage(text, type) {
    messageEl.textContent = text;
    messageEl.classList.remove("error", "success");
    if (type) messageEl.classList.add(type);
    messageEl.setAttribute("role", type === "error" ? "alert" : "status");
  }

  function todayString() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return year + "-" + month + "-" + day;
  }

  function setDefaultDate(input) {
    if (!input.value) input.value = todayString();
  }

  function fieldNumber(input) {
    return input.value === "" ? NaN : Number(input.value);
  }

  function loadKhata() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return createKhata(JSON.parse(raw));
    } catch (error) {
      // Start with an empty khata when saved data cannot be read.
    }
    return createKhata();
  }

  function saveKhata() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(khata.getData()));
      return true;
    } catch (error) {
      return false;
    }
  }

  function showSavedMessage(text, saved) {
    if (saved) {
      showMessage(text, "success");
    } else {
      showMessage(text + " Browser storage is unavailable, so it will not remain after refresh.", "error");
    }
  }

  function formatRupees(value) {
    return value.toLocaleString("en-US");
  }

  function appendCell(row, text) {
    const cell = document.createElement("td");
    cell.textContent = text;
    row.appendChild(cell);
  }

  function renderCustomers() {
    customerList.replaceChildren();
    const customers = khata.getData().customers;

    if (customers.length === 0) {
      const row = document.createElement("tr");
      const cell = document.createElement("td");
      cell.colSpan = 4;
      cell.className = "empty";
      cell.textContent = "No customers yet.";
      row.appendChild(cell);
      customerList.appendChild(row);
      return;
    }

    customers.forEach(function (customer) {
      const row = document.createElement("tr");
      appendCell(row, customer.name);
      appendCell(row, customer.phone);
      appendCell(row, formatRupees(customer.limit));
      appendCell(row, formatRupees(khata.getBalance(customer.phone)));
      customerList.appendChild(row);
    });
  }

  let khata = loadKhata();

  customerForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const result = khata.addCustomer({
      name: customerName.value,
      phone: customerPhone.value,
      limit: fieldNumber(customerLimit)
    });

    if (!result.ok) {
      showMessage(result.error, "error");
      return;
    }

    const saved = saveKhata();
    renderCustomers();
    customerForm.reset();
    showSavedMessage("Customer added.", saved);
  });

  udhaarForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const result = khata.addUdhaar(udhaarPhone.value, fieldNumber(udhaarAmount), udhaarDate.value);

    if (!result.ok) {
      showMessage(result.error, "error");
      return;
    }

    const saved = saveKhata();
    renderCustomers();
    udhaarForm.reset();
    setDefaultDate(udhaarDate);
    showSavedMessage("Udhaar added.", saved);
  });

  paymentForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const result = khata.addPayment(paymentPhone.value, fieldNumber(paymentAmount), paymentDate.value);

    if (!result.ok) {
      showMessage(result.error, "error");
      return;
    }

    const saved = saveKhata();
    renderCustomers();
    paymentForm.reset();
    setDefaultDate(paymentDate);
    showSavedMessage("Payment recorded.", saved);
  });

  setDefaultDate(udhaarDate);
  setDefaultDate(paymentDate);
  renderCustomers();
  if (khata.getData().customers.length === 0) {
    showMessage("Add a customer to get started.");
  } else {
    showMessage("Saved khata loaded.");
  }
})();
