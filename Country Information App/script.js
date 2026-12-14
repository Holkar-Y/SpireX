const countryInput = document.getElementById("countryInput");
const searchBtn = document.getElementById("searchBtn");
const countryCard = document.getElementById("countryCard");
const message = document.getElementById("message");

async function searchCountry() {
    const country = countryInput.value.trim();

    if (!country) {
        message.textContent = "Please enter a country name!";
        countryCard.classList.add("hidden");
        return;
    }

    message.textContent = "Loading...";
    countryCard.classList.add("hidden");

    try {
        const response = await fetch(
            `https://countries.dev/name/${encodeURIComponent(country)}`
        );

        if (!response.ok) {
            throw new Error("Country not found!");
        }

        const data = await response.json();

        // Find the exact country name
        const countryData = data.find(
            item => item.name.toLowerCase() === country.toLowerCase()
        );

        if (!countryData) {
            throw new Error("Country not found!");
        }

        // Display flag
        document.getElementById("flag").src =
            countryData.flags?.png || countryData.flags?.svg || "";

        // Display country details
        document.getElementById("countryName").textContent =
            countryData.name;

        document.getElementById("capital").textContent =
            countryData.capital || "Not available";

        document.getElementById("population").textContent =
            countryData.population.toLocaleString("en-IN");

        document.getElementById("region").textContent =
            countryData.region || "Not available";

        document.getElementById("subregion").textContent =
            countryData.subregion || "Not available";

        // Display currency
        document.getElementById("currency").textContent =
            countryData.currencies?.map(
                item => `${item.name} (${item.symbol || item.code})`
            ).join(", ") || "Not available";

        // Display languages
        document.getElementById("languages").textContent =
            countryData.languages?.map(
                item => item.name
            ).join(", ") || "Not available";

        message.textContent = "";
        countryCard.classList.remove("hidden");

    } catch (error) {
        message.textContent = error.message;
        countryCard.classList.add("hidden");
    }
}

searchBtn.addEventListener("click", searchCountry);

countryInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        searchCountry();
    }
});