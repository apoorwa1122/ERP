
"use strict";

/* =====================================
   1. DOM ELEMENTS
===================================== */

const menuToggle = document.getElementById("menuToggle");
const sidebar = document.getElementById("sidebar");
const mainContent = document.getElementById("mainContent");

const dashboardPage = document.getElementById("dashboardPage");
const modulePage = document.getElementById("modulePage");

const moduleTitle = document.getElementById("moduleTitle");
const moduleDescription = document.getElementById("moduleDescription");
const placeholderTitle = document.getElementById("placeholderTitle");

const backDashboard = document.getElementById("backDashboard");
const currentDate = document.getElementById("currentDate");
const globalSearch = document.getElementById("globalSearch");

const notificationBtn = document.getElementById("notificationBtn");
const profileBtn = document.getElementById("profileBtn");


/* =====================================
   2. MODULE DATA
===================================== */

const modules = {
    profile: {
        title: "My Profile",
        description: "View and manage your student information."
    },

    attendance: {
        title: "Attendance",
        description: "Monitor your subject-wise attendance."
    },

    academics: {
        title: "Academics",
        description: "Explore academic information and faculty."
    },

    assignments: {
        title: "Assignments",
        description: "View assignments and submission deadlines."
    },

    examinations: {
        title: "Examinations",
        description: "Check examination schedules and details."
    },

    results: {
        title: "Results & Grades",
        description: "View academic performance and grades."
    },

    events: {
        title: "College Events",
        description: "Explore upcoming campus activities."
    },

    library: {
        title: "Library",
        description: "Explore books and learning resources."
    },

    fees: {
        title: "Fees & Payments",
        description: "View fee details and payment history."
    },

    notices: {
        title: "Notices",
        description: "Read important college announcements."
    },

    messages: {
        title: "Messages",
        description: "Communicate with faculty and administration."
    },

    settings: {
        title: "Settings",
        description: "Manage your account preferences."
    }
};


/* =====================================
   3. TOAST NOTIFICATION
===================================== */

function showToast(message) {

    const oldToast = document.querySelector(".toast-message");

    if (oldToast) {
        oldToast.remove();
    }

    const toast = document.createElement("div");

    toast.className = "toast-message";

    const icon = document.createElement("i");
    icon.className = "fa-solid fa-circle-info";

    const text = document.createElement("span");
    text.textContent = message;

    toast.appendChild(icon);
    toast.appendChild(text);

    document.body.appendChild(toast);

    requestAnimationFrame(() => {
        toast.classList.add("show");
    });

    setTimeout(() => {

        toast.classList.remove("show");

        setTimeout(() => {
            toast.remove();
        }, 300);

    }, 3000);
}


/* =====================================
   4. ACTIVE SIDEBAR LINK
===================================== */

function setActiveLink(pageName) {

    document.querySelectorAll(".nav-link").forEach(link => {

        link.classList.remove("active");

        if (link.dataset.page === pageName) {
            link.classList.add("active");
        }

    });

}


/* =====================================
   5. OPEN MODULE
===================================== */

function openModule(pageName) {

    if (pageName === "dashboard") {
        showDashboard();
        return;
    }

    if (pageName === "logout") {

        const confirmLogout = window.confirm(
            "Are you sure you want to logout?"
        );

        if (confirmLogout) {
            showToast("Logout will be available after authentication is connected.");
        }

        return;
    }

    const module = modules[pageName];

    if (!module) {
        showToast("Module not found.");
        return;
    }

    dashboardPage.classList.add("hidden");
    modulePage.classList.remove("hidden");

    moduleTitle.textContent = module.title;
    moduleDescription.textContent = module.description;

    placeholderTitle.textContent = module.title + " Module";

    setActiveLink(pageName);

    closeMobileSidebar();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* =====================================
   6. SHOW DASHBOARD
===================================== */

function showDashboard() {

    dashboardPage.classList.remove("hidden");
    modulePage.classList.add("hidden");

    setActiveLink("dashboard");

    closeMobileSidebar();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* =====================================
   7. SIDEBAR MANAGEMENT
===================================== */

function closeMobileSidebar() {

    if (window.innerWidth <= 768) {
        sidebar.classList.remove("mobile-open");
    }

}

if (menuToggle && sidebar && mainContent) {

    menuToggle.addEventListener("click", () => {

        if (window.innerWidth <= 768) {

            sidebar.classList.toggle("mobile-open");

        } else {

            sidebar.classList.toggle("collapsed");
            mainContent.classList.toggle("expanded");

        }

    });

}


/* =====================================
   8. SIDEBAR NAVIGATION
===================================== */

document.querySelectorAll(".nav-link").forEach(link => {

    link.addEventListener("click", event => {

        event.preventDefault();

        openModule(link.dataset.page);

    });

});


/* =====================================
   9. QUICK ACCESS NAVIGATION
===================================== */

document.querySelectorAll(".access-card").forEach(card => {

    card.addEventListener("click", () => {

        openModule(card.dataset.page);

    });

});


/* =====================================
   10. OTHER PAGE LINKS
===================================== */

document.querySelectorAll("[data-page]").forEach(link => {

    if (
        !link.classList.contains("nav-link") &&
        !link.classList.contains("access-card")
    ) {

        link.addEventListener("click", event => {

            event.preventDefault();

            openModule(link.dataset.page);

        });

    }

});


/* =====================================
   11. BACK TO DASHBOARD
===================================== */

if (backDashboard) {

    backDashboard.addEventListener("click", showDashboard);

}


/* =====================================
   12. CURRENT DATE
===================================== */

function updateDate() {

    if (!currentDate) return;

    const today = new Date();

    currentDate.textContent = today.toLocaleDateString(
        "en-IN",
        {
            weekday: "short",
            day: "numeric",
            month: "long",
            year: "numeric"
        }
    );

}

updateDate();


/* =====================================
   13. GLOBAL SEARCH
===================================== */

if (globalSearch) {

    globalSearch.addEventListener("keydown", event => {

        if (event.key !== "Enter") return;

        const searchValue = globalSearch.value
            .trim()
            .toLowerCase();

        if (!searchValue) return;

        const foundModule = Object.keys(modules).find(key => {

            const title = modules[key].title.toLowerCase();

            return (
                key.includes(searchValue) ||
                title.includes(searchValue)
            );

        });

        if (foundModule) {

            openModule(foundModule);

        } else {

            showToast("No matching module found.");

        }

    });

}


/* =====================================
   14. NOTIFICATIONS
===================================== */

if (notificationBtn) {

    notificationBtn.addEventListener("click", () => {

        showToast("You have 3 unread notifications.");

    });

}


/* =====================================
   15. PROFILE
===================================== */

if (profileBtn) {

    profileBtn.addEventListener("click", () => {

        openModule("profile");

    });

}


/* =====================================
   16. VIEW ALL BUTTON
===================================== */

const viewAllBtn = document.querySelector(".view-all-btn");

if (viewAllBtn) {

    viewAllBtn.addEventListener("click", () => {

        showToast("All dashboard modules are displayed.");

    });

}


/* =====================================
   17. WINDOW RESIZE
===================================== */

window.addEventListener("resize", () => {

    if (window.innerWidth > 768) {

        sidebar.classList.remove("mobile-open");

    } else {

        sidebar.classList.remove("collapsed");
        mainContent.classList.remove("expanded");

    }

});


/* =====================================
   18. INITIALIZE APPLICATION
===================================== */

showDashboard();

console.log("CampusFlow ERP loaded successfully!");
