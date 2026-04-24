// =======================
// INTRO (session-based)
// =======================

const intro = document.getElementById("intro");
const enterBtn = document.getElementById("enterBtn");

// თუ უკვე შევიდა ამ session-ში → აღარ აჩვენოს intro
if (sessionStorage.getItem("entered") === "true") {
    if (intro) intro.style.display = "none";
    document.body.style.overflow = "auto";
}

// YES ღილაკი
if (intro && enterBtn) {
    enterBtn.onclick = () => {
        // ვინახავთ session-ში (მხოლოდ ამ გახსნაზე იმუშავებს)
        sessionStorage.setItem("entered", "true");

        intro.style.opacity = "0";

        setTimeout(() => {
            intro.style.display = "none";
            document.body.style.overflow = "auto";
        }, 800);
    };
}


// =======================
// MENU TOGGLE
// =======================

const menu = document.getElementById("menu");
const menuBtn = document.getElementById("menuBtn");

if (menuBtn && menu) {
    menuBtn.onclick = () => {
        menu.classList.toggle("active");
    };
}


// =======================
// SUBMENU (Works dropdown)
// =======================

const hasSub = document.querySelector(".has-sub");
const submenu = document.querySelector(".submenu");

if (hasSub && submenu) {
    hasSub.onclick = () => {
        submenu.classList.toggle("open");
    };
}

const slides = document.querySelectorAll(".slides img");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let index = 0;
let interval;

if (slides.length > 0 && nextBtn && prevBtn) {
    // სლაიდის ჩვენება
    function showSlide(i) {
        slides.forEach(slide => slide.classList.remove("active"));
        slides[i].classList.add("active");
    }

    // next
    function nextSlide() {
        index = (index + 1) % slides.length;
        showSlide(index);
    }

    // prev
    function prevSlide() {
        index = (index - 1 + slides.length) % slides.length;
        showSlide(index);
    }

    // ღილაკები
    nextBtn.addEventListener("click", () => {
        nextSlide();
        resetAuto();
    });

    prevBtn.addEventListener("click", () => {
        prevSlide();
        resetAuto();
    });

    // autoplay (ყოველ 2 წამში)
    function startAuto() {
        interval = setInterval(nextSlide, 2000);
    }

    // reset როცა მომხმარებელი დააჭერს
    function resetAuto() {
        clearInterval(interval);
        startAuto();
    }

    // стартი
    startAuto();
} else {
    console.log("No slide elements on this page, skipping slider initialization.");
}