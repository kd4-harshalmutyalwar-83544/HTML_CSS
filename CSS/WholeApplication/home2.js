// Sidebar toggle
const sidebar = document.getElementById("sidebar");
const hamburger = document.getElementById("hamburger");

hamburger.addEventListener("click", () => {
    sidebar.style.left = sidebar.style.left === "0px" ? "-250px" : "0px";
});

// Dropdown toggle
const profile = document.querySelector(".profile-area");
const dropdown = document.querySelector(".dropdown");

profile.addEventListener("click", () => {
    dropdown.style.display = dropdown.style.display === "block" ? "none" : "block";
});

// Close dropdown on outside click
document.addEventListener("click", function(e){
    if(!profile.contains(e.target)){
        dropdown.style.display = "none";
    }
});

// Dark mode
const toggle = document.getElementById("darkToggle");
toggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    toggle.classList.toggle("fa-moon");
    toggle.classList.toggle("fa-sun");
});



