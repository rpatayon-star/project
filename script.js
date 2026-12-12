const backgrounds = document.querySelectorAll(".background");
const dots = document.querySelectorAll(".dot");

const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

let currentIndex = 0;

function showSlide(index) {

    backgrounds[currentIndex].classList.remove("active");
    dots[currentIndex].classList.remove("active");

    currentIndex = (index + backgrounds.length) % backgrounds.length;

    backgrounds[currentIndex].classList.add("active");
    dots[currentIndex].classList.add("active");

}

nextBtn.addEventListener("click", function() {
    showSlide(currentIndex + 1);
});

prevBtn.addEventListener("click", function() {
    showSlide(currentIndex - 1);
});

dots.forEach(function(dot, index) {

    dot.addEventListener("click", function() {
        showSlide(index);
    });

});

setInterval(function() {
    showSlide(currentIndex + 1);
}, 5000);

const navLinks = document.querySelectorAll(".navbar nav a");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.forEach(function(item) {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Thank you! Your message has been received.");

    contactForm.reset();

});


const skillButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const skill = button.getAttribute("data-skill");
        const percent = Number(button.getAttribute("data-percent"));

        // Display selected skill
        selectedSkill.textContent = skill;

        // Display percentage
        skillPercentage.textContent = percent + "%";

        // Update progress bar
        skillProgress.style.width = percent + "%";

        // Update circular progress
        skillCircle.style.background =
            "conic-gradient(#258BFF " +
            (percent * 3.6) +
            "deg, #263550 0deg)";

        // Display skill status
        skillStatus.textContent =
            percent >= 85 ? "Excellent Progress" :
            percent >= 70 ? "Good Progress" :
            percent >= 50 ? "Developing Skill" :
            "Needs Improvement";

        // Remove active class from all buttons
        skillButtons.forEach(function(item) {
            item.classList.remove("active");
        });

        // Highlight selected skill
        button.classList.add("active");

    });

});
