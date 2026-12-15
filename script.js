
// Shared interactions for all BETNA pages.
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.textContent = open ? "×" : "☰";
  });
  navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.textContent = "☰";
  }));
}

// Back-to-top control.
const backTop = document.querySelector(".back-top");
if (backTop) {
  window.addEventListener("scroll", () => backTop.classList.toggle("visible", window.scrollY > 450));
  backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

// Menu category filters.
const filterButtons = document.querySelectorAll(".filter-btn");
const menuCards = document.querySelectorAll(".menu-card");
filterButtons.forEach(button => button.addEventListener("click", () => {
  filterButtons.forEach(item => item.classList.remove("active"));
  button.classList.add("active");
  const selected = button.dataset.filter;
  menuCards.forEach(card => {
    card.hidden = selected !== "all" && card.dataset.category !== selected;
  });
}));

// Interactive review stars.
let chosenRating = 0;
const ratingButtons = document.querySelectorAll(".rating-select button");
const ratingValue = document.querySelector("#rating-value");
function paintStars(value) {
  ratingButtons.forEach(star => {
    const active = Number(star.dataset.value) <= value;
    star.classList.toggle("selected", active);
    star.setAttribute("aria-pressed", String(Number(star.dataset.value) === value));
  });
}
ratingButtons.forEach(star => {
  star.addEventListener("click", () => {
    chosenRating = Number(star.dataset.value);
    if (ratingValue) ratingValue.value = String(chosenRating);
    paintStars(chosenRating);
  });
  star.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") { event.preventDefault(); star.click(); }
  });
});

// Review submissions are displayed in this page only; no database is connected.
const reviewForm = document.querySelector("#review-form");
if (reviewForm) {
  reviewForm.addEventListener("submit", event => {
    event.preventDefault();
    const name = document.querySelector("#review-name").value.trim();
    const message = document.querySelector("#review-text").value.trim();
    const feedback = document.querySelector("#review-feedback");
    if (!name || !message || chosenRating < 1) {
      feedback.textContent = "Please enter your name, write a review, and select a star rating.";
      feedback.style.color = "#a33b2d";
      return;
    }
    const card = document.createElement("article");
    card.className = "review-card fade-in";
    const stars = "★".repeat(chosenRating) + "☆".repeat(5 - chosenRating);
    const title = document.createElement("h3");
    title.textContent = name;
    const rating = document.createElement("div");
    rating.className = "stars";
    rating.textContent = stars;
    const copy = document.createElement("p");
    copy.textContent = message;
    const tag = document.createElement("span");
    tag.className = "demo-label";
    tag.textContent = "Session submission";
    card.append(tag, rating, title, copy);
    document.querySelector("#reviews-list").prepend(card);
    reviewForm.reset();
    chosenRating = 0;
    if (ratingValue) ratingValue.value = "";
    paintStars(0);
    feedback.textContent = "Thank you! Your review is visible in this browser session only.";
    feedback.style.color = "#476b3a";
  });
}

// Contact form validates fields locally. It does not send or store messages.
const contactForm = document.querySelector("#contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", event => {
    event.preventDefault();
    const feedback = document.querySelector("#contact-feedback");
    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      feedback.textContent = "Please complete all required fields with valid information.";
      feedback.style.color = "#a33b2d";
      return;
    }
    feedback.textContent = "Your form is valid. This demo does not send messages; connect a backend or form service for delivery.";
    feedback.style.color = "#476b3a";
    contactForm.reset();
  });
}


// If a remote food photo cannot be reached, show a designed local fallback instead
// of the browser's broken-image icon. This does not replace the real photograph.
document.querySelectorAll("img").forEach(image => {
  image.addEventListener("error", () => {
    if (image.dataset.fallbackApplied) return;
    image.dataset.fallbackApplied = "true";
    image.src = "images/photo-unavailable.svg";
    image.alt = image.alt + " (photo temporarily unavailable)";
  }, { once: true });
});
