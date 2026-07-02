const form = document.querySelector("form");

if (form) {
    form.addEventListener("submit", () => {
        alert("در حال ارسال...");
    });
}



const themeBtn = document.getElementById("theme-toggle");

if (themeBtn) {
    themeBtn.addEventListener("click", () => {

        document.body.classList.toggle("dark");

        themeBtn.textContent =
            document.body.classList.contains("dark")
                ? "☀️"
                : "🌙";

    });
}


const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector("nav");

if (menuBtn && nav) {

    menuBtn.addEventListener("click", () => {
        nav.classList.toggle("active");
    });

    document.querySelectorAll("nav a").forEach(link => {
        link.addEventListener("click", () => {
            nav.classList.remove("active");
        });
    });

}


const reveals = document.querySelectorAll(".reveal");

function revealSections() {

    reveals.forEach(section => {

        const top = section.getBoundingClientRect().top;

        if (top < window.innerHeight - 100) {
            section.classList.add("active");
        }

    });

}

window.addEventListener("scroll", revealSections);
window.addEventListener("load", revealSections);


const typing = document.getElementById("typing");

const text =
"طراح سایت | برنامه‌نویس Front-End | HTML • CSS • JavaScript";

let index = 0;

function typeWriter() {

    if (!typing) return;

    if (index < text.length) {

        typing.textContent += text.charAt(index);

        index++;

        setTimeout(typeWriter, 80);

    }

}

window.addEventListener("load", typeWriter);


const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (!topBtn) return;

    topBtn.style.display =
        window.scrollY > 300 ? "block" : "none";

});

if (topBtn) {

    topBtn.addEventListener("click", () => {

        window.scrollTo({

            top: 0,
            behavior: "smooth"

        });

    });

}


const skills = document.getElementById("skills");

let skillsAnimated = false;

window.addEventListener("scroll", () => {

    if (!skills || skillsAnimated) return;

    const top = skills.getBoundingClientRect().top;

    if (top < window.innerHeight - 100) {

        document.querySelector(".html").style.width = "95%";
        document.querySelector(".css").style.width = "90%";
        document.querySelector(".js").style.width = "75%";

        skillsAnimated = true;

    }

});



tsParticles.load("particles-js", {

    background: {
        color: {
            value: "transparent"
        }
    },

    particles: {

        number: {
            value: 70
        },

        color: {
            value: "#2563eb"
        },

        links: {
            enable: true,
            color: "#2563eb",
            distance: 150
        },

        move: {
            enable: true,
            speed: 2
        },

        size: {
            value: 3
        }

    }

});


const counters = document.querySelectorAll(".counter");

const startCounters = () => {

    counters.forEach(counter => {

        const target = Number(counter.dataset.target);

        let count = 0;

        const update = () => {

            count++;

            counter.textContent = count;

            if(count < target){
                setTimeout(update,60);
            }

        };

        update();

    });

};

let counterStarted = false;

window.addEventListener("scroll",()=>{

    const stats = document.getElementById("stats");

    if(!stats || counterStarted) return;

    if(stats.getBoundingClientRect().top < window.innerHeight-100){

        startCounters();

        counterStarted = true;

    }

});

const gallery = document.querySelectorAll(".gallery-img");

const lightbox = document.getElementById("lightbox");

const lightboxImg = document.getElementById("lightbox-img");

const closeBtn = document.getElementById("close");

gallery.forEach(image => {

    image.addEventListener("click", () => {

        lightbox.style.display = "flex";

        lightboxImg.src = image.src;

    });

});

closeBtn.addEventListener("click", () => {

    lightbox.style.display = "none";

});

lightbox.addEventListener("click", (e) => {

    if(e.target === lightbox){

        lightbox.style.display = "none";

    }

});


const works = document.querySelectorAll(".work");

window.addEventListener("scroll", () => {

    works.forEach(work => {

        const top = work.getBoundingClientRect().top;

        if(top < window.innerHeight - 100){

            work.classList.add("show");

        }

    });

});