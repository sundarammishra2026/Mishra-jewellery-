import {
  FaGem,
  FaAward,
  FaShippingFast,
  FaHeadset,
} from "react-icons/fa";

function ShowcaseFeatures() {
  const features = [
    {
      icon: <FaGem size={40} />,
      title: "Premium Quality",
      desc: "Finest craftsmanship with premium materials.",
    },
    {
      icon: <FaAward size={40} />,
      title: "Certified Jewellery",
      desc: "Trusted quality and certified collections.",
    },
    {
      icon: <FaShippingFast size={40} />,
      title: "Fast Delivery",
      desc: "Quick and secure delivery across India.",
    },
    {
      icon: <FaHeadset size={40} />,
      title: "24/7 Support",
      desc: "Dedicated customer support whenever you need it.",
    },
  ];

  return (
    <section className="py-24 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <h2 className="text-4xl font-bold">
            Why Choose Our Jewellery
          </h2>

          <p className="mt-4 text-gray-600">
            Luxury, quality and trust in every design.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {features.map((item, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-2xl p-8 text-center shadow hover:shadow-xl transition"
            >
              <div className="text-yellow-600 flex justify-center mb-6">
                {item.icon}
              </div>

              <h3 className="text-2xl font-semibold">
                {item.title}
              </h3>

              <p className="mt-4 text-gray-600">
                {item.desc}
              </p>
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default ShowcaseFeatures;