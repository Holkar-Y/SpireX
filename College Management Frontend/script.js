const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    menuToggle.textContent =
        navLinks.classList.contains("active") ? "✕" : "☰";
});

// Close menu after clicking a navigation link
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
    });
});

const departments = [
    {
        name: "Computer Science",
        icon: "💻",
        description: "Explore programming, software development and modern technologies."
    },
    {
        name: "Information Technology",
        icon: "🌐",
        description: "Learn networking, databases and information systems."
    },
    {
        name: "Electronics",
        icon: "🔌",
        description: "Study electronic circuits, communication and embedded systems."
    },
    {
        name: "Mechanical Engineering",
        icon: "⚙️",
        description: "Understand machines, manufacturing and mechanical design."
    },
    {
        name: "Civil Engineering",
        icon: "🏗️",
        description: "Develop knowledge of construction and infrastructure."
    },
    {
        name: "Management Studies",
        icon: "📊",
        description: "Build leadership, business and management skills."
    }
];

const departmentContainer =
    document.getElementById("departmentContainer");

departments.forEach(department => {
    departmentContainer.innerHTML += `
        <div class="department-card">
            <div class="card-icon">${department.icon}</div>
            <h3>${department.name}</h3>
            <p>${department.description}</p>
        </div>
    `;
});

const courses = [
    {
        name: "B.Tech Computer Science",
        duration: "4 Years",
        category: "Undergraduate"
    },
    {
        name: "B.Tech Information Technology",
        duration: "4 Years",
        category: "Undergraduate"
    },
    {
        name: "BCA",
        duration: "3 Years",
        category: "Undergraduate"
    },
    {
        name: "MCA",
        duration: "2 Years",
        category: "Postgraduate"
    },
    {
        name: "MBA",
        duration: "2 Years",
        category: "Postgraduate"
    },
    {
        name: "B.Tech Mechanical Engineering",
        duration: "4 Years",
        category: "Undergraduate"
    }
];

const courseContainer =
    document.getElementById("courseContainer");

function displayCourses(courseList) {
    courseContainer.innerHTML = "";

    if (courseList.length === 0) {
        courseContainer.innerHTML =
            "<p>No courses found. Try another search.</p>";
        return;
    }

    courseList.forEach(course => {
        courseContainer.innerHTML += `
            <div class="course-card">
                <span class="course-label">${course.category}</span>
                <h3>${course.name}</h3>
                <p>Duration: ${course.duration}</p>
            </div>
        `;
    });
}

// Initial course rendering
displayCourses(courses);

// Course search
const courseSearch = document.getElementById("courseSearch");

courseSearch.addEventListener("input", () => {
    const searchValue = courseSearch.value.toLowerCase().trim();

    const filteredCourses = courses.filter(course =>
        course.name.toLowerCase().includes(searchValue) ||
        course.category.toLowerCase().includes(searchValue)
    );

    displayCourses(filteredCourses);
});

const faculty = [
    {
        name: "Dr. Rahul Sharma",
        subject: "Computer Science",
        experience: "12 Years Experience",
        image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400"
    },
    {
        name: "Dr. Priya Verma",
        subject: "Information Technology",
        experience: "10 Years Experience",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400"
    },
    {
        name: "Prof. Amit Mehta",
        subject: "Mechanical Engineering",
        experience: "8 Years Experience",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400"
    }
];

const facultyContainer =
    document.getElementById("facultyContainer");

faculty.forEach(member => {
    facultyContainer.innerHTML += `
        <div class="faculty-card">
            <img src="${member.image}" alt="${member.name}">
            <h3>${member.name}</h3>
            <span>${member.subject}</span>
            <p>${member.experience}</p>
        </div>
    `;
});

const events = [
    {
        title: "Annual Tech Fest",
        date: "20 January 2027",
        description: "Experience coding competitions, robotics and technical exhibitions."
    },
    {
        title: "Cultural Festival",
        date: "05 February 2027",
        description: "Celebrate creativity, music, dance and student talent."
    },
    {
        title: "Career Guidance Seminar",
        date: "15 February 2027",
        description: "Meet industry experts and explore career opportunities."
    }
];

const eventContainer =
    document.getElementById("eventContainer");

events.forEach(event => {
    eventContainer.innerHTML += `
        <div class="event-card">
            <span class="event-date">${event.date}</span>
            <h3>${event.title}</h3>
            <p>${event.description}</p>
        </div>
    `;
});


const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("contactMessage").value.trim();

    if (!name || !email || !subject || !message) {
        formMessage.style.color = "red";
        formMessage.textContent = "Please fill in all fields.";
        return;
    }
    formMessage.style.color = "green";
    formMessage.textContent =
        `Thank you, ${name}! Your message has been submitted successfully.`;

    contactForm.reset();
});