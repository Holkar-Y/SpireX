const expenseForm = document.getElementById("expenseForm");
const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");

const expenseList = document.getElementById("expenseList");
const totalAmount = document.getElementById("totalAmount");
const emptyMessage = document.getElementById("emptyMessage");

// Get saved expenses
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

// Add expense
expenseForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const title = titleInput.value.trim();
    const amount = Number(amountInput.value);
    const category = categoryInput.value;

    if (!title || !category || !Number.isFinite(amount) || amount <= 0) {
        alert("Please enter valid expense details.");
        return;
    }

    const expense = {
        id: Date.now(),
        title: title,
        amount: amount,
        category: category
    };

    expenses.push(expense);
    saveExpenses();
    displayExpenses();
    expenseForm.reset();
});

// Save expenses
function saveExpenses() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

// Display expenses
function displayExpenses() {
    expenseList.innerHTML = "";
    let total = 0;

    expenses.forEach(function(expense) {
        total += expense.amount;
        const li = document.createElement("li");
        const details = document.createElement("div");
        details.className = "expense-details";
        const name = document.createElement("strong");
        name.textContent = expense.title;

        const category = document.createElement("p");
        category.textContent = expense.category;
        details.append(name, category);
        const amount = document.createElement("strong");

        amount.textContent = "₹" + expense.amount.toFixed(2);
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";
        deleteBtn.addEventListener("click", function() {
            deleteExpense(expense.id);
        });

        li.append(details, amount, deleteBtn);
        expenseList.appendChild(li);
    });

    totalAmount.textContent = "₹" + total.toFixed(2);
    emptyMessage.style.display =
        expenses.length === 0 ? "block" : "none";
}

// Delete expense
function deleteExpense(id) {
    expenses = expenses.filter(function(expense) {
        return expense.id !== id;
    });
    saveExpenses();
    displayExpenses();
}

// Initial display
displayExpenses();
