const billingSwitch = document.getElementById("billing-switch");
const monthlyLabel = document.getElementById("monthly-label");
const yearlyLabel = document.getElementById("yearly-label");
const prices = document.querySelectorAll(".price-amount");

billingSwitch.addEventListener("change", () => {
    const isYearly = billingSwitch.checked;
    prices.forEach((price) => {
        const amount = isYearly
            ? price.dataset.yearly
            : price.dataset.monthly;

        const period = isYearly ? "/year" : "/month";
        price.innerHTML = `₹${amount}<span>${period}</span>`;
    });
    monthlyLabel.classList.toggle("active", !isYearly);
    yearlyLabel.classList.toggle("active", isYearly);
});

const planButtons = document.querySelectorAll(".plan-btn");
planButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const planName = button
            .closest(".pricing-card")
            .querySelector(".plan-info h2")
            .textContent;
        alert(`You selected the ${planName} plan!`);
    });
});