import { FaGem, FaShippingFast, FaCertificate, FaHeadset } from "react-icons/fa";
import SectionTitle from "./SectionTitle";

function WhyChooseUs() {
  const features = [
    {
      icon: <FaGem size={40} />,
      title: "Premium Quality",
      desc: "Beautifully crafted jewellery with premium finishing.",
    },
    {
      icon: <FaCertificate size={40} />,
      title: "Certified Jewellery",
      desc: "100% quality assurance and trusted craftsmanship.",
    },
    {
      icon: <FaShippingFast size={40} />,
      title: "Fast Delivery",
      desc: "Safe and quick delivery across India.",
    },
    {
      icon: <FaHeadset size={40} />,
      title: "24/7 Support",
      desc: "Dedicated customer support whenever you need us.",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <SectionTitle
          subtitle="WHY CHOOSE US"
          title="Experience Luxury Like Never Before"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {features.map((item, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-xl shadow-lg p-8 text-center hover:shadow-2xl hover:-translate-y-2 transition duration-300"
            >
              <div className="text-yellow-600 flex justify-center mb-5">
                {item.icon}
              </div>

              <h3 className="text-xl font-bold mb-3">
                {item.title}
              </h3>

              <p className="text-gray-600">
                {item.desc}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default WhyChooseUs;