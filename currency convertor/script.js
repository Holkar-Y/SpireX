
const amountInput = document.getElementById("amount");
const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");

const convertBtn = document.getElementById("convertBtn");
const swapBtn = document.getElementById("swapBtn");

const result = document.getElementById("result");
const exchangeRate = document.getElementById("exchangeRate");
const errorMessage = document.getElementById("errorMessage");

// Convert currency using live exchange rates
async function convertCurrency() {
    const amount = Number(amountInput.value);
    const from = fromCurrency.value;
    const to = toCurrency.value;

    errorMessage.textContent = "";

    if (!amountInput.value.trim() || !Number.isFinite(amount) || amount <= 0) {
        result.textContent = "--";
        exchangeRate.textContent = "";
        errorMessage.textContent = "Please enter a valid amount greater than zero.";
        return;
    }

    convertBtn.disabled = true;
    convertBtn.textContent = "Converting...";

    try {
        const response = await fetch(
            `https://open.er-api.com/v6/latest/${from}`
        );

        if (!response.ok) {
            throw new Error("Unable to fetch exchange rates.");
        }

        const data = await response.json();

        if (data.result !== "success" || !data.rates[to]) {
            throw new Error("Exchange rate unavailable.");
        }

        const rate = data.rates[to];
        const convertedAmount = amount * rate;

        result.textContent = `${to} ${convertedAmount.toLocaleString(
            "en-US",
            { maximumFractionDigits: 2 }
        )}`;

        exchangeRate.textContent =
            `1 ${from} = ${rate.toFixed(4)} ${to}`;

    } catch (error) {
        result.textContent = "--";
        exchangeRate.textContent = "";
        errorMessage.textContent =
            "Unable to convert currency. Please try again.";
        console.error(error);

    } finally {
        convertBtn.disabled = false;
        convertBtn.textContent = "Convert Currency";
    }
}

// Swap currencies
swapBtn.addEventListener("click", () => {
    const temp = fromCurrency.value;

    fromCurrency.value = toCurrency.value;
    toCurrency.value = temp;

    convertCurrency();
});

// Convert button event
convertBtn.addEventListener("click", convertCurrency);

// Initial conversion
convertCurrency();
