import { useParams, Link } from "react-router-dom";
import { products } from "../data/products";
import {
  FaStar,
  FaWhatsapp,
  FaPhoneAlt,
  FaHeart,
} from "react-icons/fa";

import ProductSpecification from "../components/ProductSpecification";
import RelatedProducts from "../components/RelatedProducts";
import CustomerReview from "../components/CustomerReview";

function ProductDetails() {
  const { id } = useParams();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return (
      <section className="py-20 text-center">
        <h1 className="text-4xl font-bold">
          Product Not Found
        </h1>

        <Link
          to="/products"
          className="inline-block mt-6 bg-yellow-600 text-white px-6 py-3 rounded-lg hover:bg-yellow-700 transition"
        >
          Back To Products
        </Link>
      </section>
    );
  }

  return (
    <>
      {/* Breadcrumb */}

      <section className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-6 py-4 text-gray-500">

          <Link
            to="/"
            className="hover:text-yellow-600"
          >
            Home
          </Link>

          {" / "}

          <Link
            to="/products"
            className="hover:text-yellow-600"
          >
            Products
          </Link>

          {" / "}

          <span className="text-yellow-600">
            {product.name}
          </span>

        </div>
      </section>

      {/* Product Details */}

      <section className="py-20 bg-gray-50">

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Left Image */}

            <div>

              <img
                src={product.image}
                alt={product.name}
                className="w-full rounded-3xl shadow-xl hover:scale-105 transition duration-500"
              />

            </div>

            {/* Right Side */}

            <div>

              <span className="bg-yellow-600 text-white px-4 py-2 rounded-full text-sm font-semibold">

                {product.badge}

              </span>

              <h1 className="text-5xl font-bold mt-6 text-gray-800">

                {product.name}

              </h1>

              <p className="uppercase tracking-widest text-yellow-600 mt-4 font-semibold">

                {product.category}

              </p>

              {/* Rating */}

              <div className="flex items-center gap-1 mt-5 text-yellow-500">

                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />

                <span className="ml-2 text-gray-500">
                  (5.0 Reviews)
                </span>

              </div>

              {/* Price */}

              <h2 className="text-4xl font-bold text-yellow-600 mt-8">

                {product.price}

              </h2>

              {/* Description */}

              <p className="text-gray-600 leading-8 mt-8">

                Crafted with premium quality materials and
                elegant finishing, this jewellery is
                specially designed for weddings,
                festivals, parties and premium occasions.

              </p>

              {/* Features */}

              <div className="mt-10 space-y-4 text-gray-700">

                <p>✔ Premium Quality Material</p>

                <p>✔ Elegant Luxury Finish</p>

                <p>✔ Lightweight Design</p>

                <p>✔ Long Lasting Shine</p>

                <p>✔ Perfect Gift Collection</p>

              </div>

              {/* Buttons */}

              <div className="flex flex-wrap gap-4 mt-10">

                <button className="bg-yellow-600 hover:bg-yellow-700 text-white px-8 py-4 rounded-xl transition">

                  Contact Now

                </button>

                <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-xl flex items-center gap-2 transition">

                  <FaWhatsapp />

                  WhatsApp

                </button>

                <button className="border border-gray-300 hover:bg-gray-100 px-6 py-4 rounded-xl flex items-center gap-2 transition">

                  <FaPhoneAlt />

                  Call

                </button>

                <button className="border border-gray-300 hover:bg-red-500 hover:text-white px-5 py-4 rounded-xl transition">

                  <FaHeart />

                </button>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* Product Specification */}

      <ProductSpecification />

      {/* Related Products */}

      <RelatedProducts />

      {/* Customer Reviews */}

      <CustomerReview />

    </>
  );
}

export default ProductDetails;