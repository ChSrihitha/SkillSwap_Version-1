// Smooth scroll to CTA when Get Started clicked
document.querySelectorAll(".btn-primary, .btn-cta").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelector(".cta").scrollIntoView({
      behavior: "smooth"
    });
  });
});