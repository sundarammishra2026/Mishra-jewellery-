import { FaCheckCircle } from "react-icons/fa";

function CompanyStory() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Image */}
          <div className="relative">

            {/* Placeholder Image */}
            <img
              src="https://placehold.co/700x700/F5F5F5/666666?text=Jewellery+Image"
              alt="Jewellery"
              className="w-full h-[600px] object-cover rounded-3xl shadow-xl"
            />

            {/* Experience Box */}
            <div className="absolute bottom-6 right-6 bg-yellow-600 text-white p-6 rounded-2xl shadow-xl">
              <h2 className="text-4xl font-bold">20+</h2>
              <p className="text-sm mt-1">Years Experience</p>
            </div>

          </div>

          {/* Right Content */}
          <div>

            <p className="uppercase tracking-[5px] text-yellow-600 font-semibold">
              Our Story
            </p>

            <h2 className="text-5xl font-bold mt-5 leading-tight">
              Luxury Jewellery Crafted With Passion
            </h2>

            <p className="mt-8 text-gray-600 leading-8">
              Since our beginning, we have been dedicated to creating
              timeless jewellery that combines beauty, quality, and
              craftsmanship.

              <br />
              <br />

              Every jewellery piece is designed with precision and made
              using premium materials to celebrate your special moments.
            </p>

            <div className="mt-10 space-y-5">

              <div className="flex items-center gap-4">
                <FaCheckCircle className="text-yellow-600 text-xl" />
                <span>Certified Premium Quality</span>
              </div>

              <div className="flex items-center gap-4">
                <FaCheckCircle className="text-yellow-600 text-xl" />
                <span>Elegant Modern Designs</span>
              </div>

              <div className="flex items-center gap-4">
                <FaCheckCircle className="text-yellow-600 text-xl" />
                <span>Affordable Luxury Collection</span>
              </div>

              <div className="flex items-center gap-4">
                <FaCheckCircle className="text-yellow-600 text-xl" />
                <span>Trusted By Thousands Of Customers</span>
              </div>

            </div>

            <button className="mt-10 bg-yellow-600 hover:bg-yellow-700 text-white px-8 py-4 rounded-lg transition duration-300">
              Learn More
            </button>

          </div>

        </div>
      </div>
    </section>
  );
}

export default CompanyStory;