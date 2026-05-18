const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});

const hiddenElements = document.querySelectorAll(
    ".hidden-up, .hidden-left, .hidden-right, .hidden-scale"
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

});

hiddenElements.forEach((el) => observer.observe(el));

const menuToggle = document.querySelector(".menu-toggle");

const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    menuToggle.classList.toggle("active");
});

const loginModal = document.querySelector(".login-modal");

const openModalBtn = document.querySelector(".btn-login");

const openAccountBtn = document.querySelector(".btn-account");

const closeModalBtn = document.querySelector(".close-modal");

openModalBtn.addEventListener("click", () => {
    loginModal.classList.add("active");
});

openAccountBtn.addEventListener("click", () => {

    loginModal.classList.add("active");

});

closeModalBtn.addEventListener("click", () => {
    loginModal.classList.remove("active");
});

window.addEventListener("click", (e) => {
    if (e.target === loginModal){
        loginModal.classList.remove("active");
    }
});

const loginForm = document.querySelector(".login-form");

const toast = document.querySelector(".toast");

const loginButton = document.querySelector(".btn-login-submit");

const buttonText = document.querySelector(".btn-text");

loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    loginButton.disabled = true;
    buttonText.textContent = "Entrando...";
    setTimeout(() => {
        loginModal.classList.remove("active");
        toast.classList.add("show");
        loginButton.disabled = false;
        buttonText.textContent = "Entrar";
        setTimeout(() => {
            toast.classList.remove("show");
        }, 3000);
    }, 2000);
});

const themeToggle = document.querySelector(".theme-toggle");

/* Verifica tema salvo */

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {

    document.body.classList.add("light-mode");

    themeToggle.textContent = "☀️";

}

/* Trocar Tema */

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    /* SE LIGHT MODE */
    if (document.body.classList.contains("light-mode")) {

        localStorage.setItem("theme", "light");

        themeToggle.textContent = "☀️";

    } else {

        localStorage.setItem("theme", "dark");

        themeToggle.textContent = "🌙";

    }

});

/* Counters */

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            const counter = entry.target;
            const target = +counter.dataset.target;
            let current = 0;
            const increment = target / 100;
            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    counter.textContent = Math.floor(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target;
                }
            };
            updateCounter();
            counterObserver.unobserve(counter);
        }
    });
});
counters.forEach((counter) => {
    counterObserver.observe(counter);
});

/* 3D Card Effect */

const interactiveCards = document.querySelectorAll(
    ".benefit-card, .service-card, .testimonial-card, .about-box"
);

interactiveCards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / 25) * -1;
        const rotateY = ((x - centerX) /25);
        card.style.transform = `
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        translateY(-5px)
        `;  
    });
    card.addEventListener("mouseleave", () => {
        card.style.transform = `
        rotateX(0)
        rotateY(0)
        translateY(0)
        `;
    });
});

/* Glow Effect */
interactiveCards.forEach((card) => {
    const glow = document.createElement("div");
    glow.classList.add("card-glow");
    card.appendChild(glow);
    card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        glow.style.left = `${x}px`;
        glow.style.top = `${y}px`;
        glow.style.opacity = "1";
    });
    card.addEventListener("mouseleave", () => {
        glow.style.opacity = "0"
    });
});

/* Scroll Progress */
const progressBar = document.querySelector(".scroll-progress");
window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;

    const documentHeight =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;

    const scrollPercent = 
    (scrollTop / documentHeight) * 100;

    progressBar.style.width = `${scrollPercent}%`
});

/* Loader */
const loader = document.querySelector(".loader");
window.addEventListener("load", () => {
    setTimeout(() => {
        loader.classList.add("hidden");
    }, 1800);
});

/* Magnetic Button */
const magneticButtons = document.querySelectorAll(
    ".btn-primary, .btn-secundary, .btn-account, .btn-login, .btn-login-submit"
);

magneticButtons.forEach((Button) => {
    buttonText.addEventListener("mousemove", (e) => {
        const rect = buttonText.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const moveX = (x - rect.width / 2) / 8;
        const moveY = (y - rect.height / 2) / 8;

        buttonText.style.transform = `
        translate(${moveX}px, ${moveY}px)
        `;
    });
    buttonText.addEventListener("mouseleave", () => {
        buttonText.style.transform = `
        translate(0, 0)
        `;
    });
});