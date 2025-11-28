export interface ProductDetails {
  id: number;
  name: string;
  overview: string;
  features: string[];
  specifications: Record<string, string>;
}

export const productDetailsData: Record<number, ProductDetails> = {
  1: {
    id: 1,
    name: "Feed Mixer",
    overview: "The Feed Fixer is a modern agricultural solution designed to help farmers prepare balanced livestock feed quickly and efficiently. By grinding, mixing, and homogenizing grains, hay, silage, and supplements, it ensures your animals receive the nutrition they need for healthy growth and productivity.\n\nWhether you're running a small farm or a large-scale operation, the Feed Fixer saves time, reduces waste, and guarantees consistent feed quality.",
    features: [
      "Efficient Mixing – Combines multiple feed ingredients into a uniform blend.",
      "Durable Build – Heavy-duty steel construction for long-lasting performance.",
      "Easy Operation – Simple controls for loading, mixing, and unloading.",
      "Versatile Use – Suitable for cattle, poultry, piggery, and other livestock feed preparation.",
      "Low Maintenance – Designed for easy cleaning and servicing."
    ],
    specifications: {
      "Capacity": "300–500 kg per batch (larger models up to 64 m³)",
      "Power Requirement": "3–7.5 kW motor",
      "Productivity": "~300 kg/hour",
      "Voltage": "220V / 380V",
      "Dimensions": "~1560 × 1160 × 2800 mm",
      "Weight": "200–400 kg",
      "Container Capacity (large models)": "5–64 m³",
      "Design Options": "Vertical (compact) or Horizontal (high-speed)"
    }
  }
};
