import SectionTitle from "./SectionTitle";
import ServiceCard from "./ServiceCard";
import { services } from "../data/services";

function ServicesSection() {
  return (
    <section className="py-24 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        <SectionTitle
          subtitle="OUR SERVICES"
          title="Services We Provide"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {services.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
            />
          ))}

        </div>

      </div>

    </section>
  );
}

export default ServicesSection;