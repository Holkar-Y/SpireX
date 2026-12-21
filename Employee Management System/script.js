let employees = JSON.parse(localStorage.getItem("employees")) || [];
const employeeForm = document.getElementById("employeeForm");
const employeeTable = document.getElementById("employeeTable");
const employeeModal = document.getElementById("employeeModal");

function saveToStorage() {
    localStorage.setItem("employees", JSON.stringify(employees));
}

function updateStats() {
    document.getElementById("totalEmployees").textContent =
        employees.length;
    document.getElementById("activeEmployees").textContent =
        employees.filter(emp => emp.status === "Active").length;
    const departments = new Set(employees.map(emp => emp.department));
    document.getElementById("totalDepartments").textContent =
        departments.size;
    const totalSalary = employees.reduce(
        (total, emp) => total + Number(emp.salary), 0
    );
    const average = employees.length
        ? totalSalary / employees.length
        : 0;
    document.getElementById("averageSalary").textContent =
        "₹" + Math.round(average).toLocaleString("en-IN");
}

function displayEmployees(data = employees) {
    employeeTable.innerHTML = "";

    document.getElementById("emptyMessage").style.display =
        data.length === 0 ? "block" : "none";

    data.forEach(emp => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>
                <div class="employee-name">${escapeHTML(emp.name)}</div>
                <div class="employee-email">${escapeHTML(emp.email)}</div>
            </td>

            <td>${escapeHTML(emp.department)}</td>

            <td>${escapeHTML(emp.designation)}</td>

            <td>₹${Number(emp.salary).toLocaleString("en-IN")}</td>

            <td>
                <span class="status ${
                    emp.status === "Active"
                    ? "active-status"
                    : "inactive-status"
                }">
                    ${escapeHTML(emp.status)}
                </span>
            </td>

            <td>
                <button class="action-btn edit-btn"
                    onclick="editEmployee(${emp.id})">
                    Edit
                </button>

                <button class="action-btn delete-btn"
                    onclick="deleteEmployee(${emp.id})">
                    Delete
                </button>
            </td>
        `;
        employeeTable.appendChild(row);
    });
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function openModal() {
    employeeForm.reset();
    document.getElementById("employeeId").value = "";
    document.getElementById("modalTitle").textContent =
        "Add New Employee";
    document.getElementById("saveBtn").textContent =
        "Save Employee";
    employeeModal.style.display = "flex";
}

function closeModal() {
    employeeModal.style.display = "none";
}

employeeForm.addEventListener("submit", function(e) {
    e.preventDefault();
    const id = document.getElementById("employeeId").value;

    const employeeData = {
        id: id ? Number(id) : Date.now(),
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        department: document.getElementById("department").value,
        designation: document.getElementById("designation").value.trim(),
        salary: Number(document.getElementById("salary").value),
        joiningDate: document.getElementById("joiningDate").value,
        status: document.getElementById("status").value
    };
    if (id) {
        employees = employees.map(emp =>
            emp.id === Number(id) ? employeeData : emp
        );
        alert("Employee updated successfully!");
    } else {
        employees.push(employeeData);
        alert("Employee added successfully!");
    }
    saveToStorage();
    refreshDashboard();
    closeModal();
});

function editEmployee(id) {
    const emp = employees.find(emp => emp.id === id);
    if (!emp) return;

    document.getElementById("employeeId").value = emp.id;
    document.getElementById("name").value = emp.name;
    document.getElementById("email").value = emp.email;
    document.getElementById("phone").value = emp.phone;
    document.getElementById("department").value = emp.department;
    document.getElementById("designation").value = emp.designation;
    document.getElementById("salary").value = emp.salary;
    document.getElementById("joiningDate").value = emp.joiningDate;
    document.getElementById("status").value = emp.status;
    document.getElementById("modalTitle").textContent =
        "Update Employee";
    document.getElementById("saveBtn").textContent =
        "Update Employee";
    employeeModal.style.display = "flex";
}

function deleteEmployee(id) {
    const confirmDelete = confirm(
        "Are you sure you want to delete this employee?"
    );
    if (!confirmDelete) return;
    employees = employees.filter(emp => emp.id !== id);
    saveToStorage();
    refreshDashboard();
}

document.getElementById("searchInput").addEventListener(
    "input", filterEmployees
);

document.getElementById("departmentFilter").addEventListener(
    "change", filterEmployees
);

function filterEmployees() {
    const search = document.getElementById("searchInput")
        .value.toLowerCase();
    const department = document.getElementById("departmentFilter")
        .value;
    const filtered = employees.filter(emp => {
        const matchesSearch =
            emp.name.toLowerCase().includes(search) ||
            emp.email.toLowerCase().includes(search) ||
            emp.designation.toLowerCase().includes(search);
        const matchesDepartment =
            department === "" || emp.department === department;
        return matchesSearch && matchesDepartment;
    });
    displayEmployees(filtered);
}

function refreshDashboard() {
    updateStats();
    filterEmployees();
}
refreshDashboard();