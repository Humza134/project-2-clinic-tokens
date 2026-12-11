function normalizeClinicPhone(phone) {
  return phone.replace(/[\s-]/g, "").replace(/^(?:\+92|0092)(\d{10})$/, "0$1");
}

function createClinic({ limit = 20, tokens: savedTokens = [] } = {}) {
  const tokens = savedTokens.map(record => ({ ...record }));
  let nextToken = tokens.reduce((highest, record) => Math.max(highest, record.token), 0) + 1;

  function book({ name = "", phone = "" } = {}) {
    name = name.trim();
    phone = phone.trim();

    if (!name) return { ok: false, error: "Patient name is required." };
    if (!phone) return { ok: false, error: "Phone number is required." };
    if ([...name].length > 50) {
      return { ok: false, error: "Patient name must be 50 characters or fewer." };
    }

    const normalizedPhone = normalizeClinicPhone(phone);
    const duplicate = tokens.some(record =>
      record.status === "waiting" && normalizeClinicPhone(record.phone) === normalizedPhone
    );
    if (duplicate) return { ok: false, error: "This phone already has a waiting token." };

    const activeCount = tokens.filter(record => record.status !== "cancelled").length;
    if (activeCount >= limit) return { ok: false, error: "The daily token limit has been reached." };

    const token = nextToken;
    tokens.push({ token, name, phone, status: "waiting" });
    nextToken += 1;
    return { ok: true, token };
  }

  function cancel(token) {
    const record = tokens.find(entry => entry.token === token && entry.status === "waiting");
    if (!record) return { ok: false, error: "Only waiting tokens can be cancelled." };

    record.status = "cancelled";
    return { ok: true };
  }

  function callNext() {
    let next = null;
    for (const record of tokens) {
      if (record.status === "waiting" && (!next || record.token < next.token)) {
        next = record;
      }
    }
    if (!next) return { ok: false, error: "No patients are waiting." };

    next.status = "called";
    return { ok: true, token: next.token };
  }

  function getTokens() {
    return tokens.map(record => ({ ...record }));
  }

  return { book, cancel, callNext, getTokens };
}
