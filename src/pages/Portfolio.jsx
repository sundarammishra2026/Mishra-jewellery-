import PortfolioBanner from "../components/PortfolioBanner";
import PortfolioGrid from "../components/PortfolioGrid";
import PortfolioStats from "../components/PortfolioStats";
import PortfolioTestimonials from "../components/PortfolioTestimonials";
import PortfolioCTA from "../components/PortfolioCTA";

function Portfolio() {
  return (
    <>
      <PortfolioBanner />

      <PortfolioGrid />

      <PortfolioStats />

      <PortfolioTestimonials />

      <PortfolioCTA />
    </>
  );
}

export default Portfolio;