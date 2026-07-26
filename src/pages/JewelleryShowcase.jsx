import ShowcaseBanner from "../components/ShowcaseBanner";
import FeaturedCollection from "../components/FeaturedCollection";
import CollectionGrid from "../components/CollectionGrid";
import ShowcaseFeatures from "../components/ShowcaseFeatures";
import ShowcaseTestimonials from "../components/ShowcaseTestimonials";
import LuxuryCTA from "../components/LuxuryCTA";

function JewelleryShowcase() {
  return (
    <>
      {/* Banner */}
      <ShowcaseBanner />

      {/* Featured Luxury Collection */}
      <FeaturedCollection />

      {/* Jewellery Collections */}
      <CollectionGrid />

      {/* Why Choose Us */}
      <ShowcaseFeatures />

      {/* Customer Testimonials */}
      <ShowcaseTestimonials />

      {/* Call To Action */}
      <LuxuryCTA />
    </>
  );
}

export default JewelleryShowcase;