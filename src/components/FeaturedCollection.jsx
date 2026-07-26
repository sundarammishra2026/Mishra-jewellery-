function FeaturedCollection() {
  return (
    <section className="py-24 bg-gray-50">

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Side */}

          <div>

            <p className="uppercase tracking-[5px] text-yellow-600 font-semibold">
              Featured Collection
            </p>

            <h2 className="text-5xl font-bold mt-5 leading-tight">
              Timeless Luxury Crafted For Every Occasion
            </h2>

            <p className="mt-8 text-gray-600 leading-8">
              Our handcrafted jewellery collection combines elegance,
              premium quality, and modern craftsmanship. Every piece is
              designed to make your special moments unforgettable.
            </p>

            <ul className="mt-10 space-y-4 text-gray-700">
              <li>✔ Hallmark Quality</li>
              <li>✔ Premium Finish</li>
              <li>✔ Elegant Designs</li>
              <li>✔ Wedding Collection</li>
              <li>✔ Custom Jewellery Available</li>
            </ul>

            <button className="mt-10 bg-yellow-600 text-white px-8 py-4 rounded-xl hover:bg-yellow-700 transition">
              Explore Collection
            </button>

          </div>

          {/* Right Side */}

          <div>

            <img
              src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=900"
              alt="Luxury Jewellery"
              className="rounded-3xl shadow-xl w-full h-[600px] object-cover"
            />

          </div>

        </div>

      </div>

    </section>
  );
}

export default FeaturedCollection;