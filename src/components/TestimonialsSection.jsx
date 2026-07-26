import SectionTitle from "./SectionTitle";
import TestimonialCard from "./TestimonialCard";
import { testimonials } from "../data/testimonials";

function TestimonialsSection(){

return(

<section className="py-24 bg-gray-100">

<div className="max-w-7xl mx-auto px-6">

<SectionTitle

subtitle="Testimonials"

title="What Our Customers Say"

/>

<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

{

testimonials.map((item)=>(

<TestimonialCard

key={item.id}

item={item}

/>

))

}

</div>

</div>

</section>

)

}

export default TestimonialsSection;