import portfolio from "../data/portfolio";

function PortfolioGrid() {
  return (
    <section className="py-24 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-14">

          <h2 className="text-4xl font-bold">
            Our Premium Collections
          </h2>

          <p className="mt-4 text-gray-600">
            A showcase of our finest jewellery creations.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {portfolio.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition group"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-80 object-cover group-hover:scale-110 transition duration-500"
              />

              <div className="p-6">

                <p className="text-yellow-600 font-semibold">
                  {item.category}
                </p>

                <h3 className="text-2xl font-bold mt-2">
                  {item.title}
                </h3>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default PortfolioGrid;