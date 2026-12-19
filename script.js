// ========================================
// SMART MONEY MANAGER
// Income & Expense Tracker
// ========================================

// 1. DOM ELEMENTS
const transactionForm = document.getElementById("transaction-form");
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const categoryInput = document.getElementById("category");
const dateInput = document.getElementById("date");
const editIdInput = document.getElementById("edit-id");
const submitBtn = document.getElementById("submit-btn");
const cancelEditBtn = document.getElementById("cancel-edit");

const transactionList = document.getElementById("transaction-list");
const searchInput = document.getElementById("search-input");
const filterType = document.getElementById("filter-type");
const filterCategory = document.getElementById("filter-category");

const balanceElement = document.getElementById("balance");
const incomeElement = document.getElementById("total-income");
const expenseElement = document.getElementById("total-expense");
const savingsElement = document.getElementById("total-savings");

const budgetForm = document.getElementById("budget-form");
const budgetAmountInput = document.getElementById("budget-amount");
const budgetTotal = document.getElementById("budget-total");
const budgetSpent = document.getElementById("budget-spent");
const budgetRemaining = document.getElementById("budget-remaining");
const budgetProgress = document.getElementById("budget-progress");
const budgetAlert = document.getElementById("budget-alert");

const savingsForm = document.getElementById("savings-form");
const goalNameInput = document.getElementById("goal-name");
const goalAmountInput = document.getElementById("goal-amount");
const savedAmountInput = document.getElementById("saved-amount");
const savingsList = document.getElementById("savings-list");

const categoryChart = document.getElementById("category-chart");
const monthlySummary = document.getElementById("monthly-summary");

const exportBtn = document.getElementById("export-btn");
const printBtn = document.getElementById("print-btn");

const financialTip = document.getElementById("financial-tip");
const tipBtn = document.getElementById("tip-btn");
const themeToggle = document.getElementById("theme-toggle");

// 2. DATA STORAGE
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];
let savingsGoals = JSON.parse(localStorage.getItem("savingsGoals")) || [];
let budget = Number(localStorage.getItem("monthlyBudget")) || 0;

// 3. HELPER FUNCTIONS
function saveData() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
    localStorage.setItem("savingsGoals", JSON.stringify(savingsGoals));
    localStorage.setItem("monthlyBudget", String(budget));
}

function formatCurrency(value) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 2
    }).format(value);
}
// ========================================
// 18. FINANCIAL TIPS
// ========================================

const tips = [
    "💰 Save at least 20% of your monthly income.",
    "🛒 Avoid unnecessary shopping and expenses.",
    "🏦 Create an emergency fund for unexpected situations.",
    "📝 Track your daily expenses regularly.",
    "🎯 Set a monthly savings goal and achieve it.",
    "🍱 Prepare food at home to reduce expenses.",
    "💳 Avoid unnecessary credit card purchases.",
    "📊 Always prepare a monthly budget.",
    "🚶 Walk or use public transport to save travel costs.",
    "💡 Switch off lights and fans when not in use.",
    "🛍️ Compare prices before buying products.",
    "🌱 Start saving small amounts every day.",
    "☕ Reduce unnecessary daily spending.",
    "📅 Plan your expenses before the beginning of each month.",
    "🎓 Invest in learning new skills.",
    "🏆 Celebrate your savings achievements."
];

let previousTipIndex = -1;

function showFinancialTip() {
    let randomIndex;

    do {
        randomIndex = Math.floor(Math.random() * tips.length);
    } while (randomIndex === previousTipIndex);

    financialTip.textContent = tips[randomIndex];

    previousTipIndex = randomIndex;
}

tipBtn.addEventListener("click", showFinancialTip);