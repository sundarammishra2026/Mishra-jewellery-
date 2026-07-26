function ProductFilter() {
  return (
    <section className="py-10 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        <div className="flex flex-wrap gap-4 justify-center">

          <button className="bg-yellow-600 text-white px-6 py-3 rounded-lg">
            All
          </button>

          <button className="border px-6 py-3 rounded-lg">
            Gold
          </button>

          <button className="border px-6 py-3 rounded-lg">
            Diamond
          </button>

          <button className="border px-6 py-3 rounded-lg">
            Silver
          </button>

          <button className="border px-6 py-3 rounded-lg">
            Bridal
          </button>

        </div>

      </div>

    </section>
  );
}

export default ProductFilter;