const toggleBtn = document.getElementById("menu-toggle");
const sidebar = document.querySelector("nav");
const hero = document.querySelector(".hero");
const footer = document.querySelector("footer");

toggleBtn.addEventListener("click", () => {
  sidebar.classList.toggle("expanded");
  hero.classList.toggle("expanded");
  footer.classList.toggle("expanded");
});
