const packages = [
    {
        id: 1,
        name: "Bali Escape",
        location: "Bali, Indonesia",
        category: "Beach",
        price: 24999,
        duration: "5 Days / 4 Nights",
        description: "Explore tropical beaches, beautiful temples and peaceful island life.",
        image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=700"
    },
    {
        id: 2,
        name: "Swiss Adventure",
        location: "Interlaken, Switzerland",
        category: "Adventure",
        price: 65999,
        duration: "7 Days / 6 Nights",
        description: "Experience stunning mountains, scenic train rides and alpine villages.",
        image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=700"
    },
    {
        id: 3,
        name: "Paris Getaway",
        location: "Paris, France",
        category: "City",
        price: 45999,
        duration: "4 Days / 3 Nights",
        description: "Discover charming streets, iconic landmarks and French culture.",
        image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=700"
    },
    {
        id: 4,
        name: "Manali Mountain Trip",
        location: "Manali, India",
        category: "Adventure",
        price: 12999,
        duration: "4 Days / 3 Nights",
        description: "Enjoy mountain views, local food and exciting outdoor activities.",
        image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=700"
    },
    {
        id: 5,
        name: "Goa Beach Holiday",
        location: "Goa, India",
        category: "Beach",
        price: 9999,
        duration: "3 Days / 2 Nights",
        description: "Relax on sunny beaches and enjoy a memorable coastal holiday.",
        image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=700"
    },
    {
        id: 6,
        name: "Dubai Discovery",
        location: "Dubai, UAE",
        category: "City",
        price: 32999,
        duration: "5 Days / 4 Nights",
        description: "Explore modern architecture, desert experiences and luxury shopping.",
        image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=700"
    }
];

let bookings = JSON.parse(localStorage.getItem("roamlyBookings")) || [];
const packageList = document.getElementById("packageList");
const bookingList = document.getElementById("bookingList");
const bookingModal = document.getElementById("bookingModal");
const detailsModal = document.getElementById("detailsModal");
const bookingForm = document.getElementById("bookingForm");

let activeFilter = "All";

function formatPrice(price) {
    return "₹" + price.toLocaleString("en-IN");
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

function displayPackages(list = packages) {
    packageList.innerHTML = "";

    document.getElementById("emptyMessage").hidden = list.length !== 0;

    list.forEach(item => {
        const card = document.createElement("article");
        card.className = "package-card";

        card.innerHTML = `
            <img src="${item.image}" alt="${escapeHTML(item.name)}">

            <div class="package-info">
                <span class="package-category">${escapeHTML(item.category)}</span>
                <h3>${escapeHTML(item.name)}</h3>
                <p>📍 ${escapeHTML(item.location)}</p>
                <p>${escapeHTML(item.description)}</p>

                <div class="package-meta">
                    <span>◷ ${escapeHTML(item.duration)}</span>
                    <span>✦ Curated trip</span>
                </div>
            </div>

            <div class="package-action">
                <div class="package-price">
                    ${formatPrice(item.price)}
                    <small>Per person</small>
                </div>
                <button class="book-btn" data-id="${item.id}">Book now ↗</button>
            </div>
        `;
        packageList.appendChild(card);
    });
}

document.querySelectorAll(".filter-btn").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelector(".filter-btn.active").classList.remove("active");
        button.classList.add("active");

        activeFilter = button.dataset.filter;

        const filtered = activeFilter === "All"
            ? packages
            : packages.filter(item => item.category === activeFilter);

        displayPackages(filtered);
    });
});

document.getElementById("searchForm").addEventListener("submit", event => {
    event.preventDefault();

    const destination = document.getElementById("destinationInput").value.trim().toLowerCase();
    const date = document.getElementById("searchDate").value;
    const travelers = document.getElementById("searchTravelers").value;

    if (date && date < getToday()) {
        alert("Please select a future travel date.");
        return;
    }

    const results = packages.filter(item => {
        const matchesDestination = !destination ||
            item.name.toLowerCase().includes(destination) ||
            item.location.toLowerCase().includes(destination);

        const matchesCategory = activeFilter === "All" ||
            item.category === activeFilter;

        return matchesDestination && matchesCategory;
    });

    displayPackages(results);

    document.getElementById("packages").scrollIntoView({ behavior: "smooth" });

    if (results.length === 0) {
        document.getElementById("emptyMessage").textContent =
            "No trips found. Try another destination.";
    }

    // Keep the selected date and traveler count for the booking form.
    if (date) {
        document.getElementById("bookingDate").value = date;
    }
    document.getElementById("passengers").value = travelers;
});

