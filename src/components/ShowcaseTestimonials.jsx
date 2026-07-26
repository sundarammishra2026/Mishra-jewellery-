import { FaStar } from "react-icons/fa";

const testimonials = [
  {
    id: 1,
    name: "Priya Sharma",
    city: "Delhi",
    review:
      "Amazing jewellery quality and beautiful finishing. Highly recommended.",
  },
  {
    id: 2,
    name: "Anjali Verma",
    city: "Lucknow",
    review:
      "Luxury designs with affordable pricing. I loved the bridal collection.",
  },
  {
    id: 3,
    name: "Neha Singh",
    city: "Noida",
    review:
      "Excellent customer service and fast delivery. Will definitely buy again.",
  },
];

function ShowcaseTestimonials() {
  return (
    <section className="py-24 bg-gray-50">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-14">

          <p className="uppercase tracking-[5px] text-yellow-600 font-semibold">
            Testimonials
          </p>

          <h2 className="text-5xl font-bold mt-4">
            What Our Customers Say
          </h2>

        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {testimonials.map((item) => (

            <div
              key={item.id}
              className="bg-white rounded-2xl shadow-lg p-8 hover:-translate-y-2 transition duration-300"
            >

              <div className="flex text-yellow-500 mb-5">

                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />

              </div>

              <p className="text-gray-600 leading-7">
                "{item.review}"
              </p>

              <h3 className="mt-8 text-xl font-bold">
                {item.name}
              </h3>

              <p className="text-gray-500">
                {item.city}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default ShowcaseTestimonials;