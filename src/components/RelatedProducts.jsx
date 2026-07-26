import { products } from "../data/products";
import ProductCard from "./ProductCard";

function RelatedProducts() {

  return (

    <section className="py-20 bg-gray-50">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-12">

          Related Products

        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {products.slice(0,4).map((item)=>(

            <ProductCard
              key={item.id}
              product={item}
            />

          ))}

        </div>

      </div>

    </section>

  );
}

export default RelatedProducts;