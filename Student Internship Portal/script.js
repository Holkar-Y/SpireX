const internships = [
    {
        id: 1,
        company: "Google",
        role: "Frontend Developer Intern",
        category: "Development",
        location: "Remote",
        duration: "3 Months",
        stipend: "₹15,000/month",
        description: "Work on frontend development using HTML, CSS and JavaScript."
    },
    {
        id: 2,
        company: "Microsoft",
        role: "Software Developer Intern",
        category: "Development",
        location: "Bangalore",
        duration: "6 Months",
        stipend: "₹20,000/month",
        description: "Learn software development and work on real-world projects."
    },
    {
        id: 3,
        company: "Adobe",
        role: "UI/UX Design Intern",
        category: "Design",
        location: "Remote",
        duration: "3 Months",
        stipend: "₹12,000/month",
        description: "Create user-friendly designs and website prototypes."
    },
    {
        id: 4,
        company: "Deloitte",
        role: "Data Analyst Intern",
        category: "Data",
        location: "Mumbai",
        duration: "4 Months",
        stipend: "₹18,000/month",
        description: "Analyze data and prepare reports using Excel and SQL."
    },
    {
        id: 5,
        company: "Zomato",
        role: "Digital Marketing Intern",
        category: "Marketing",
        location: "Remote",
        duration: "2 Months",
        stipend: "₹10,000/month",
        description: "Work on social media campaigns and digital marketing."
    },
    {
        id: 6,
        company: "TCS",
        role: "Java Developer Intern",
        category: "Development",
        location: "Pune",
        duration: "6 Months",
        stipend: "₹15,000/month",
        description: "Learn Java programming and application development."
    }
];

let applications = JSON.parse(
    localStorage.getItem("applications")
) || [];

const internshipList = document.getElementById("internshipList");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const applicationList = document.getElementById("applicationList");

function displayInternships(data) {
    internshipList.innerHTML = "";
    document.getElementById("noResults")
        .classList.toggle("hidden", data.length > 0);

    data.forEach(internship => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
            <h3>${internship.company}</h3>
            <h4>${internship.role}</h4>
            <span class="category">
                ${internship.category}
            </span>
            <p>Location: ${internship.location}</p>
            <p>Duration: ${internship.duration}</p>
            <p>Stipend: ${internship.stipend}</p>
            <p>${internship.description}</p>
            <div class="card-buttons">

                <button class="details-btn"
                    onclick="viewDetails(${internship.id})">
                    View Details
                </button>

                <button class="btn"
                    onclick="applyInternship(${internship.id})">
                    Apply Now
                </button>
            </div>
        `;
        internshipList.appendChild(card);
    });
}
function filterInternships() {
    const searchValue = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;
    const filtered = internships.filter(internship => {
        const matchesSearch =
            internship.company.toLowerCase().includes(searchValue) ||
            internship.role.toLowerCase().includes(searchValue) ||
            internship.location.toLowerCase().includes(searchValue);
        const matchesCategory =
            selectedCategory === "all" ||
            internship.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });
    displayInternships(filtered);
}
searchInput.addEventListener("input", filterInternships);
categoryFilter.addEventListener("change", filterInternships);

function viewDetails(id) {
    const internship = internships.find(item => item.id === id);
    document.getElementById("detailsContent").innerHTML = `
        <h2>${internship.company}</h2>
        <h3>${internship.role}</h3>
        <p><strong>Category:</strong> ${internship.category}</p>
        <p><strong>Location:</strong> ${internship.location}</p>
        <p><strong>Duration:</strong> ${internship.duration}</p>
        <p><strong>Stipend:</strong> ${internship.stipend}</p>
        <br>
        <p>${internship.description}</p>
        <button class="btn"
            onclick="closeModal('detailsModal'); applyInternship(${internship.id})">
            Apply Now
        </button>
    `;
    document.getElementById("detailsModal")
        .classList.remove("hidden");
}

function applyInternship(id) {
    const alreadyApplied = applications.some(
        app => app.internshipId === id
    );
    if (alreadyApplied) {
        alert("You have already applied for this internship!");
        return;
    }
    document.getElementById("internshipId").value = id;
    document.getElementById("applyModal")
        .classList.remove("hidden");
}

document.getElementById("applicationForm")
    .addEventListener("submit", function(event) {
        event.preventDefault();
        const id = Number(
            document.getElementById("internshipId").value
        );
        const internship = internships.find(
            item => item.id === id
        );
        const application = {
            internshipId: id,
            company: internship.company,
            role: internship.role,
            name: document.getElementById("studentName").value,
            email: document.getElementById("studentEmail").value,
            message: document.getElementById("studentMessage").value,
            status: "Under Review",
            date: new Date().toLocaleDateString()
        };
        applications.push(application);
        localStorage.setItem(
            "applications",
            JSON.stringify(applications)
        );
        alert("Application submitted successfully!");
        this.reset();
        closeModal("applyModal");
        displayApplications();
    });

function displayApplications() {
    applicationList.innerHTML = "";
    if (applications.length === 0) {
        applicationList.innerHTML =
            "<p>You haven't applied for any internships yet.</p>";
        return;
    }

    applications.forEach(application => {
        const card = document.createElement("div");
        card.className = "application-card";
        card.innerHTML = `
            <h3>${application.company}</h3>
            <p>${application.role}</p>
            <p>Applicant: ${application.name}</p>
            <p>Applied on: ${application.date}</p>
            <p>
                Status:
                <span class="status">${application.status}</span>
            </p>
        `;
        applicationList.appendChild(card);
    });
}

function closeModal(id) {
    document.getElementById(id)
        .classList.add("hidden");
}

document.querySelectorAll("[data-close]").forEach(button => {
    button.addEventListener("click", function() {
        closeModal(this.dataset.close);
    });
});

document.querySelectorAll(".modal").forEach(modal => {
    modal.addEventListener("click", function(event) {
        if (event.target === modal) {
            modal.classList.add("hidden");
        }
    });

});
displayInternships();
displayApplications();