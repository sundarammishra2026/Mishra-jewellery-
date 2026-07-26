function ServiceCard({ service }) {
  const Icon = service.icon;

  return (
    <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl hover:-translate-y-2 duration-300">

      <div className="w-16 h-16 rounded-full bg-yellow-100 flex items-center justify-center text-yellow-600 mb-6">
        <Icon size={32} />
      </div>

      <h3 className="text-2xl font-bold mb-4">
        {service.title}
      </h3>

      <p className="text-gray-600 leading-7">
        {service.description}
      </p>

      <button className="mt-6 bg-yellow-600 hover:bg-yellow-700 text-white px-6 py-3 rounded-lg">
        Learn More
      </button>

    </div>
  );
}

export default ServiceCard;