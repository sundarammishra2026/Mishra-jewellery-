import {
  FaBullseye,
  FaEye,
  FaHeart,
} from "react-icons/fa";

function MissionVision() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <p className="uppercase tracking-[5px] text-yellow-600 font-semibold">
            Our Values
          </p>

          <h2 className="text-5xl font-bold mt-4">
            Our Mission & Vision
          </h2>

          <p className="mt-5 text-gray-600 max-w-3xl mx-auto">
            We believe jewellery is more than an ornament. It reflects
            emotions, memories and timeless elegance.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {/* Mission */}

          <div className="bg-white rounded-3xl shadow-lg p-10 hover:-translate-y-2 hover:shadow-2xl duration-300">

            <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600 mb-6">
              <FaBullseye size={35} />
            </div>

            <h3 className="text-2xl font-bold mb-4">
              Our Mission
            </h3>

            <p className="text-gray-600 leading-8">
              Deliver premium jewellery with exceptional quality,
              modern craftsmanship and customer satisfaction.
            </p>

          </div>

          {/* Vision */}

          <div className="bg-white rounded-3xl shadow-lg p-10 hover:-translate-y-2 hover:shadow-2xl duration-300">

            <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600 mb-6">
              <FaEye size={35} />
            </div>

            <h3 className="text-2xl font-bold mb-4">
              Our Vision
            </h3>

            <p className="text-gray-600 leading-8">
              Become India's most trusted jewellery destination by
              combining luxury, innovation and transparency.
            </p>

          </div>

          {/* Values */}

          <div className="bg-white rounded-3xl shadow-lg p-10 hover:-translate-y-2 hover:shadow-2xl duration-300">

            <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600 mb-6">
              <FaHeart size={35} />
            </div>

            <h3 className="text-2xl font-bold mb-4">
              Core Values
            </h3>

            <p className="text-gray-600 leading-8">
              Integrity, craftsmanship, innovation and lifelong
              customer relationships are at the heart of everything
              we create.
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}

export default MissionVision;