document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("search-input");
  const cards = document.querySelectorAll(".property-card");

  searchInput.addEventListener("input", () => {
    const term = searchInput.value.toLowerCase();

    cards.forEach((card) => {
      const keywords = card.getAttribute("data-keywords").toLowerCase();
      if (keywords.includes(term)) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});