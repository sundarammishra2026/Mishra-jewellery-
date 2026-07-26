import {
  FaUsers,
  FaGem,
  FaAward,
  FaSmile,
} from "react-icons/fa";

function PortfolioStats() {
  const stats = [
    {
      icon: <FaUsers size={40} />,
      number: "10,000+",
      title: "Happy Customers",
    },
    {
      icon: <FaGem size={40} />,
      number: "2,500+",
      title: "Luxury Products",
    },
    {
      icon: <FaAward size={40} />,
      number: "20+",
      title: "Years Experience",
    },
    {
      icon: <FaSmile size={40} />,
      number: "99%",
      title: "Customer Satisfaction",
    },
  ];

  return (
    <section className="py-24 bg-yellow-50">

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {stats.map((item, index) => (

            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-2xl transition"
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

export default PortfolioStats;