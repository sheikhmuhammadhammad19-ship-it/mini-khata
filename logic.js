function createKhata(savedData) {
  const customers = [];

  function copyEntry(entry) {
    return { amount: entry.amount, date: entry.date };
  }

  function isWholeRupeesAboveZero(value) {
    return typeof value === "number" && Number.isInteger(value) && value > 0;
  }

  function cleanPhone(phone) {
    return typeof phone === "string" ? phone.trim() : "";
  }

  function findCustomer(phone) {
    const cleaned = cleanPhone(phone);
    if (!cleaned) return null;
    return customers.find(function (customer) {
      return customer.phone === cleaned;
    }) || null;
  }

  function balanceOf(customer) {
    const totalUdhaar = customer.udhaar.reduce(function (sum, entry) {
      return sum + entry.amount;
    }, 0);
    const totalPayments = customer.payments.reduce(function (sum, entry) {
      return sum + entry.amount;
    }, 0);
    return totalUdhaar - totalPayments;
  }

  function refuse(message) {
    return { ok: false, error: message };
  }

  if (savedData && Array.isArray(savedData.customers)) {
    savedData.customers.forEach(function (saved) {
      if (!saved || typeof saved !== "object") return;
      customers.push({
        name: typeof saved.name === "string" ? saved.name.trim() : saved.name,
        phone: cleanPhone(saved.phone),
        limit: saved.limit,
        udhaar: Array.isArray(saved.udhaar) ? saved.udhaar.map(copyEntry) : [],
        payments: Array.isArray(saved.payments) ? saved.payments.map(copyEntry) : []
      });
    });
  }

  function addCustomer(details) {
    const customer = details || {};
    const name = typeof customer.name === "string" ? customer.name.trim() : "";
    const phone = cleanPhone(customer.phone);
    const limit = customer.limit;

    if (!name) return refuse("Name is required.");
    if (!phone) return refuse("Phone number is required.");
    if (!isWholeRupeesAboveZero(limit)) {
      return refuse("Udhaar limit must be a whole number of rupees above 0.");
    }
    if (findCustomer(phone)) {
      return refuse("A customer with this phone number already exists.");
    }

    customers.push({
      name: name,
      phone: phone,
      limit: limit,
      udhaar: [],
      payments: []
    });
    return { ok: true };
  }

  function addUdhaar(phone, amount, date) {
    if (!isWholeRupeesAboveZero(amount)) {
      return refuse("Udhaar amount must be a whole number of rupees above 0.");
    }

    const customer = findCustomer(phone);
    if (!customer) return refuse("No customer found with that phone number.");

    if (balanceOf(customer) + amount > customer.limit) {
      return refuse("This udhaar would go over the customer's Rs " + customer.limit + " limit.");
    }

    customer.udhaar.push({ amount: amount, date: date });
    return { ok: true };
  }

  function addPayment(phone, amount, date) {
    if (!isWholeRupeesAboveZero(amount)) {
      return refuse("Payment amount must be a whole number of rupees above 0.");
    }

    const customer = findCustomer(phone);
    if (!customer) return refuse("No customer found with that phone number.");

    const balance = balanceOf(customer);
    if (amount > balance) {
      return refuse("Payment cannot be more than the customer's balance of Rs " + balance + ".");
    }

    customer.payments.push({ amount: amount, date: date });
    return { ok: true };
  }

  function getBalance(phone) {
    const customer = findCustomer(phone);
    return customer ? balanceOf(customer) : 0;
  }

  function getData() {
    return {
      customers: customers.map(function (customer) {
        return {
          name: customer.name,
          phone: customer.phone,
          limit: customer.limit,
          udhaar: customer.udhaar.map(copyEntry),
          payments: customer.payments.map(copyEntry)
        };
      })
    };
  }

  return {
    addCustomer: addCustomer,
    addUdhaar: addUdhaar,
    addPayment: addPayment,
    getBalance: getBalance,
    getData: getData
  };
}
