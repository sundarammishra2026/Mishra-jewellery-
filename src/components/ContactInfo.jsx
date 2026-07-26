import {
  MapPin,
  Phone,
  Mail,
  Clock,
} from "lucide-react";

const contactInfo = [
  {
    id: 1,
    icon: <Phone size={36} />,
    title: "Phone",
    value: "+91 98765 43210",
  },
  {
    id: 2,
    icon: <Mail size={36} />,
    title: "Email",
    value: "info@jewellery.com",
  },
  {
    id: 3,
    icon: <MapPin size={36} />,
    title: "Address",
    value: "New Delhi, India",
  },
  {
    id: 4,
    icon: <Clock size={36} />,
    title: "Working Hours",
    value: "Mon - Sat | 10:00 AM - 8:00 PM",
  },
];

function ContactInfo() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {contactInfo.map((item) => (
            <div
              key={item.id}
              className="bg-gray-50 rounded-xl p-8 text-center shadow-sm hover:shadow-xl transition duration-300"
            >
              <div className="w-16 h-16 mx-auto rounded-full bg-amber-100 text-amber-600 flex items-center justify-center">
                {item.icon}
              </div>

              <h3 className="mt-6 text-xl font-semibold text-gray-900">
                {item.title}
              </h3>

              <p className="mt-3 text-gray-600 leading-7">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ContactInfo;