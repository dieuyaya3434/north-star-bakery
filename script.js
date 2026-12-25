"use strict";

// Show the current year in the footer.
document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = new Date().getFullYear();
});

// Filter products by search text and category.
const searchInput = document.querySelector("#product-search");
const categoryFilter = document.querySelector("#category-filter");
const productCards = Array.from(document.querySelectorAll(".product-card"));
const noResults = document.querySelector("#no-results");

function filterProducts() {
  if (productCards.length === 0) return;

  const searchText = (searchInput?.value || "").trim().toLowerCase();
  const selectedCategory = categoryFilter?.value || "all";
  let visibleCount = 0;

  productCards.forEach((card) => {
    const cardText = card.textContent.toLowerCase();
    const cardCategory = card.dataset.category || "";
    const matchesSearch = cardText.includes(searchText);
    const matchesCategory =
      selectedCategory === "all" || cardCategory === selectedCategory;
    const shouldShow = matchesSearch && matchesCategory;

    card.hidden = !shouldShow;
    if (shouldShow) visibleCount += 1;
  });

  if (noResults) {
    noResults.hidden = visibleCount > 0;
  }
}

searchInput?.addEventListener("input", filterProducts);
categoryFilter?.addEventListener("change", filterProducts);

// Open the visitor's email app with the contact form details.
// This does not send the message automatically.
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const bakeryEmail = "orders@yourbakery.com";

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!contactForm.reportValidity()) return;

  const formData = new FormData(contactForm);
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const message = String(formData.get("message") || "").trim();

  const subject = encodeURIComponent(`Bakery website message from ${name}`);
  const body = encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\n\n${message}`
  );

  if (formStatus) {
    formStatus.textContent =
      "Your email app should open with the message. You will need to press Send there.";
  }

  window.location.href =
    `mailto:${bakeryEmail}?subject=${subject}&body=${body}`;
});

// Rewind audio after playback ends. The visitor can press Play to replay it.
document.querySelectorAll("audio").forEach((audio) => {
  audio.addEventListener("ended", () => {
    audio.currentTime = 0;
  });
});
