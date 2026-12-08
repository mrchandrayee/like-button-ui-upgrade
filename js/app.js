(() => {
  const status = document.querySelector(".status");

  function burst(button) {
    const layer = button.querySelector(".particles");
    layer.replaceChildren();
    for (let i = 0; i < 10; i++) {
      const dot = document.createElement("i");
      const angle = (Math.PI * 2 * i) / 10;
      const distance = 25 + (i % 3) * 6;
      dot.className = "particle";
      dot.style.setProperty("--x", `${50 + Math.cos(angle) * 8}%`);
      dot.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
      dot.style.setProperty("--dy", `${Math.sin(angle) * distance}px`);
      dot.style.setProperty("--r", `${i * 31}deg`);
      layer.appendChild(dot);
    }
    window.setTimeout(() => layer.replaceChildren(), 750);
  }

  document.querySelectorAll(".like-control").forEach(button => {
    button.addEventListener("click", () => {
      const liked = button.getAttribute("aria-pressed") !== "true";
      button.setAttribute("aria-pressed", String(liked));
      const premium = button.classList.contains("premium-like");
      if (liked && premium) burst(button);
      const type = premium ? "Premium" : "Basic";
      status.textContent = `${type} Like Button: ${liked ? "Liked" : "Unliked"}.`;
    });
  });
})();