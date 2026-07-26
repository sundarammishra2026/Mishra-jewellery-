import gallery from "../data/gallery";

function GalleryGrid(){

return(

<section className="py-20">

<div className="max-w-7xl mx-auto px-6">

<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

{

gallery.map((item)=>(

<div
key={item.id}
className="overflow-hidden rounded-2xl shadow-lg group"
>

<img

src={item.image}

alt={item.title}

className="w-full h-80 object-cover group-hover:scale-110 transition duration-500"

/>

<div className="p-6">

<h3 className="text-2xl font-bold">

{item.title}

</h3>

<p className="text-yellow-600">

{item.category}

</p>

</div>

</div>

))

}

</div>

</div>

</section>

)

}

export default GalleryGrid;