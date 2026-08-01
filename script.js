console.log("java connected");
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    const icon = menuBtn.querySelector("i");

    icon.classList.toggle("fa-bars");
    icon.classList.toggle("fa-xmark");

});
const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        const icon = menuBtn.querySelector("i");

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    });

});
const links = document.querySelectorAll('a[href^="#"]');

links.forEach(function (link) {

    link.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});
const shareBtn = document.querySelector(".primary-btn");
const exploreBtn = document.querySelector(".secondary-btn");

shareBtn.addEventListener("click", function () {

    document.querySelector(".report-section").scrollIntoView({
        behavior: "smooth"
    });

});

exploreBtn.addEventListener("click", function () {

    document.querySelector(".issues").scrollIntoView({
        behavior: "smooth"
    });

});
const form = document.querySelector("form");
const title = document.querySelector('input[type="text"]');
const category = document.querySelector("select");
const story = document.querySelector("textarea");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    if (title.value.trim() === "") {
        alert("Please enter a title.");
        return;
    }

    if (category.selectedIndex === 0) {
        alert("Please select a category.");
        return;
    }

    if (story.value.trim() === "") {
        alert("Please enter your story.");
        return;
    }

    alert("Story submitted successfully!");

    form.reset();

});
const hearts = document.querySelectorAll(".icon");

hearts.forEach(function (heart) {

    heart.addEventListener("click", function () {

        const likes = heart.querySelector(".likes");

        let count = Number(likes.textContent);

        count++;

        likes.textContent = count;

    });

});
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", function () {

    if (window.scrollY > 50) {

        navbar.style.boxShadow = "0 10px 30px rgba(0,0,0,.15)";

    } else {

        navbar.style.boxShadow = "0 2px 10px rgba(0,0,0,.08)";

    }

});