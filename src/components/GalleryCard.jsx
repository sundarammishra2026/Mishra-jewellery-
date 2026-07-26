function GalleryCard({ item }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-8 text-center hover:shadow-xl transition duration-300">
      <h3 className="text-xl font-semibold text-gray-900">
        {item.title}
      </h3>

      <p className="text-gray-500 mt-2">
        {item.category}
      </p>
    </div>
  );
}

export default GalleryCard;