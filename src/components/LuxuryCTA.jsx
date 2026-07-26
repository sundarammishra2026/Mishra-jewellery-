import { Link } from "react-router-dom";

function LuxuryCTA() {
  return (
    <section className="py-24 bg-yellow-600 text-white">

      <div className="max-w-6xl mx-auto px-6 text-center">

        <h2 className="text-5xl font-bold">
          Looking For Your Dream Jewellery?
        </h2>

        <p className="mt-6 text-xl">
          Explore our premium collections crafted with elegance and perfection.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-6">

          <Link
            to="/products"
            className="bg-white text-yellow-700 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition"
          >
            Explore Products
          </Link>

          <Link
            to="/contact"
            className="border-2 border-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-yellow-700 transition"
          >
            Contact Us
          </Link>

        </div>

      </div>

    </section>
  );
}

export default LuxuryCTA;