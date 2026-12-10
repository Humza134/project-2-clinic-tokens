const storageKey = "clinic-tokens";
const bookingForm = document.getElementById("booking-form");
const patientName = document.getElementById("patient-name");
const patientPhone = document.getElementById("patient-phone");
const feedback = document.getElementById("feedback");
const storageError = document.getElementById("storage-error");
const tokenList = document.getElementById("token-list");
const emptyQueue = document.getElementById("empty-queue");

function showStorageError(message) {
  storageError.textContent = message;
  storageError.hidden = !message;
}

function loadClinic() {
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === null) return createClinic();

    const tokens = JSON.parse(saved);
    if (!Array.isArray(tokens) || !tokens.every(record =>
      record && Number.isSafeInteger(record.token) && record.token > 0 &&
      typeof record.name === "string" && typeof record.phone === "string" &&
      ["waiting", "called", "cancelled"].includes(record.status)
    )) {
      throw new Error("Invalid saved queue.");
    }
    return createClinic({ tokens });
  } catch {
    showStorageError("Could not load the saved queue.");
    return createClinic();
  }
}

const clinic = loadClinic();

function renderTokens() {
  const tokens = clinic.getTokens();
  tokenList.replaceChildren();
  emptyQueue.hidden = tokens.length > 0;

  for (const record of tokens) {
    const row = tokenList.insertRow();
    for (const value of [record.token, record.name, record.phone, record.status]) {
      row.insertCell().textContent = value;
    }
    const action = row.insertCell();
    if (record.status === "waiting") {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = "Cancel";
      button.setAttribute("aria-label", "Cancel token " + record.token);
      button.addEventListener("click", () => {
        finishAction(clinic.cancel(record.token), "Cancelled token " + record.token + ".");
      });
      action.append(button);
    }
  }
}

function finishAction(result, message) {
  if (!result.ok) {
    feedback.textContent = result.error;
    return;
  }

  feedback.textContent = message;
  renderTokens();
  try {
    localStorage.setItem(storageKey, JSON.stringify(clinic.getTokens()));
    showStorageError("");
  } catch {
    showStorageError("Could not save the queue. Your changes may be lost on refresh.");
  }
}

bookingForm.addEventListener("submit", event => {
  event.preventDefault();
  const result = clinic.book({ name: patientName.value, phone: patientPhone.value });
  finishAction(result, "Booked token " + result.token + ".");
  if (result.ok) {
    bookingForm.reset();
    patientName.focus();
  }
});

document.getElementById("call-next").addEventListener("click", () => {
  const result = clinic.callNext();
  finishAction(result, "Called token " + result.token + ".");
});

renderTokens();
