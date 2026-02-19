// Footer years (works on both pages)
const y1 = document.getElementById("year");
const y2 = document.getElementById("year2");
const year = new Date().getFullYear();
if (y1) y1.textContent = year;
if (y2) y2.textContent = year;

// Mobile menu (only exists on resume.html)
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

if (menuBtn && mobileMenu) {
  menuBtn.addEventListener("click", () => {
    const isOpen = menuBtn.getAttribute("aria-expanded") === "true";
    menuBtn.setAttribute("aria-expanded", String(!isOpen));
    mobileMenu.hidden = isOpen;
  });

  mobileMenu.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => {
      mobileMenu.hidden = true;
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}
