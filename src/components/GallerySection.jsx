import SectionTitle from "./SectionTitle";
import GalleryCard from "./GalleryCard";

const gallery = [
  {
    id: 1,
    title: "Diamond Ring",
    category: "Luxury Collection",
  },
  {
    id: 2,
    title: "Gold Necklace",
    category: "Wedding Collection",
  },
  {
    id: 3,
    title: "Silver Bracelet",
    category: "Classic Collection",
  },
  {
    id: 4,
    title: "Pearl Earrings",
    category: "Premium Collection",
  },
  {
    id: 5,
    title: "Designer Pendant",
    category: "Exclusive Collection",
  },
  {
    id: 6,
    title: "Wedding Set",
    category: "Bridal Collection",
  },
];

function GallerySection() {
  return (
    <section className="py-24 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle
          subtitle="OUR GALLERY"
          title="Latest Jewellery Collection"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {gallery.map((item) => (
            <GalleryCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default GallerySection;