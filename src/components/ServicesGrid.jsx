import { services } from "../data/services";

function ServicesGrid() {
  return (
    <section className="py-24 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.id}
                className="bg-gray-50 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition duration-300"
              >

                <div className="w-16 h-16 rounded-full bg-yellow-100 flex items-center justify-center">

                  <Icon className="text-yellow-600 text-3xl" />

                </div>

                <h3 className="text-2xl font-bold mt-6">
                  {service.title}
                </h3>

                <p className="mt-4 text-gray-600 leading-7">
                  {service.description}
                </p>

              </div>
            );
          })}

        </div>

      </div>

    </section>
  );
}

export default ServicesGrid;