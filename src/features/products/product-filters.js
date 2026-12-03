export function getFilteredProducts(
    products,
    { searchTerm = "", category = "all", sortOrder = "default" } = {},
) {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    const filteredProducts = products.filter((product) => {
        const matchesSearch = product.name
            .toLowerCase()
            .includes(normalizedSearch);

        const matchesCategory =
            category === "all" || product.category === category;

        return matchesSearch && matchesCategory;
    });

    if (sortOrder === "price-asc") {
        filteredProducts.sort((a, b) => a.priceCents - b.priceCents);
    } else if (sortOrder === "price-desc") {
        filteredProducts.sort((a, b) => b.priceCents - a.priceCents);
    }

    return filteredProducts;
}
