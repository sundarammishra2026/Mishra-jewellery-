import { Link } from "react-router-dom";
import { FaHeart, FaStar } from "react-icons/fa";

function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">

      {/* Product Image */}
      <div className="relative overflow-hidden">

        <img
          src={product.image}
          alt={product.name}
          className="w-full h-72 object-cover hover:scale-110 transition duration-500"
        />

        {/* Badge */}
        <span className="absolute top-4 left-4 bg-yellow-600 text-white text-xs px-3 py-1 rounded-full font-semibold">
          {product.badge}
        </span>

        {/* Wishlist */}
        <button className="absolute top-4 right-4 bg-white p-3 rounded-full shadow-lg hover:bg-red-500 hover:text-white transition">
          <FaHeart />
        </button>

      </div>

      {/* Content */}
      <div className="p-6">

        {/* Category */}
        <p className="text-sm uppercase tracking-wider text-yellow-600 font-semibold">
          {product.category}
        </p>

        {/* Product Name */}
        <h3 className="text-2xl font-bold mt-2 text-gray-800">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1 mt-3 text-yellow-500">

          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />

          <span className="ml-2 text-gray-500 text-sm">
            (5.0)
          </span>

        </div>

        {/* Price */}
        <h4 className="text-3xl font-bold text-yellow-600 mt-5">
          {product.price}
        </h4>

        {/* Button */}
        <Link
          to={`/products/${product.id}`}
          className="block mt-6 text-center bg-black text-white py-3 rounded-xl font-semibold hover:bg-yellow-600 transition duration-300"
        >
          View Details
        </Link>

      </div>

    </div>
  );
}

export default ProductCard;