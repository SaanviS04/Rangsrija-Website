
// Highlight the navigation link for the section being viewed
const sections = document.querySelectorAll("main section");
const navLinks = document.querySelectorAll(".navigation a");

window.addEventListener("scroll", () => {
  let currentSection = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 130;

    if (window.scrollY >= sectionTop) {
      currentSection = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");

    if (link.getAttribute("href") === "#" + currentSection) {
      link.classList.add("active");
    }
  });
});

// Open product photographs in a larger view
const productImages = document.querySelectorAll(".product-card img");

productImages.forEach(image => {
  image.addEventListener("click", () => {
    const lightbox = document.createElement("div");
    lightbox.className = "lightbox";

    const enlargedImage = document.createElement("img");
    enlargedImage.src = image.src;
    enlargedImage.alt = image.alt;

    lightbox.appendChild(enlargedImage);
    document.body.appendChild(lightbox);

    lightbox.addEventListener("click", () => {
      lightbox.remove();
    });
  });
});

// A small welcome message in the browser console
console.log("Welcome to Rangsrija — Art in Every Thread.");
