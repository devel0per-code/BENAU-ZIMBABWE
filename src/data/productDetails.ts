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
  },
  2: {
    id: 2,
    name: "Multi-Grain Roaster",
    overview: "The Multi-Grain Roaster is a versatile food processing machine designed to roast a wide variety of grains, pulses, and nuts with uniform heat distribution. It enhances flavor, aroma, and texture while reducing moisture, making it ideal for farmers, food processors, and small businesses in Zimbabwe.\n\nWith adjustable temperature controls and a user-friendly interface, the Multi-Grain Roaster ensures consistent roasting results for products like maize, peanuts, soybeans, coffee beans, and more. Its robust construction and energy-efficient design make it a reliable choice for enhancing the quality of your roasted products.",
    features: [
        "Uniform roasting with rotating drum or hot-air system",
        "Adjustable temperature control for different grains and nuts",
        "Stainless steel or mild steel construction for durability and hygiene",
        "Energy-efficient heating (electric or gas options)",
        "Easy to operate and clean, suitable for continuous use",
    ],
    specifications: {
        "Capacity": "50–200 kg/hour (industrial models up to 800–1000 kg/hour)",
        "Drum Size": "18–24 inches (varies by model)",
        "Heating System": "Electric or gas-fired",
        "Material": "Stainless steel / Mild steel",
        "Functions": "Roasting, moisture reduction, flavor enhancement"
    }

  },
  3: {
    id: 3,
    name: "Walking Tractor",
    overview: "The Walking Tractor is a versatile and compact agricultural machine designed for small to medium-sized farms. It provides farmers with an efficient way to perform various field operations such as plowing, tilling, planting, and hauling. Its walk-behind design allows for easy maneuverability in tight spaces and on uneven terrain.\n\nEquipped with a powerful engine and durable construction, the Walking Tractor is ideal for Zimbabwean farmers looking to improve productivity while reducing labor-intensive tasks. It can be fitted with various attachments to suit different farming needs, making it a valuable asset for modern agriculture.",
    features: [
        "Powerful engine for efficient fieldwork",
        "Compact and maneuverable design",
        "Multiple attachments available for diverse farming tasks",
        "Durable construction for long-lasting performance",    
        "Easy to operate and maintain"
    ],
    specifications: {
        "Engine Power": "8–15 HP",
        "Transmission": "Gear or hydrostatic",
        "Working Width": "800–1200 mm (varies by attachment)",        
        "Fuel Type": "Diesel or petrol",
        "Weight": "200–400 kg",
        "Attachments": "Plow, tiller, planter, trailer, etc."
    }
  },
  4: {    
    id: 4,
    name: "Planter",
    overview: "The Planter is a precision agricultural machine designed to optimize seed placement and improve crop yields. It ensures accurate spacing and depth for various crops, making it ideal for Zimbabwean farmers looking to enhance their planting efficiency. The Planter can be used for a wide range of seeds, including maize, soybeans, and vegetables.\n\nWith its robust construction and user-friendly design, the Planter reduces seed wastage and promotes uniform germination. It is suitable for small to medium-sized farms and can be easily attached to tractors or used as a standalone unit.",
    features: [
        "Precision seed placement for optimal growth",
        "Adjustable settings for different seed types and sizes",
        "Durable construction for long-term use",   
        "Easy to operate and maintain",
        "Reduces seed wastage and promotes uniform germination"
    ],
    specifications: {
        "Row Spacing": "Adjustable (15–75 cm)",
        "Seed Capacity": "50–200 kg hopper",
        "Planting Depth": "Adjustable (2–10 cm)",   

        "Operating Speed": "3–8 km/h",
        "Power Requirement": "15–30 HP tractor",
        "Weight": "150–300 kg"
    }
  },
  5: {
    id: 5,
    name: "Maputi Gun", 
    overview: "The Maputi Gun is a traditional popcorn-making machine widely used in Zimbabwe for producing delicious and fluffy popcorn. It is designed to efficiently pop maize kernels using hot air or oil, making it ideal for street vendors, small businesses, and family gatherings. The Maputi Gun is easy to operate and provides a quick way to prepare fresh popcorn.\n\nWith its durable construction and user-friendly design, the Maputi Gun ensures consistent popping results while minimizing unpopped kernels. It is a popular choice for those looking to enjoy a tasty snack or start a small popcorn business.",
    features: [
        "Efficient popping mechanism for quick preparation",
        "Durable construction for long-lasting use",
        "Easy to operate and clean",
        "Produces fluffy and delicious popcorn",
        "Suitable for street vendors and small businesses"
    ],
    specifications: {
        "Capacity": "5–20 kg/hour",
        "Power Source": "Electric or gas",
        "Material": "Stainless steel / Mild steel", 
        "Dimensions": "Varies by model",
        "Weight": "20–50 kg"
    }
  },
  6: {
    id: 6,
    name: "Pellet Maker",           
    overview: "The Pellet Maker is an essential machine for farmers and feed producers in Zimbabwe, designed to convert raw materials into high-quality animal feed pellets. It efficiently compresses ingredients such as maize, soybean meal, and other agricultural by-products into uniform pellets that are easy to store, transport, and feed to livestock.\n\nWith its robust construction and user-friendly design, the Pellet Maker helps improve feed efficiency and animal nutrition. It is suitable for small to medium-sized farms and can be operated with minimal training.",    
    features: [
        "Efficient pelletizing mechanism for high-quality feed",
        "Durable construction for long-term use",
        "Easy to operate and maintain", 
        "Produces uniform pellets for better feed efficiency",
        "Suitable for various raw materials"
    ],
    specifications: {       
        "Capacity": "100–500 kg/hour",
        "Power Requirement": "7.5–22 kW motor",
        "Pellet Diameter": "2–8 mm",
        "Material": "Stainless steel / Mild steel",     
        "Weight": "150–400 kg"
    }
  },


};
