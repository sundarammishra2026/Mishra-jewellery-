import { Link } from "react-router-dom";

function PortfolioCTA() {
  return (
    <section className="py-24 bg-black text-white">

      <div className="max-w-5xl mx-auto text-center px-6">

        <h2 className="text-5xl font-bold">
          Ready To Create Your Dream Jewellery?
        </h2>

        <p className="mt-6 text-gray-300">
          Contact us today and let us craft something truly special for you.
        </p>

        <div className="mt-10 flex justify-center gap-6 flex-wrap">

          <Link
            to="/contact"
            className="bg-yellow-600 px-8 py-4 rounded-xl hover:bg-yellow-700 transition"
          >
            Contact Now
          </Link>

          <Link
            to="/products"
            className="border border-white px-8 py-4 rounded-xl hover:bg-white hover:text-black transition"
          >
            Explore Products
          </Link>

        </div>

      </div>

    </section>
  );
}

export default PortfolioCTA;