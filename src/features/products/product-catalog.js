export function createProductCatalog(container, products) {
    const currencyFormatter = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
    });

    function createProductCard(product) {
        const article = document.createElement("article");
        article.className = "product-card";

        const imageWrap = document.createElement("div");
        imageWrap.className = "product-image-wrap";

        if (product.tag) {
            const tag = document.createElement("span");
            tag.className = product.tagVariant
                ? `product-tag ${product.tagVariant}`
                : "product-tag";
            tag.textContent = product.tag;
            imageWrap.append(tag);
        }

        const image = document.createElement("img");
        image.src = product.image;
        image.alt = product.alt;
        image.loading = "lazy";
        imageWrap.append(image);

        const info = document.createElement("div");
        info.className = "product-info";

        const details = document.createElement("div");

        const category = document.createElement("p");
        category.className = "product-category";
        category.textContent = product.category.toUpperCase();

        const name = document.createElement("h3");
        name.textContent = product.name;

        details.append(category, name);

        const price = document.createElement("p");
        price.className = "product-price";
        price.textContent = currencyFormatter.format(product.priceCents / 100);

        info.append(details, price);

        const button = document.createElement("button");
        button.className = "add-to-bag-button";
        button.type = "button";
        button.dataset.productId = product.id;

        const buttonText = document.createTextNode("Add to bag ");
        const plus = document.createElement("span");
        plus.setAttribute("aria-hidden", "true");
        plus.textContent = "+";

        button.append(buttonText, plus);

        article.append(imageWrap, info, button);

        return article;
    }

    function render(visibleProducts = products) {
        const cards = visibleProducts.map(createProductCard);
        container.replaceChildren(...cards);
    }

    render();

    return { render };
}
