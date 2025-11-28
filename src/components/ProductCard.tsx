import { useNavigate } from "react-router-dom";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Tag } from "lucide-react";

interface Product {
  readonly id: number;
  readonly name: string;
  readonly description: string;
  readonly image: string;
  readonly category: string;
}

interface ProductCardProps {
  readonly product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/product/${product.id}`);
  };

  return (
    <button
      className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col cursor-pointer text-left w-full"
      onClick={handleClick}
    >
      <div className="relative h-56 overflow-hidden bg-gray-200">
        <ImageWithFallback
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
        />
      </div>
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-center gap-2 mb-2">
          <Tag className="w-4 h-4 text-maroon-600" />
          <span className="text-sm text-maroon-600">{product.category}</span>
        </div>
        <h3 className="text-xl mb-2 text-gray-900">{product.name}</h3>
        <p className="text-gray-600 mb-4 flex-1">{product.description}</p>
        <span className="w-full bg-maroon-700 text-white py-2 px-4 rounded hover:bg-maroon-800 transition-colors inline-block text-center">
          View Details
        </span>
      </div>
    </button>
  );
}
