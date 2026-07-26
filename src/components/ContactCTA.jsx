import { Link } from "react-router-dom";

function ContactCTA() {
  return (
    <section className="bg-yellow-600 py-20">

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-10 items-center">

          <div>

            <h2 className="text-5xl font-bold text-white">

              Looking For Premium Jewellery?

            </h2>

            <p className="text-white mt-6 text-lg">

              Discover our exclusive collection of gold,
              diamond, silver and imitation jewellery.
              Contact us today for personalized assistance.

            </p>

          </div>

          <div className="flex justify-center lg:justify-end">

            <Link
              to="/contact"
              className="bg-white text-yellow-700 px-10 py-4 rounded-lg font-bold hover:bg-gray-100 duration-300"
            >

              Contact Now

            </Link>

          </div>

        </div>

      </div>

    </section>
  );
}

export default ContactCTA;