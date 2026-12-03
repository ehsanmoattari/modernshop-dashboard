import "../styles/main.css";
import { createCart } from "../features/cart/cart.js";
import { createCartUI } from "../features/cart/cart-ui.js";
import { products } from "../data/products.js";
import { createProductCatalog } from "../features/products/product-catalog.js";
import { getFilteredProducts } from "../features/products/product-filters.js";

document.documentElement.dataset.app = "storefront";

// Shopping cart
const cart = createCart();
const cartUI = createCartUI(cart);


const productGrid = document.querySelector("#product-grid");
const productCatalog = createProductCatalog(productGrid, products);

const productSearch = document.querySelector("#product-search");
const categoryFilter = document.querySelector("#category-filter");
const catalogResults = document.querySelector("#catalog-results");
const sortFilter = document.querySelector("#sort-filter");
const clearFiltersButton = document.querySelector("#clear-filters");

function filterProducts() {
    const filteredProducts = getFilteredProducts(products, {
        searchTerm: productSearch.value,
        category: categoryFilter.value,
        sortOrder: sortFilter.value,
    });

    productCatalog.render(filteredProducts);

    productGrid.classList.toggle("is-empty", filteredProducts.length === 0);

    if (filteredProducts.length === 0) {
        catalogResults.textContent =
            "No products found. Try different filters.";
    } else {
        catalogResults.textContent = `${filteredProducts.length} products found`;
    }
}

productSearch.addEventListener("input", filterProducts);
categoryFilter.addEventListener("change", filterProducts);
sortFilter.addEventListener("change", filterProducts);
clearFiltersButton.addEventListener("click", () => {
    productSearch.value = "";
    categoryFilter.value = "all";
    sortFilter.value = "default";

    filterProducts();
});

const cartButton = document.querySelector(".cart-link");
const cartFeedback = document.querySelector(".cart-feedback");

cartButton.addEventListener("click", () => {
    cartUI.open();
});

productGrid.addEventListener("click", (event) => {
    const button = event.target.closest(".add-to-bag-button");

    if (!button || !productGrid.contains(button)) {
        return;
    }

    const productId = button.dataset.productId;
    const product = products.find((item) => item.id === productId);

    if (!product) {
        cartFeedback.textContent = "This product could not be found.";
        return;
    }

    const added = cart.add(productId);

    if (!added) {
        cartFeedback.textContent = "This product could not be added.";
        return;
    }

    cartUI.render();
    cartFeedback.textContent = `${product.name} added to your bag.`;
});

// Mobile navigation
const menuToggle = document.querySelector(".menu-toggle");
const mobileNavigation = document.querySelector(".mobile-navigation");

if (menuToggle && mobileNavigation) {
    const closeMenu = () => {
        mobileNavigation.hidden = true;
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
    };

    menuToggle.addEventListener("click", () => {
        const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";

        if (isExpanded) {
            closeMenu();
            return;
        }

        mobileNavigation.hidden = false;
        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.setAttribute("aria-label", "Close navigation menu");
    });

    mobileNavigation.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !mobileNavigation.hidden) {
            closeMenu();
            menuToggle.focus();
        }
    });
}
