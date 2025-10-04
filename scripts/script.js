const toTopBtn = document.getElementById("toTopBtn");
const footer = document.querySelector(".site-footer");

window.addEventListener("scroll", function() {
  // Vis knappen når man scroller >200px
  if (window.scrollY > 200) {
    toTopBtn.classList.add("show");
  } else {
    toTopBtn.classList.remove("show");
  }

  // Stop knappen over footeren
  const footerTop = footer.getBoundingClientRect().top;
  const windowHeight = window.innerHeight;
  const offset = 20; // afstand fra footeren

  if (footerTop < windowHeight) {
    // Flyt knappen op, så den ikke overlapper footeren
    toTopBtn.style.bottom = `${windowHeight - footerTop + offset}px`;
  } else {
    // Normal position
    toTopBtn.style.bottom = "2rem";
  }
});

// Smooth scroll til toppen
function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

const hamburger = document.getElementById('hamburger');
const navbar = document.getElementById('navbar');

hamburger.addEventListener('click', () => {
    navbar.classList.toggle('active');
    hamburger.classList.toggle('open');
});
