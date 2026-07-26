import { Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";

import Home from "../pages/Home";
import About from "../pages/About";
import Products from "../pages/Products";
import ProductDetails from "../pages/ProductDetails";
import Gallery from "../pages/Gallery";
import JewelleryShowcase from "../pages/JewelleryShowcase";
import Portfolio from "../pages/Portfolio";
import Services from "../pages/Services";
import Contact from "../pages/Contact";
import PrivacyPolicy from "../pages/PrivacyPolicy";
import TermsCondition from "../pages/TermsCondition";
import NotFound from "../pages/NotFound";

function AppRouter() {
  return (
    <Routes>

      <Route path="/" element={<MainLayout />}>

        <Route index element={<Home />} />

        <Route path="about" element={<About />} />

        <Route path="products" element={<Products />} />

        {/* Product Details */}
        <Route path="products/:id" element={<ProductDetails />} />

        <Route path="gallery" element={<Gallery />} />

        <Route path="showcase" element={<JewelleryShowcase />} />

        <Route path="portfolio" element={<Portfolio />} />

        <Route path="services" element={<Services />} />

        <Route path="contact" element={<Contact />} />

        <Route path="privacy-policy" element={<PrivacyPolicy />} />

        <Route path="terms-condition" element={<TermsCondition />} />

      </Route>

      <Route path="*" element={<NotFound />} />

    </Routes>
  );
}

export default AppRouter;