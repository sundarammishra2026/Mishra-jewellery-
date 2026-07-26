import {
  FaUsers,
  FaGem,
  FaAward,
  FaClock,
} from "react-icons/fa";

function StatsSection() {
  const stats = [
    {
      icon: <FaClock size={40} />,
      number: "20+",
      title: "Years Experience",
    },
    {
      icon: <FaUsers size={40} />,
      number: "5000+",
      title: "Happy Customers",
    },
    {
      icon: <FaGem size={40} />,
      number: "1000+",
      title: "Jewellery Designs",
    },
    {
      icon: <FaAward size={40} />,
      number: "25+",
      title: "Awards Won",
    },
  ];

  return (
    <section className="py-24 bg-yellow-600">

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {stats.map((item, index) => (
            <div
              key={index}
              className="text-center bg-white rounded-2xl p-10 shadow-lg hover:shadow-2xl hover:-translate-y-2 duration-300"
            >
              <div className="text-yellow-600 flex justify-center mb-5">
                {item.icon}
              </div>

              <h2 className="text-5xl font-bold">
                {item.number}
              </h2>

              <p className="mt-3 text-gray-600">
                {item.title}
              </p>
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default StatsSection;