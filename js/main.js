// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
  anchor.addEventListener("click", function (e) {
    var targetId = this.getAttribute("href");
    if (targetId === "#") return;

    var target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// Header background on scroll
var header = document.querySelector(".header");
window.addEventListener("scroll", function () {
  if (window.scrollY > 50) {
    header.style.background = "rgba(15, 15, 26, 0.98)";
  } else {
    header.style.background = "rgba(15, 15, 26, 0.9)";
  }
});
