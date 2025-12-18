// navbar.js
// Auto-loads navbar for both USER and ADMIN pages

document.addEventListener("DOMContentLoaded", () => {

    const path = window.location.pathname;

    // Determine User or Admin navbar
    if (path.includes("/user/")) {
        loadUserNavbar();
    } 
    else if (path.includes("/admin/")) {
        loadAdminNavbar();
    }
});

// ------------------------------------------
// USER NAVBAR
// ------------------------------------------
function loadUserNavbar() {
    const navbarHTML = `
        <nav class="glass-nav">
            <div class="logo">SmartCare</div>

            <ul class="nav-links">
                <li><a href="user-dashboard.html">Dashboard</a></li>
                <li><a href="book-appointment.html">Book Appointment</a></li>
                <li><a href="appointment-status.html">Appointment Status</a></li>
                <li><a href="review-doctor.html">Review Doctor</a></li>
                <li><a href="../index.html" id="logoutUser">Logout</a></li>
            </ul>
        </nav>
    `;

    document.body.insertAdjacentHTML("afterbegin", navbarHTML);

    // Handle Logout
    document.querySelector("#logoutUser").addEventListener("click", () => {
        localStorage.removeItem("patientToken");
        alert("Logged out successfully!");
    });
}

// ------------------------------------------
// ADMIN NAVBAR
// ------------------------------------------
function loadAdminNavbar() {
    const navbarHTML = `
        <nav class="glass-nav">
            <div class="logo">SmartCare Admin</div>

            <ul class="nav-links">
                <li><a href="admin-dashboard.html">Dashboard</a></li>
                <li><a href="manage-doctors.html">Manage Doctors</a></li>
                <li><a href="appointments-approval.html">Appointments Approval</a></li>
                <li><a href="analytics-dashboard.html">Analytics</a></li>
                <li><a href="../index.html" id="logoutAdmin">Logout</a></li>
            </ul>
        </nav>
    `;

    document.body.insertAdjacentHTML("afterbegin", navbarHTML);

    // Handle Logout
    document.querySelector("#logoutAdmin").addEventListener("click", () => {
        localStorage.removeItem("adminToken");
        alert("Admin logged out!");
    });
}
