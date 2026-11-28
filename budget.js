// Member 3: Budget page / calculations.
// Nothing is saved. These inputs are separate from the tracker page.
const budgetForm = document.getElementById("budget-form");
const budgetMessage = document.getElementById("budget-message");
const expenseOutput = document.getElementById("planned-expenses");
const remainingOutput = document.getElementById("remaining-budget");
const budgetInputs = budgetForm.querySelectorAll("input");

function formatBudgetMoney(cents) {
  const sign = cents < 0 ? "-" : "";
  return sign + "$" + (Math.abs(cents) / 100).toFixed(2);
}

function resetBudget() {
  budgetForm.reset();
  expenseOutput.textContent = "$0.00";
  remainingOutput.textContent = "$0.00";
  budgetMessage.textContent = "Enter your example amounts, then calculate the budget.";
  budgetMessage.className = "message";
}

// Reset even when the browser restores a page through its Back button.
window.addEventListener("pageshow", resetBudget);

budgetForm.addEventListener("invalid", function () {
  budgetMessage.textContent = "Fill in every amount using a number from 0 to 1,000,000, with up to two decimal places.";
  budgetMessage.className = "message error";
}, true);

budgetForm.addEventListener("submit", function (event) {
  event.preventDefault();

  // Convert dollars to whole cents before adding or subtracting money.
  const amounts = [];
  for (let i = 0; i < budgetInputs.length; i++) {
    const input = budgetInputs[i];
    const amount = Number(input.value);

    if (input.value.trim() === "" || !Number.isFinite(amount) ||
        amount < 0 || amount > 1000000 || !input.checkValidity()) {
      budgetMessage.textContent = "Check each amount. Use 0 or a positive number with up to two decimal places.";
      budgetMessage.className = "message error";
      input.focus();
      return;
    }
    amounts.push(Math.round(amount * 100));
  }

  const income = amounts[0];
  const totalExpenses = amounts[1] + amounts[2] + amounts[3] + amounts[4];
  const remaining = income - totalExpenses;

  expenseOutput.textContent = formatBudgetMoney(totalExpenses);
  remainingOutput.textContent = formatBudgetMoney(remaining);
  budgetMessage.className = "message";

  if (remaining > 0) {
    budgetMessage.textContent = "Your plan is under budget. You have " + formatBudgetMoney(remaining) + " left.";
  } else if (remaining < 0) {
    budgetMessage.textContent = "Your plan is over budget by " + formatBudgetMoney(Math.abs(remaining)) + ".";
    budgetMessage.className = "message error";
  } else {
    budgetMessage.textContent = "Your budget is balanced. Planned expenses equal your income.";
  }
});
