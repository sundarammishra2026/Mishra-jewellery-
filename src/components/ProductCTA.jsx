import { Link } from "react-router-dom";

function ProductCTA() {
  return (
    <section className="py-20 bg-yellow-600">

      <div className="max-w-6xl mx-auto text-center px-6">

        <h2 className="text-5xl font-bold text-white">
          Looking For Custom Jewellery?
        </h2>

        <p className="text-white mt-5">
          Contact us for custom jewellery designs crafted
          especially for you.
        </p>

        <Link
          to="/contact"
          className="inline-block mt-8 bg-white text-yellow-600 px-8 py-4 rounded-lg font-semibold"
        >
          Contact Us
        </Link>

      </div>

    </section>
  );
}

export default ProductCTA;