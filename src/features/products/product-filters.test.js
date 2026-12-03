import { describe, expect, it } from "vitest";
import { getFilteredProducts } from "./product-filters.js";

const products = [
    {
        id: "lamp",
        name: "Forma Table Lamp",
        category: "Home objects",
        priceCents: 8900,
    },
    {
        id: "vase",
        name: "Sunday Ceramic Vase",
        category: "Home objects",
        priceCents: 4200,
    },
    {
        id: "tote",
        name: "Daily Form Tote",
        category: "Everyday carry",
        priceCents: 6800,
    },
    {
        id: "watch",
        name: "Classic Everyday Watch",
        category: "Accessories",
        priceCents: 12000,
    },
];

describe("Product filters", () => {
    it("searches products by name", () => {
        const result = getFilteredProducts(products, {
            searchTerm: "lamp",
        });

        expect(result.map((product) => product.id)).toEqual(["lamp"]);
    });

    it("searches without case sensitivity", () => {
        const result = getFilteredProducts(products, {
            searchTerm: "WATCH",
        });

        expect(result.map((product) => product.id)).toEqual(["watch"]);
    });

    it("filters products by category", () => {
        const result = getFilteredProducts(products, {
            category: "Home objects",
        });

        expect(result.map((product) => product.id)).toEqual(["lamp", "vase"]);
    });

    it("combines search and category filters", () => {
        const result = getFilteredProducts(products, {
            searchTerm: "watch",
            category: "Accessories",
        });

        expect(result.map((product) => product.id)).toEqual(["watch"]);
    });

    it("sorts products by ascending price", () => {
        const result = getFilteredProducts(products, {
            sortOrder: "price-asc",
        });

        expect(result.map((product) => product.id)).toEqual([
            "vase",
            "tote",
            "lamp",
            "watch",
        ]);
    });

    it("sorts products by descending price", () => {
        const result = getFilteredProducts(products, {
            sortOrder: "price-desc",
        });

        expect(result.map((product) => product.id)).toEqual([
            "watch",
            "lamp",
            "tote",
            "vase",
        ]);
    });

    it("does not modify the original products array", () => {
        const originalOrder = products.map((product) => product.id);

        getFilteredProducts(products, {
            sortOrder: "price-desc",
        });

        expect(products.map((product) => product.id)).toEqual(originalOrder);
    });

    it("returns an empty array when no products match", () => {
        const result = getFilteredProducts(products, {
            searchTerm: "nonexistent",
        });

        expect(result).toEqual([]);
    });
});
