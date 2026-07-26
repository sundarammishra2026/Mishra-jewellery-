import ProductCard from "./ProductCard";
import SectionTitle from "./SectionTitle";
import { products } from "../data/products";

function ProductsSection(){

return(

<section className="py-24 bg-gray-100">

<div className="max-w-7xl mx-auto px-6">

<SectionTitle

subtitle="Our Collection"

title="Featured Jewellery"

/>

<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

{

products.map((item)=>(

<ProductCard

key={item.id}

product={item}

/>

))

}

</div>

</div>

</section>

)

}

export default ProductsSection;