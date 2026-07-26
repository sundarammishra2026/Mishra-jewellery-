import { FaStar } from "react-icons/fa";

const reviews = [
  {
    id: 1,
    name: "Priya Sharma",
    review:
      "Beautiful craftsmanship and excellent customer service.",
  },
  {
    id: 2,
    name: "Riya Verma",
    review:
      "The bridal jewellery collection exceeded my expectations.",
  },
  {
    id: 3,
    name: "Anjali Gupta",
    review:
      "Premium quality with elegant finishing. Highly recommended.",
  },
];

function PortfolioTestimonials() {
  return (
    <section className="py-24 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <h2 className="text-5xl font-bold">
            Client Reviews
          </h2>

          <p className="mt-5 text-gray-600">
            Trusted by thousands of happy customers.
          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {reviews.map((item) => (

            <div
              key={item.id}
              className="bg-gray-50 rounded-2xl p-8 shadow hover:shadow-xl transition"
            >

              <div className="flex text-yellow-500 mb-4">

                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />

              </div>

              <p className="text-gray-600">
                "{item.review}"
              </p>

              <h3 className="mt-6 font-bold text-xl">
                {item.name}
              </h3>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default PortfolioTestimonials;