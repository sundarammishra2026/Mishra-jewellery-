import SectionTitle from "./SectionTitle";
import Button from "./Button";

function AboutSection() {
  return (
    <section className="py-24 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        <SectionTitle
          subtitle="About Us"
          title="Crafting Timeless Jewellery Since 2005"
        />

        <div className="grid md:grid-cols-2 gap-16 items-center">

          <img
            src="https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=900"
            alt="Jewellery Store"
            className="rounded-xl shadow-xl"
          />

          <div>

            <h3 className="text-3xl font-bold text-gray-800">
              Premium Precious &
              Imitation Jewellery
            </h3>

            <p className="mt-6 text-gray-600 leading-8">

              We specialize in elegant gold, diamond,
              silver and imitation jewellery for every
              occasion. Our collections are crafted with
              premium quality and modern designs.

            </p>

            <div className="grid grid-cols-2 gap-6 mt-10">

              <div>

                <h2 className="text-5xl font-bold text-yellow-600">
                  20+
                </h2>

                <p>Years Experience</p>

              </div>

              <div>

                <h2 className="text-5xl font-bold text-yellow-600">
                  5000+
                </h2>

                <p>Happy Customers</p>

              </div>

            </div>

            <div className="mt-10">

              <Button text="Read More" />

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default AboutSection;