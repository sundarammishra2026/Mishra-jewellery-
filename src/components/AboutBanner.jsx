import { Link } from "react-router-dom";

function AboutBanner() {
  return (
    <section className="bg-gradient-to-r from-yellow-100 via-white to-yellow-50 py-24">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">

          <p className="uppercase tracking-[6px] text-yellow-600 font-semibold">

            About Us

          </p>

          <h1 className="text-5xl md:text-6xl font-bold mt-5">

            Crafting Timeless Jewellery

          </h1>

          <p className="text-gray-600 mt-6 max-w-3xl mx-auto leading-8">

            We specialize in premium precious and imitation jewellery,
            combining elegance, craftsmanship, and trust to create
            jewellery that celebrates every special moment.

          </p>

          <div className="mt-10 flex justify-center gap-5">

            <Link
              to="/products"
              className="bg-yellow-600 text-white px-8 py-4 rounded-lg hover:bg-yellow-700 duration-300"
            >
              Explore Collection
            </Link>

            <Link
              to="/contact"
              className="border border-yellow-600 text-yellow-600 px-8 py-4 rounded-lg hover:bg-yellow-600 hover:text-white duration-300"
            >
              Contact Us
            </Link>

          </div>

        </div>

      </div>

    </section>
  );
}

export default AboutBanner;