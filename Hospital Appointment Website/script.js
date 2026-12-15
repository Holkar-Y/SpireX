const appointmentForm = document.getElementById("appointmentForm");
const message = document.getElementById("message");

// Set minimum appointment date to today
const dateInput = document.getElementById("date");
dateInput.min = new Date().toISOString().split("T")[0];

appointmentForm.addEventListener("submit", function(event) {
    event.preventDefault();
    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value;
    const doctor = document.getElementById("doctor").value;
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;

    if (!/^[0-9]{10}$/.test(phone)) {
        message.style.color = "red";
        message.textContent = "Please enter a valid 10-digit phone number.";
        return;
    }

    const appointment = {
        name,
        phone,
        doctor,
        date,
        time
    };

    // Save appointment in LocalStorage
    let appointments = JSON.parse(
        localStorage.getItem("appointments")
    ) || [];

    appointments.push(appointment);
    localStorage.setItem(
        "appointments",
        JSON.stringify(appointments)
    );

    message.style.color = "green";
    message.textContent =
        `Appointment booked successfully for ${name} with ${doctor} on ${date} at ${time}!`;

    appointmentForm.reset();

    // Reset minimum date after form reset
    dateInput.min = new Date().toISOString().split("T")[0];
});