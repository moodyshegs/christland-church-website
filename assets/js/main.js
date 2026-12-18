
/* =================================
   CHRISTLAND CHRISTIAN CENTRE
   MAIN WEBSITE JAVASCRIPT
================================= */

/* MOBILE NAVIGATION */

function toggleMenu() {
  const navigation = document.getElementById("navigation");

  if (navigation) {
    navigation.classList.toggle("open");
  }
}

function closeMenu() {
  const navigation = document.getElementById("navigation");

  if (navigation) {
    navigation.classList.remove("open");
  }
}

/* AUTOMATIC COPYRIGHT YEAR */

document.addEventListener("DOMContentLoaded", function () {
  const yearElements = document.querySelectorAll(".copyright-year");

  yearElements.forEach(function (element) {
    element.textContent = new Date().getFullYear();
  });

  /* CLOSE MOBILE MENU WHEN A LINK IS CLICKED */

  document.querySelectorAll(".main-nav a").forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });
});
