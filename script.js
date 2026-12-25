document.querySelectorAll(".year").forEach((element) => {
  element.textContent = new Date().getFullYear();
});

const searchInput = document.querySelector("#product-search");
const categoryFilter = document.querySelector("#category-filter");
const productCards = document.querySelectorAll(".product-card");
const noResults = document.querySelector("#no-results");

function filterProducts() {
  if (!searchInput || !categoryFilter) return;

  const searchTerm = searchInput.value.trim().toLowerCase();
  const selectedCategory = categoryFilter.value;
  let visibleCount = 0;

  productCards.forEach((card) => {
    const name = (card.dataset.name || "").toLowerCase();
    const category = card.dataset.category || "";
    const matchesSearch = name.includes(searchTerm);
    const matchesCategory =
      selectedCategory === "all" || category === selectedCategory;
    const shouldShow = matchesSearch && matchesCategory;

    card.hidden = !shouldShow;
    if (shouldShow) visibleCount += 1;
  });

  if (noResults) {
    noResults.hidden = visibleCount !== 0;
  }
}

searchInput?.addEventListener("input", filterProducts);
categoryFilter?.addEventListener("change", filterProducts);
