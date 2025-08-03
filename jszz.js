// script.js

document.addEventListener("DOMContentLoaded", () => {
  const heroTitle = document.querySelector(".hero-title");
  const heroSubtitle = document.querySelector(".hero-subtitle");

  // Scroll reveal for hero content
  const revealOnScroll = (element) => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = 1;
          entry.target.style.transform = "translateY(0)";
        }
      },
      {
        threshold: 0.1,
      }
    );
    observer.observe(element);
  };

  revealOnScroll(heroTitle);
  revealOnScroll(heroSubtitle);

  // Optional: Dark mode toggle
  const toggle = document.createElement("button");
  toggle.textContent = "Toggle Dark Mode";
  toggle.style.cssText = "position: fixed; bottom: 20px; right: 20px; padding: 10px 15px; background: #3f3d56; color: white; border: none; border-radius: 5px; cursor: pointer; z-index: 999;";
  document.body.appendChild(toggle);

  toggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
  });
});
