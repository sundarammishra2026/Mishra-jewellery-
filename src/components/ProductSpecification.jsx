function ProductSpecification() {
  return (
    <section className="py-20 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-12">

          Product Specifications

        </h2>

        <div className="overflow-x-auto rounded-xl shadow-lg">

          <table className="w-full">

            <tbody>

              <tr className="border-b">
                <td className="font-semibold p-5 bg-gray-100">Material</td>
                <td className="p-5">Premium Quality Alloy</td>
              </tr>

              <tr className="border-b">
                <td className="font-semibold p-5 bg-gray-100">Finish</td>
                <td className="p-5">Glossy Finish</td>
              </tr>

              <tr className="border-b">
                <td className="font-semibold p-5 bg-gray-100">Occasion</td>
                <td className="p-5">Wedding / Party / Festival</td>
              </tr>

              <tr className="border-b">
                <td className="font-semibold p-5 bg-gray-100">Warranty</td>
                <td className="p-5">1 Year</td>
              </tr>

              <tr>
                <td className="font-semibold p-5 bg-gray-100">Delivery</td>
                <td className="p-5">3-7 Working Days</td>
              </tr>

            </tbody>

          </table>

        </div>

      </div>

    </section>
  );
}

export default ProductSpecification;