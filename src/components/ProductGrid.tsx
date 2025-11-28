import { ProductCard } from "./ProductCard";

const products = [
  {
    id: 1,
    name: "Feed Mixer",
    description: "Efficient mixing of animal feed for livestock farming",
    image: "/feed-mixer.webp",
    category: "Livestock Equipment"
  },
  {
    id: 2,
    name: "Multi-Grain Roaster",
    description: "Roast various grains to perfection for processing",
    image: "/grains-roaster.webp",
    category: "Processing Equipment"
  },
  {
    id: 3,
    name: "Walking Tractor",
    description: "Versatile hand-operated tractor for small to medium farms",
    image: "/walking-tractor.webp",
    category: "Field Equipment"
  },
  {
    id: 4,
    name: "Planter",
    description: "Precision planting equipment for optimal seed placement",
    image: "/planter.jpg",
    category: "Field Equipment"
  },
  {
    id: 5,
    name: "Maputi Gun",
    description: "Traditional popcorn maker for street vendors and small business",
    image: "/maputi gun.webp",
    category: "Processing Equipment"
  },
  {
    id: 6,
    name: "Pellet Maker",
    description: "Convert raw materials into animal feed pellets",
    image: "/pallet maker.webp",
    category: "Processing Equipment"
  },
  {
    id: 7,
    name: "Chuff Cutter / Grinder",
    description: "Efficiently cut and grind animal fodder",
    image: "/chiff cutter.webp",
    category: "Livestock Equipment"
  },
  {
    id: 8,
    name: "Peanut Butter Machine",
    description: "Industrial-grade peanut butter production equipment",
    image: "/Peanut Butter Machine.webp",
    category: "Processing Equipment"
  },
  {
    id: 9,
    name: "De-Huller",
    description: "Remove husks from grains and legumes efficiently",
    image: "/De-Huller.jpg",
    category: "Processing Equipment"
  },
  {
    id: 10,
    name: "Oil Presser Machine",
    description: "Extract oil from seeds and nuts with high efficiency",
    image: "/Oil Presser Machine.webp",
    category: "Processing Equipment"
  },
  {
    id: 11,
    name: "Multi-Crop Threshers",
    description: "Versatile threshing machine for various crop types",
    image: "/Multi-Crop Threshers.png",
    category: "Harvesting Equipment"
  },
  {
    id: 12,
    name: "Feather Plucker",
    description: "Automated poultry feather removal system",
    image: "/feather-plucker.jpg",
    category: "Poultry Equipment"
  },
  {
    id: 13,
    name: "Agricultural Drones",
    description: "Advanced aerial surveying and crop monitoring technology",
    image: "/Agricultural Drones.jpg",
    category: "Technology"
  },
  {
    id: 14,
    name: "Peanut Roasting Machine",
    description: "Commercial peanut roaster for bulk production",
    image: "/Automatic-Oil-Seeds-Roaster-550-.avif",
    category: "Processing Equipment"
  },
  {
    id: 15,
    name: "Peanut Deskinner",
    description: "Remove peanut skins quickly and efficiently",
    image: "/peanut butter deskinner.jpg",
    category: "public/peanut butter deskinner.jpg"
  },
  {
    id: 16,
    name: "Grinding Mill",
    description: "High-capacity grain and maize grinding mill",
    image: "/grinding mill.webp",
    category: "Processing Equipment"
  },
  {
    id: 17,
    name: "Groundnut Thresher",
    description: "Specialized equipment for groundnut harvesting",
    image: "/groundnut-thresher.webp",
    category: "Harvesting Equipment"
  },
  {
    id: 18,
    name: "Farm Trailers",
    description: "Durable trailers for transporting equipment and produce",
    image: "trailer.jpg",
    category: "Transport Equipment"
  },
  {
    id: 19,
    name: "Manual Hay Balers",
    description: "Compact hay baling equipment for small-scale operations",
    image: "/manual-hay-balers.webp",
    category: "Harvesting Equipment"
  }
];

export function ProductGrid() {
  return (
    <section id="products" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl mb-4 text-gray-900">Our Product Range</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Browse our comprehensive selection of agricultural equipment designed for Zimbabwean farmers
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
