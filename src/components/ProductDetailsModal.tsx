import { X } from "lucide-react";
import { ProductDetails } from "../data/productDetails";

interface ProductDetailsModalProps {
  product: ProductDetails | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProductDetailsModal({
  product,
  isOpen,
  onClose
}: ProductDetailsModalProps) {
  if (!isOpen || !product) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-maroon-900 text-white p-6 flex items-center justify-between">
          <h2 className="text-3xl font-bold">{product.name}</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-maroon-800 rounded-lg transition-colors"
            aria-label="Close modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-8">
          {/* Overview */}
          <section>
            <h3 className="text-2xl font-semibold text-maroon-900 mb-4">📋 Overview</h3>
            <p className="text-gray-700 leading-relaxed whitespace-pre-line">
              {product.overview}
            </p>
          </section>

          {/* Key Features */}
          <section>
            <h3 className="text-2xl font-semibold text-maroon-900 mb-4">⚙️ Key Features</h3>
            <ul className="space-y-3">
              {product.features.map((feature, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="text-maroon-600 font-bold mt-1">✓</span>
                  <span className="text-gray-700">{feature}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Technical Specifications */}
          <section>
            <h3 className="text-2xl font-semibold text-maroon-900 mb-4">📊 Technical Specifications</h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-maroon-100">
                    <th className="border border-maroon-200 px-4 py-3 text-left font-semibold text-maroon-900">
                      Specification
                    </th>
                    <th className="border border-maroon-200 px-4 py-3 text-left font-semibold text-maroon-900">
                      Details
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(product.specifications).map(([key, value], index) => (
                    <tr
                      key={index}
                      className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}
                    >
                      <td className="border border-gray-200 px-4 py-3 font-medium text-gray-900">
                        {key}
                      </td>
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">
                        {value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Action Button */}
          <div className="flex gap-4">
            <button className="flex-1 bg-maroon-700 text-white py-3 px-4 rounded-lg hover:bg-maroon-800 transition-colors font-semibold">
              Request Quote
            </button>
            <button
              onClick={onClose}
              className="flex-1 bg-gray-200 text-gray-900 py-3 px-4 rounded-lg hover:bg-gray-300 transition-colors font-semibold"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
