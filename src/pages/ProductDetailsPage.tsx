import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { productDetailsData } from "../data/productDetails";

export function ProductDetailsPage() {
  const { productId } = useParams<{ productId: string }>();
  const navigate = useNavigate();
  const product = productDetailsData[Number.parseInt(productId || "0")];

  if (!product) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Product Not Found</h1>
        <button
          onClick={() => navigate("/")}
          className="bg-maroon-700 text-white px-6 py-3 rounded-lg hover:bg-maroon-800 transition-colors"
        >
          Return to Products
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-maroon-900 text-white py-6">
        <div className="container mx-auto px-4">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 mb-4 hover:opacity-80 transition-opacity"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Products
          </button>
          <h1 className="text-4xl font-bold">{product.name}</h1>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl">
          <section className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-3xl font-bold text-maroon-900 mb-6"> Overview</h2>
            <p className="text-lg text-gray-700 leading-relaxed whitespace-pre-line">
              {product.overview}
            </p>
          </section>

          <section className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-3xl font-bold text-maroon-900 mb-6"> Key Features</h2>
            <ul className="space-y-4">
              {product.features.map((feature) => (
                <li key={feature} className="flex items-start gap-4">
                  <span className="text-maroon-600 font-bold text-xl flex-shrink-0"></span>
                  <span className="text-gray-700 text-lg">{feature}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-3xl font-bold text-maroon-900 mb-6"> Technical Specifications</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-maroon-100 border-b-2 border-maroon-200">
                    <th className="px-6 py-4 text-left font-bold text-maroon-900">Specification</th>
                    <th className="px-6 py-4 text-left font-bold text-maroon-900">Details</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <tr key={key} className="border-b hover:bg-maroon-50 transition-colors">
                      <td className="px-6 py-4 font-semibold text-gray-900">{key}</td>
                      <td className="px-6 py-4 text-gray-700">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <div className="flex gap-4">
            <button className="flex-1 bg-maroon-700 text-white py-4 px-6 rounded-lg hover:bg-maroon-800 transition-colors font-semibold text-lg">
              Request Quote
            </button>
            <button
              onClick={() => navigate("/")}
              className="flex-1 bg-gray-200 text-gray-900 py-4 px-6 rounded-lg hover:bg-gray-300 transition-colors font-semibold text-lg"
            >
              Back to Products
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
