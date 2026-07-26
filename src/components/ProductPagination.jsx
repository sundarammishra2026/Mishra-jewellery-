function ProductPagination() {
  return (
    <section className="py-12">

      <div className="flex justify-center gap-3">

        <button className="w-12 h-12 rounded-lg border bg-yellow-600 text-white">
          1
        </button>

        <button className="w-12 h-12 rounded-lg border">
          2
        </button>

        <button className="w-12 h-12 rounded-lg border">
          3
        </button>

        <button className="px-6 rounded-lg border">
          Next
        </button>

      </div>

    </section>
  );
}

export default ProductPagination;