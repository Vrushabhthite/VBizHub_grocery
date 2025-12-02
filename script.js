document.addEventListener("DOMContentLoaded", () => {
  const searchBox = document.getElementById("searchBox");
  const sortSelect = document.getElementById("sortSelect");
  const categorySelect = document.getElementById("categorySelect");
  const container = document.querySelector(".grid-container");
  const allProducts = Array.from(document.querySelectorAll(".grid-item"));

  let currentCategory = "";
  let currentSearch = "";
  let currentSort = "";

  // --------------------------
  // ⭐ Main Rendering Function
  // --------------------------
  function renderProducts() {
    let filtered = [...allProducts];

    // 1️⃣ Filter Category
    if (currentCategory !== "") {
      filtered = filtered.filter((p) => {
        const category = p.getAttribute("data-category")?.toLowerCase() || "";
        return category === currentCategory;
      });
    }

    // 2️⃣ Search Filter
    if (currentSearch !== "") {
      filtered = filtered.filter((p) => {
        const text = p.innerText.toLowerCase();
        return text.includes(currentSearch);
      });
    }

    // 3️⃣ Sort by Price
    if (currentSort !== "") {
      filtered.sort((a, b) => {
        const priceA = parseFloat(a.querySelector("h1").innerText.replace(/[^\d]/g, ""));
        const priceB = parseFloat(b.querySelector("h1").innerText.replace(/[^\d]/g, ""));
        return currentSort === "asc" ? priceA - priceB : priceB - priceA;
      });
    }

    // 4️⃣ Render
    container.innerHTML = "";

    if (filtered.length === 0) {
      container.innerHTML = `<h2 style="text-align:center; color:gray;">No products found</h2>`;
      return;
    }

    filtered.forEach((p) => {
      p.style.opacity = "0";   // fade animation start
      container.appendChild(p);

      setTimeout(() => {
        p.style.transition = "0.3s";
        p.style.opacity = "1"; // fade animation end
      }, 50);
    });
  }

  // --------------------------
  // ⭐ Event Listeners
  // --------------------------

  // Search
  searchBox.addEventListener("keyup", () => {
    currentSearch = searchBox.value.toLowerCase().trim();
    renderProducts();
  });

  // Category
  categorySelect.addEventListener("change", () => {
    currentCategory = categorySelect.value.toLowerCase();
    renderProducts();
  });

  // Sort
  sortSelect.addEventListener("change", () => {
    currentSort = sortSelect.value;
    renderProducts();
  });

  // Initial Display
  renderProducts();
});
