import { FaStar } from "react-icons/fa";

function TestimonialCard({ item }) {

return(

<div className="bg-white shadow-lg rounded-xl p-8 hover:shadow-2xl duration-300">

<div className="flex justify-center gap-1 text-yellow-500 mb-5">

{

Array.from({length:item.rating}).map((_,index)=>(

<FaStar key={index}/>

))

}

</div>

<p className="text-gray-600 italic">

"{item.review}"

</p>

<h3 className="mt-6 text-xl font-bold">

{item.name}

</h3>

<p className="text-gray-500">

{item.designation}

</p>

</div>

)

}

export default TestimonialCard;