function Hero() {
  return (
    <section className="bg-yellow-50 py-20">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-10 items-center">

        <div>
          <h1 className="text-5xl font-bold text-gray-900 leading-tight">
            Elegant Precious &
            <br />
            Imitation Jewellery
          </h1>

          <p className="mt-6 text-lg text-gray-600">
            Discover timeless elegance with our exclusive jewellery collection
            designed for every occasion.
          </p>

          <div className="mt-8 flex gap-4">
            <button className="bg-yellow-600 text-white px-6 py-3 rounded-lg hover:bg-yellow-700 transition">
              Explore Collection
            </button>

            <button className="border border-yellow-600 text-yellow-600 px-6 py-3 rounded-lg hover:bg-yellow-600 hover:text-white transition">
              Contact Us
            </button>
          </div>
        </div>

        <div>
          <img
            src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=900"
            alt="Jewellery"
            className="rounded-xl shadow-xl w-full"
          />
        </div>

      </div>
    </section>
  );
}

export default Hero;