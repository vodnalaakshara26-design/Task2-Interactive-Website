// Dark Mode
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.innerHTML = "☀️ Light Mode";
    } else {
        themeBtn.innerHTML = "🌙 Dark Mode";
    }
});

// Back to Top
const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function () {
    if (window.scrollY > 200) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
});

topBtn.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// Hamburger Menu
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", function () {
    if (menu.style.display === "block") {
        menu.style.display = "none";
    } else {
        menu.style.display = "block";
    }
});
// Image Slider
const images = [
    "images/image1.png",
    "images/image2.png",
    "images/image3.png"
];

let currentImage = 0;

const slider = document.getElementById("slider");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

nextBtn.addEventListener("click", function () {
    currentImage++;

    if (currentImage >= images.length) {
        currentImage = 0;
    }

    slider.src = images[currentImage];
});

prevBtn.addEventListener("click", function () {
    currentImage--;

    if (currentImage < 0) {
        currentImage = images.length - 1;
    }

    slider.src = images[currentImage];
});
// Modal Popup
const openModal = document.getElementById("openModal");
const closeModal = document.getElementById("closeModal");
const modal = document.getElementById("modal");

// Open popup
openModal.addEventListener("click", function () {
    modal.style.display = "block";
});

// Close popup when Close button is clicked
closeModal.addEventListener("click", function () {
    modal.style.display = "none";
});

// Close popup when clicking outside the popup
window.addEventListener("click", function (event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
});
// Form Validation
const form = document.getElementById("myForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if(name === "" || email === "" || password === ""){
        alert("Please fill in all fields.");
    }
    else{
        alert("Form submitted successfully!");
    }

});