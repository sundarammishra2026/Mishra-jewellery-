const collections = [
  {
    id: 1,
    title: "Gold Collection",
    image:
      "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=800",
  },
  {
    id: 2,
    title: "Diamond Collection",
    image:
      "https://images.unsplash.com/photo-1603974372039-adc49044b6bd?w=800",
  },
  {
    id: 3,
    title: "Bridal Collection",
    image:
      "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=800",
  },
  {
    id: 4,
    title: "Silver Collection",
    image:
      "https://images.unsplash.com/photo-1588444837495-c6cfeb53f32d?w=800",
  },
];

function CollectionGrid() {
  return (
    <section className="py-24 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-14">

          <h2 className="text-4xl font-bold">
            Luxury Collections
          </h2>

          <p className="mt-4 text-gray-600">
            Discover handcrafted jewellery designed with perfection.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {collections.map((item) => (
            <div
              key={item.id}
              className="group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition"
            >

              <img
                src={item.image}
                alt={item.title}
                className="w-full h-80 object-cover group-hover:scale-110 transition duration-500"
              />

              <div className="p-6 text-center">

                <h3 className="text-2xl font-semibold">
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

export default CollectionGrid;