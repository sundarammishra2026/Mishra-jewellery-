function ShowcaseBanner() {
  return (
    <section className="relative bg-black text-white py-28 overflow-hidden">

      <div className="absolute inset-0 bg-gradient-to-r from-black via-gray-900 to-black opacity-90"></div>

      <div className="relative max-w-7xl mx-auto px-6 text-center">

        <p className="uppercase tracking-[8px] text-yellow-500 font-semibold">
          Premium Collection
        </p>

        <h1 className="text-5xl md:text-7xl font-bold mt-6">
          Jewellery Showcase
        </h1>

        <p className="mt-8 max-w-3xl mx-auto text-gray-300 leading-8 text-lg">
          Explore our exclusive jewellery collection crafted with elegance,
          luxury and timeless beauty for every special occasion.
        </p>

      </div>

    </section>
  );
}

export default ShowcaseBanner;