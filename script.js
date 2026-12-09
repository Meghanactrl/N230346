const siteHeader = document.querySelector("header");

function updateHeaderHeight() {
    document.documentElement.style.setProperty("--header-height", `${siteHeader.offsetHeight}px`);
}

updateHeaderHeight();
new ResizeObserver(updateHeaderHeight).observe(siteHeader);

/* Dark Mode and Light Mode */

const themeToggle = document.getElementById("themeToggle");

// Load Previously Saved Theme
const savedTheme = localStorage.getItem("portfolioTheme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeToggle.textContent = "Light Mode";
}

// Change Theme When Button Is Clicked
themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {

        themeToggle.textContent = "Light Mode";

        localStorage.setItem("portfolioTheme", "dark");

    } else {

        themeToggle.textContent = "Dark Mode";

        localStorage.setItem("portfolioTheme", "light");

    }

});


/* Back to Top Button */

const backToTop = document.getElementById("backToTop");

// Show Button When Scrolling
window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {

        backToTop.style.display = "block";

    } else {

        backToTop.style.display = "none";

    }

});

// Scroll to Top When Button Is Clicked
backToTop.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* Automatically Update Copyright Year */

document.getElementById("year").textContent =
    new Date().getFullYear();


/* Console Message */

console.log("Welcome to Meghana's Portfolio Website!");