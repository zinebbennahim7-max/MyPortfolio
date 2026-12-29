
/* =====================================
   ZAINAB PORTFOLIO - JAVASCRIPT
===================================== */

/* 1. DARK / LIGHT MODE */

const themeToggle = document.getElementById("themeToggle");

const savedTheme = localStorage.getItem("portfolioTheme");

if (savedTheme === "dark") {
  document.body.classList.add("dark");
}

function updateThemeIcon() {
  if (themeToggle) {
    themeToggle.textContent =
      document.body.classList.contains("dark") ? "☀" : "☾";
  }
}

updateThemeIcon();

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    const currentTheme =
      document.body.classList.contains("dark") ? "dark" : "light";

    localStorage.setItem("portfolioTheme", currentTheme);

    updateThemeIcon();
  });
}


/* 2. MOBILE MENU */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {

  menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");

    menuToggle.textContent =
      navMenu.classList.contains("active") ? "✕" : "☰";
  });

  const navLinks = navMenu.querySelectorAll("a");

  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active");
      menuToggle.textContent = "☰";
    });
  });

}


/* 3. SCROLL REVEAL ANIMATIONS */

const revealElements = document.querySelectorAll("[data-reveal]");

if ("IntersectionObserver" in window) {

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");

          observer.unobserve(entry.target);
        }

      });

    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -30px 0px"
    }
  );

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });

} else {

  revealElements.forEach(element => {
    element.classList.add("revealed");
  });

}


/* 4. AUTOMATIC COPYRIGHT YEAR */

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


/* 5. PROJECT LINKS */

const projectLinks = {

  stock: "",

  recipe: "",

  aqua: "https://zinebbennahim7-max.github.io/AquaReminder/"

};

function setupProjectLink(elementId, url) {

  const element = document.getElementById(elementId);

  if (!element) return;

  if (url) {

    element.href = url;
    element.target = "_blank";
    element.rel = "noopener noreferrer";

  } else {

    element.addEventListener("click", event => {
      event.preventDefault();

      alert("Project link will be added soon! 💗");
    });

  }

}

setupProjectLink("stockLink", projectLinks.stock);

setupProjectLink("recipeLink", projectLinks.recipe);

setupProjectLink("aquaLink", projectLinks.aqua);


/* 6. CV DOWNLOAD */

const heroCv = document.getElementById("heroCv");

if (heroCv) {

  heroCv.addEventListener("click", event => {

    event.preventDefault();

    alert("Your CV PDF will be connected here soon! 💗");

  });

}


/* 7. SOCIAL MEDIA LINKS */

const socialLinks = {

  github: "",

  linkedin: ""

};

function setupSocialLink(elementId, url) {

  const element = document.getElementById(elementId);

  if (!element) return;

  if (url) {

    element.href = url;
    element.target = "_blank";
    element.rel = "noopener noreferrer";

  } else {

    element.addEventListener("click", event => {

      event.preventDefault();

      alert("Social media link will be added soon! 💗");

    });

  }

}

setupSocialLink("githubLink", socialLinks.github);

setupSocialLink("linkedinLink", socialLinks.linkedin);


/* 8. SMOOTH SCROLL */

document.querySelectorAll('a[href^="#"]').forEach(link => {

  link.addEventListener("click", event => {

    const targetId = link.getAttribute("href");

    if (targetId === "#") return;

    const target = document.querySelector(targetId);

    if (target) {

      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });

    }

  });

});


/* 9. CONSOLE MESSAGE */

console.log(
  "%c Welcome to Zainab's Portfolio! 💗 ",
  "background: #bd8178; color: white; padding: 10px; border-radius: 8px; font-weight: bold;"
);
