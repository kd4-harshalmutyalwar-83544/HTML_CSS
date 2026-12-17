// Toggle Sidebar
const sidebar = document.getElementById("sidebar");
const hamburger = document.getElementById("hamburger");

hamburger.addEventListener("click", () => {
    if (sidebar.style.left === "0px") {
        sidebar.style.left = "-250px";
    } else {
        sidebar.style.left = "0px";
    }
});

// Dropdown Toggle
const username = document.querySelector(".username");
const dropdown = document.querySelector(".dropdown");

username.addEventListener("click", () => {
    dropdown.style.display = dropdown.style.display === "block" ? "none" : "block";
});

// Close dropdown when clicking outside
document.addEventListener("click", function (e) {
    if (!username.contains(e.target)) {
        dropdown.style.display = "none";
    }
});
