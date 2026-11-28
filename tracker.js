// Member 2: Store transactions in an array while this page is open.
// Reloading or leaving the page clears the array.
let transactions = [];

const form = document.getElementById("transaction-form");
const descriptionInput = document.getElementById("description");
const typeInput = document.getElementById("type");
const amountInput = document.getElementById("amount");
const message = document.getElementById("tracker-message");
const transactionList = document.getElementById("transaction-list");

// Store money as whole cents to keep addition and subtraction accurate.
function formatMoney(cents) {
  if (cents < 0) {
    return "-$" + (Math.abs(cents) / 100).toFixed(2);
  }
  return "$" + (cents / 100).toFixed(2);
}

form.addEventListener("submit", function (event) {
  event.preventDefault(); // Keep the form from reloading the page.

  const description = descriptionInput.value.trim();
  const amount = Number(amountInput.value);
  message.classList.remove("error");

  if (description === "") {
    message.textContent = "Please enter a description, not just spaces.";
    message.classList.add("error");
    descriptionInput.focus();
    return;
  }

  if (!Number.isFinite(amount) || amount <= 0 || !amountInput.checkValidity()) {
    message.textContent = "Enter $0.01 to $1,000,000 with no more than two decimal places.";
    message.classList.add("error");
    amountInput.focus();
    return;
  }

  transactions.push({
    description: description,
    type: typeInput.value,
    cents: Math.round(amount * 100)
  });

  updateTracker();
  form.reset();
  message.textContent = "Transaction added.";
  descriptionInput.focus();
});

// Required fields and the number input also provide browser validation.
form.addEventListener("invalid", function () {
  message.textContent = "Check the required fields. Enter $0.01 to $1,000,000 with up to two decimal places.";
  message.classList.add("error");
}, true);

function updateTracker() {
  transactionList.textContent = "";
  let income = 0;
  let expenses = 0;

  for (let i = 0; i < transactions.length; i++) {
    const transaction = transactions[i];
    if (transaction.type === "income") {
      income += transaction.cents;
    } else {
      expenses += transaction.cents;
    }

    // textContent displays descriptions as text, including typed < or > symbols.
    const row = document.createElement("tr");
    const descriptionCell = document.createElement("td");
    const typeCell = document.createElement("td");
    const amountCell = document.createElement("td");
    const actionCell = document.createElement("td");
    const removeButton = document.createElement("button");

    descriptionCell.textContent = transaction.description;
    typeCell.textContent = transaction.type === "income" ? "Income" : "Expense";
    amountCell.textContent = formatMoney(transaction.cents);
    removeButton.type = "button";
    removeButton.textContent = "Remove";
    removeButton.setAttribute("aria-label", "Remove " + transaction.description);
    removeButton.addEventListener("click", function () {
      transactions.splice(i, 1);
      updateTracker();
      message.classList.remove("error");
      message.textContent = "Transaction removed.";
      descriptionInput.focus();
    });

    actionCell.appendChild(removeButton);
    row.appendChild(descriptionCell);
    row.appendChild(typeCell);
    row.appendChild(amountCell);
    row.appendChild(actionCell);
    transactionList.appendChild(row);
  }

  if (transactions.length === 0) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");
    cell.colSpan = 4;
    cell.textContent = "No transactions yet. Use the form above to add one.";
    row.appendChild(cell);
    transactionList.appendChild(row);
  }

  document.getElementById("total-income").textContent = formatMoney(income);
  document.getElementById("total-expenses").textContent = formatMoney(expenses);
  document.getElementById("balance").textContent = formatMoney(income - expenses);
}

// Reset temporary entries even when the browser restores a page from its back cache.
window.addEventListener("pageshow", function () {
  transactions = [];
  form.reset();
  message.textContent = "";
  message.classList.remove("error");
  updateTracker();
});
