import { useState } from "react";
import ProductBanner from "../components/ProductBanner";
import ProductFilter from "../components/ProductFilter";
import ProductGrid from "../components/ProductGrid";
import ProductPagination from "../components/ProductPagination";
import ProductCTA from "../components/ProductCTA";
import { products } from "../data/products";

function Products() {
  const [search, setSearch] = useState("");

  const filteredProducts = products.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <ProductBanner />

      <div className="max-w-7xl mx-auto px-6 py-8">
        <input
          type="text"
          placeholder="Search Jewellery..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border rounded-lg p-4"
        />
      </div>

      <ProductFilter />

      <ProductGrid products={filteredProducts} />

      <ProductPagination />

      <ProductCTA />
    </>
  );
}

export default Products;