function getToday() {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

document.getElementById("searchDate").min = getToday();
document.getElementById("bookingDate").min = getToday();

packageList.addEventListener("click", event => {
    const button = event.target.closest(".book-btn");

    if (!button) return;

    const selected = packages.find(item => item.id === Number(button.dataset.id));

    document.getElementById("packageId").value = selected.id;
    document.getElementById("selectedPackage").textContent =
        `${selected.name} · ${formatPrice(selected.price)} per person`;

    document.getElementById("bookingDate").value = "";
    document.getElementById("bookingDate").min = getToday();

    document.getElementById("passengers").value = 2;
    updateTotal();
    bookingModal.classList.add("show");
});

function updateTotal() {
    const packageId = Number(document.getElementById("packageId").value);
    const selected = packages.find(item => item.id === packageId);

    if (!selected) return;

    const passengers = Math.max(
        1,
        Number(document.getElementById("passengers").value) || 1
    );

    document.getElementById("totalPrice").textContent =
        formatPrice(selected.price * passengers);
}

document.getElementById("passengers").addEventListener("input", updateTotal);

document.getElementById("closeBooking").addEventListener("click", () => {
    bookingModal.classList.remove("show");
});

document.getElementById("closeDetails").addEventListener("click", () => {
    detailsModal.classList.remove("show");
});

[bookingModal, detailsModal].forEach(modal => {
    modal.addEventListener("click", event => {
        if (event.target === modal) {
            modal.classList.remove("show");
        }
    });
});

bookingForm.addEventListener("submit", event => {
    event.preventDefault();

    const packageId = Number(document.getElementById("packageId").value);
    const selected = packages.find(item => item.id === packageId);

    if (!selected) return;

    const travelDate = document.getElementById("bookingDate").value;

    if (!travelDate || travelDate < getToday()) {
        alert("Please select a valid future travel date.");
        return;
    }

    const passengers = Number(document.getElementById("passengers").value);

    if (!Number.isInteger(passengers) || passengers < 1 || passengers > 10) {
        alert("Please select between 1 and 10 travelers.");
        return;
    }

    const booking = {
        id: "RM" + Date.now().toString().slice(-8),
        packageName: selected.name,
        location: selected.location,
        customerName: document.getElementById("customerName").value.trim(),
        email: document.getElementById("customerEmail").value.trim(),
        phone: document.getElementById("customerPhone").value.trim(),
        date: travelDate,
        passengers: passengers,
        total: selected.price * passengers,
        status: "Confirmed"
    };
    bookings.push(booking);

    saveBookings();
    displayBookings();

    bookingForm.reset();
    bookingModal.classList.remove("show");

    alert("Your trip has been booked successfully!");
    document.getElementById("bookings").scrollIntoView({ behavior: "smooth" });
});

function saveBookings() {
    localStorage.setItem("roamlyBookings", JSON.stringify(bookings));
}

function displayBookings() {
    document.getElementById("bookingCount").textContent =
        `${bookings.length} BOOKINGS`;
    if (bookings.length === 0) {
        bookingList.innerHTML = `
            <div class="empty-bookings">
                <span>✈</span>
                <h3>No bookings yet</h3>
                <p>Your next adventure is waiting for you.</p>
            </div>
        `;
        return;
    }
    bookingList.innerHTML = "";

    bookings.forEach(booking => {
        const card = document.createElement("div");
        card.className = "booking-card";

        card.innerHTML = `
            <div>
                <h3>${escapeHTML(booking.packageName)}</h3>
                <p>Booking ID: ${escapeHTML(booking.id)}</p>
                <p>Travel date: ${escapeHTML(booking.date)}</p>
                <p>Total: ${formatPrice(booking.total)}</p>
                <span class="status-label">${escapeHTML(booking.status)}</span>
            </div>

            <div class="booking-actions">
                <button class="view-btn" data-id="${escapeHTML(booking.id)}">View details</button>
                <button class="cancel-btn" data-id="${escapeHTML(booking.id)}">Cancel</button>
            </div>
        `;
        bookingList.appendChild(card);
    });
}

bookingList.addEventListener("click", event => {
    const button = event.target.closest("button");

    if (!button) return;

    const bookingId = button.dataset.id;

    if (button.classList.contains("view-btn")) {
        showBookingDetails(bookingId);
    }
    if (button.classList.contains("cancel-btn")) {
        cancelBooking(bookingId);
    }
});

function showBookingDetails(id) {
    const booking = bookings.find(item => item.id === id);
    if (!booking) return;

    document.getElementById("bookingDetails").innerHTML = `
        <div class="detail-item">
            <span>Booking ID</span>
            <strong>${escapeHTML(booking.id)}</strong>
        </div>
        <div class="detail-item">
            <span>Package</span>
            <strong>${escapeHTML(booking.packageName)}</strong>
        </div>
        <div class="detail-item">
            <span>Destination</span>
            <strong>${escapeHTML(booking.location)}</strong>
        </div>
        <div class="detail-item">
            <span>Customer</span>
            <strong>${escapeHTML(booking.customerName)}</strong>
        </div>
        <div class="detail-item">
            <span>Email</span>
            <strong>${escapeHTML(booking.email)}</strong>
        </div>
        <div class="detail-item">
            <span>Phone</span>
            <strong>${escapeHTML(booking.phone)}</strong>
        </div>
        <div class="detail-item">
            <span>Travel date</span>
            <strong>${escapeHTML(booking.date)}</strong>
        </div>
        <div class="detail-item">
            <span>Travelers</span>
            <strong>${booking.passengers}</strong>
        </div>
        <div class="detail-item">
            <span>Total amount</span>
            <strong>${formatPrice(booking.total)}</strong>
        </div>
        <div class="detail-item">
            <span>Status</span>
            <strong>${escapeHTML(booking.status)}</strong>
        </div>
    `;
    detailsModal.classList.add("show");
}

function cancelBooking(id) {
    const confirmCancel = confirm("Are you sure you want to cancel this booking?");

    if (!confirmCancel) return;

    bookings = bookings.filter(item => item.id !== id);

    saveBookings();
    displayBookings();
    alert("Booking cancelled successfully.");
}

displayPackages();
displayBookings();