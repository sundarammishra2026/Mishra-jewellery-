import { Link } from "react-router-dom";

function AboutCTA() {
  return (
    <section className="py-24 bg-gradient-to-r from-yellow-600 to-yellow-500">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">

          <h2 className="text-5xl font-bold text-white">

            Ready To Explore Our Collection?

          </h2>

          <p className="text-white text-lg mt-6 max-w-3xl mx-auto leading-8">

            Discover premium precious and imitation jewellery crafted
            with elegance, perfection and timeless beauty.

          </p>

          <div className="mt-10 flex justify-center gap-5 flex-wrap">

            <Link
              to="/products"
              className="bg-white text-yellow-700 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 duration-300"
            >

              Explore Products

            </Link>

            <Link
              to="/contact"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-yellow-700 duration-300"
            >

              Contact Us

            </Link>

          </div>

        </div>

      </div>

    </section>
  );
}

export default AboutCTA;