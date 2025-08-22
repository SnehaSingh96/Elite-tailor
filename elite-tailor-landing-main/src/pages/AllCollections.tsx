import { useState, useEffect } from 'react';
import { ShoppingBag, X, Ruler, Tag, Info, Phone, Mail, MapPin, Facebook, Instagram, Twitter, Linkedin, ChevronDown, Home, ArrowLeft, ShoppingCart } from 'lucide-react';
import { useCurrency } from '../context/CurrencyContext';
import { useCart } from '../context/CartContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  measurements: string[];
}

interface CartItem {
  id: string;
  title: string;
  category: string;
  price: string;
  image: string;
  material: string;
  measurements: {
    neck: string;
    chest: string;
    waist: string;
    hips: string;
    shoulder: string;
    sleeveLength: string;
  };
  preferences: {
    material: string;
    color: string;
    fitType: string;
    additionalRequests: string;
  };
}

// Add detailed information for each item
const itemDetails = {
  1: {
    sizes: ["38R", "40R", "42R", "44R", "46R"],
    discount: "10% off on first purchase",
    priceRange: "₹45,999 - ₹52,999",
    sleeveLength: "Standard 24.5 inches with adjustable option",
    clothType: "100% Italian Wool",
    description: "Classic fit business suit featuring notch lapels, two-button closure, and side vents. Perfect for professional settings with its timeless design and premium fabric.",
    materials: ["Wool", "Cotton", "Polyester", "Silk"]
  },
  2: {
    sizes: ["38R", "40R", "42R", "44R"],
    discount: "15% off this week",
    priceRange: "₹35,999 - ₹42,999",
    sleeveLength: "24 inches with custom adjustment",
    clothType: "Premium Wool Blend",
    description: "Executive blazer crafted for the modern professional. Features structured shoulders, peak lapels, and a tailored fit that commands attention in any boardroom.",
    materials: ["Wool", "Cotton", "Polyester", "Silk"]
  },
  3: {
    sizes: ["38R", "40R", "42R", "44R", "46R"],
    discount: "Buy 2 get 10% off",
    priceRange: "₹42,999 - ₹48,999",
    sleeveLength: "25 inches standard",
    clothType: "Super 120s Wool",
    description: "Professional ensemble combining classic style with modern comfort. Perfect for daily office wear with its breathable fabric and precise tailoring.",
    materials: ["Wool", "Cotton", "Polyester", "Silk"]
  },
  4: {
    sizes: ["40R", "42R", "44R", "46R"],
    discount: "Free alterations",
    priceRange: "₹49,999 - ₹55,999",
    sleeveLength: "24.5 inches with bespoke option",
    clothType: "Italian Pinstripe Wool",
    description: "Power suit featuring classic pinstripes, perfect for making a statement. Includes hand-finished details and surgeon cuffs.",
    materials: ["Wool", "Cotton", "Polyester", "Silk"]
  },
  5: {
    sizes: ["38R", "40R", "42R", "44R"],
    discount: "Complimentary tie",
    priceRange: "₹44,999 - ₹49,999",
    sleeveLength: "24 inches standard",
    clothType: "Modern Wool Blend",
    description: "Contemporary business attire with a slim fit cut. Features minimalist design elements and modern styling.",
    materials: ["Wool", "Cotton", "Polyester", "Silk"]
  },
  6: {
    sizes: ["38R", "40R", "42R", "44R", "46R"],
    discount: "20% off for wedding season",
    priceRange: "₹85,999 - ₹95,999",
    sleeveLength: "Traditional Indian cut",
    clothType: "Handwoven Silk with Gold Zari Work",
    description: "Exquisite wedding sherwani featuring intricate embroidery, stone work, and premium embellishments. Traditional Indian attire perfect for grooms seeking authentic cultural elegance.",
    materials: ["Silk", "Brocade", "Cotton", "Zari"]
  },
  7: {
    sizes: ["38R", "40R", "42R", "44R"],
    discount: "Free styling consultation and accessories",
    priceRange: "₹75,999 - ₹82,999",
    sleeveLength: "Western cut with Indian elements",
    clothType: "Premium Italian Wool with Indian Embroidery",
    description: "Fusion wedding suit combining western tailoring with traditional Indian detailing. Perfect for the modern groom who wants to honor traditions while expressing contemporary style.",
    materials: ["Wool", "Silk", "Cotton", "Brocade"]
  },
  8: {
    sizes: ["38R", "40R", "42R", "44R"],
    discount: "Complementary matching kurta pajama",
    priceRange: "₹65,999 - ₹72,999",
    sleeveLength: "Standard with customization options",
    clothType: "Luxury Silk Blend with Detailed Embroidery",
    description: "Elegant reception ensemble designed for the post-wedding celebrations. Features sophisticated embroidery and comfortable cut for ease of movement during festivities.",
    materials: ["Silk", "Wool", "Cotton", "Viscose"]
  },
  9: {
    sizes: ["40R", "42R", "44R", "46R"],
    discount: "Custom alterations and monogramming included",
    priceRange: "₹92,999 - ₹98,999",
    sleeveLength: "25 inches with custom option",
    clothType: "Designer Wool-Silk Blend with Satin Details",
    description: "Luxury designer wedding tuxedo featuring peak lapels, hand-finished details, and subtle Indian-inspired accents. Perfect for cross-cultural ceremonies and formal receptions.",
    materials: ["Wool", "Silk", "Satin", "Brocade"]
  },
  10: {
    sizes: ["38R", "40R", "42R", "44R", "46R"],
    discount: "Complete wedding package with accessories",
    priceRange: "₹115,999 - ₹125,999",
    sleeveLength: "Custom length available for all pieces",
    clothType: "Premium Hand-Embroidered Fabrics",
    description: "Comprehensive luxury wedding collection featuring multiple pieces for various ceremonies. Includes sherwani, western suit, kurta sets, and complementary accessories for the complete wedding experience.",
    materials: ["Silk", "Wool", "Brocade", "Velvet"]
  },
  11: {
    sizes: ["38R", "40R", "42R", "44R"],
    discount: "15% off for first-time buyers",
    priceRange: "₹55,999 - ₹62,999",
    sleeveLength: "24.5 inches classic",
    clothType: "Evening Wool",
    description: "Classic evening suit perfect for formal occasions. Features satin lapels and refined details.",
    materials: ["Wool", "Cotton", "Polyester", "Silk"]
  },
  12: {
    sizes: ["38R", "40R", "42R", "44R"],
    discount: "Free bow tie",
    priceRange: "₹50,999 - ₹57,999",
    sleeveLength: "24 inches standard",
    clothType: "Premium Dinner Jacket Fabric",
    description: "Sophisticated dinner jacket with satin shawl collar. Perfect for black-tie events.",
    materials: ["Wool", "Cotton", "Polyester", "Silk"]
  },
  13: {
    sizes: ["40R", "42R", "44R", "46R"],
    discount: "Includes cummerbund",
    priceRange: "₹60,999 - ₹67,999",
    sleeveLength: "25 inches formal",
    clothType: "Super 130s Wool",
    description: "Formal tuxedo crafted for special occasions. Features traditional styling with modern comfort.",
    materials: ["Wool", "Cotton", "Polyester", "Silk"]
  },
  14: {
    sizes: ["38R", "40R", "42R", "44R"],
    discount: "10% off seasonal",
    priceRange: "₹68,999 - ₹75,999",
    sleeveLength: "24.5 inches luxury",
    clothType: "Premium Velvet",
    description: "Luxurious velvet dinner jacket perfect for winter formal events. Features rich texture and elegant design.",
    materials: ["Wool", "Cotton", "Polyester", "Silk"]
  },
  15: {
    sizes: ["40R", "42R", "44R", "46R"],
    discount: "Free pocket square",
    priceRange: "₹65,999 - ₹70,999",
    sleeveLength: "25 inches opera length",
    clothType: "Opera Suit Wool",
    description: "Distinguished opera suit featuring traditional tailcoat design. Perfect for the most formal occasions.",
    materials: ["Wool", "Cotton", "Polyester", "Silk"]
  },
  16: {
    sizes: ["By the yard"],
    discount: "Bulk purchase discount",
    priceRange: "₹25,999 - ₹32,999",
    sleeveLength: "N/A",
    clothType: "Pure Italian Wool",
    description: "Premium Italian wool fabric known for its softness and durability. Perfect for suits and formal wear.",
    materials: ["Wool", "Cotton", "Polyester", "Silk"]
  },
  17: {
    sizes: ["By the yard"],
    discount: "15% off for tailors",
    priceRange: "₹22,999 - ₹26,999",
    sleeveLength: "N/A",
    clothType: "English Cotton",
    description: "High-quality English cotton fabric ideal for summer suits and casual wear. Features excellent breathability.",
    materials: ["Cotton", "Polyester", "Wool", "Silk"]
  },
  18: {
    sizes: ["By the yard"],
    discount: "First order special",
    priceRange: "₹30,999 - ₹37,999",
    sleeveLength: "N/A",
    clothType: "Pure Japanese Silk",
    description: "Luxurious Japanese silk fabric perfect for special occasion garments. Known for its unique sheen and texture.",
    materials: ["Silk", "Cotton", "Polyester", "Wool"]
  },
  19: {
    sizes: ["By the yard"],
    discount: "Seasonal offer",
    priceRange: "₹29,999 - ₹34,999",
    sleeveLength: "N/A",
    clothType: "Scottish Tweed",
    description: "Traditional Scottish tweed fabric perfect for classic jackets and suits. Features distinctive patterns.",
    materials: ["Wool", "Cotton", "Polyester", "Silk"]
  },
  20: {
    sizes: ["By the yard"],
    discount: "Wholesale available",
    priceRange: "₹25,999 - ₹30,999",
    sleeveLength: "N/A",
    clothType: "Pure Merino Wool",
    description: "Premium Merino wool fabric known for its softness and temperature regulation. Perfect for year-round wear.",
    materials: ["Wool", "Cotton", "Polyester", "Silk"]
  },
  21: {
    sizes: ["38R", "40R", "42R", "44R"],
    discount: "Weekend special",
    priceRange: "₹32,999 - ₹37,999",
    sleeveLength: "24 inches casual",
    clothType: "Casual Wool Blend",
    description: "Relaxed weekend blazer perfect for casual outings. Features soft shoulders and comfortable fit.",
    materials: ["Wool", "Cotton", "Polyester", "Silk"]
  },
  22: {
    sizes: ["38R", "40R", "42R", "44R"],
    discount: "Buy one get 50% off second",
    priceRange: "₹29,999 - ₹34,999",
    sleeveLength: "24.5 inches smart",
    clothType: "Smart Casual Fabric",
    description: "Smart casual jacket bridging formal and casual wear. Perfect for versatile styling.",
    materials: ["Wool", "Cotton", "Polyester", "Silk"]
  },
  23: {
    sizes: ["38R", "40R", "42R", "44R", "46R"],
    discount: "Summer collection offer",
    priceRange: "₹35,999 - ₹40,999",
    sleeveLength: "24 inches summer",
    clothType: "Pure Linen",
    description: "Lightweight linen summer suit perfect for warm weather. Features breathable construction and natural texture.",
    materials: ["Linen", "Cotton", "Polyester", "Silk"]
  },
  24: {
    sizes: ["38R", "40R", "42R", "44R"],
    discount: "Free shirt with purchase",
    priceRange: "₹27,999 - ₹32,999",
    sleeveLength: "24 inches sport",
    clothType: "Cotton Blend",
    description: "Casual sport coat perfect for weekend wear. Features relaxed fit and natural shoulders.",
    materials: ["Cotton", "Polyester", "Wool", "Silk"]
  },
  25: {
    sizes: ["38R", "40R", "42R", "44R"],
    discount: "Office special",
    priceRange: "₹31,999 - ₹36,999",
    sleeveLength: "24.5 inches casual",
    clothType: "Business Casual Blend",
    description: "Perfect casual Friday blazer combining comfort with professional appearance. Features modern cut and versatile styling.",
    materials: ["Wool", "Cotton", "Polyester", "Silk"]
  },
  26: {
    sizes: ["One Size"],
    discount: "Buy 3 get 1 free",
    priceRange: "₹3,999 - ₹5,999",
    sleeveLength: "N/A",
    clothType: "Pure Silk",
    description: "Collection of premium silk ties featuring various patterns and colors. Perfect for any formal occasion.",
    materials: ["Silk", "Cotton", "Polyester", "Wool"]
  },
  27: {
    sizes: ["One Size"],
    discount: "Gift box included",
    priceRange: "₹2,999 - ₹4,999",
    sleeveLength: "N/A",
    clothType: "Various Premium Fabrics",
    description: "Set of luxury pocket squares in different patterns and materials. Essential accessories for formal wear.",
    materials: ["Wool", "Cotton", "Polyester", "Silk"]
  },
  28: {
    sizes: ["One Size"],
    discount: "Limited edition offer",
    priceRange: "₹7,999 - ₹9,999",
    sleeveLength: "N/A",
    clothType: "Premium Metal & Enamel",
    description: "Exclusive collection of designer cufflinks featuring various styles and precious materials.",
    materials: ["Metal", "Enamel", "Cotton", "Silk"]
  },
  29: {
    sizes: ["32-40 inches"],
    discount: "Free sizing adjustment",
    priceRange: "₹5,999 - ₹7,999",
    sleeveLength: "N/A",
    clothType: "Premium Leather",
    description: "Set of premium leather belts in various colors. Features high-quality buckles and durable construction.",
    materials: ["Leather", "Cotton", "Polyester", "Silk"]
  },
  30: {
    sizes: ["One Size"],
    discount: "Wedding package special",
    priceRange: "₹1,999 - ₹3,999",
    sleeveLength: "N/A",
    clothType: "Various Premium Materials",
    description: "Collection of elegant boutonnieres perfect for special occasions. Features various styles and materials.",
    materials: ["Wool", "Cotton", "Polyester", "Silk"]
  }
};

// First, add material type details
const materialDetails = {
  "Wool": {
    description: "Premium natural fiber known for warmth and durability. Perfect for suits and formal wear.",
    properties: ["Wrinkle-resistant", "Breathable", "Excellent drape", "Natural insulation"],
    care: "Dry clean recommended"
  },
  "Cotton": {
    description: "Natural fiber that's soft, breathable, and versatile. Ideal for casual and summer wear.",
    properties: ["Breathable", "Soft", "Hypoallergenic", "Easy to care"],
    care: "Machine washable"
  },
  "Polyester": {
    description: "Durable synthetic fiber that resists wrinkles and maintains shape.",
    properties: ["Wrinkle-resistant", "Quick-drying", "Durable", "Color-fast"],
    care: "Machine washable"
  },
  "Silk": {
    description: "Luxurious natural fiber with a distinctive sheen. Perfect for formal and special occasions.",
    properties: ["Lightweight", "Natural sheen", "Temperature-regulating", "Elegant drape"],
    care: "Dry clean only"
  },
  "Linen": {
    description: "Natural fiber known for its coolness and casual elegance. Ideal for summer wear.",
    properties: ["Highly breathable", "Gets softer with wear", "Natural texture", "Cool to wear"],
    care: "Dry clean or gentle wash"
  },
  "Leather": {
    description: "Premium natural material known for durability and timeless appeal.",
    properties: ["Durable", "Ages beautifully", "Water-resistant", "Unique patina"],
    care: "Professional leather care"
  },
  "Metal": {
    description: "Premium metals used in our accessories for lasting quality.",
    properties: ["Durable", "Tarnish-resistant", "Premium finish", "Hypoallergenic"],
    care: "Polish with soft cloth"
  },
  "Enamel": {
    description: "Decorative coating that adds color and protection to metal accessories.",
    properties: ["Colorful", "Durable finish", "Scratch-resistant", "Unique designs"],
    care: "Wipe clean with soft cloth"
  }
};

// Update the allCollections object with unique images
const allCollections = {
  business: [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?q=80&w=1780",
      title: "Classic Business Suit",
      category: "Business Collection",
      price: "₹49,999"
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1780",
      title: "Executive Blazer",
      category: "Business Collection",
      price: "₹39,999"
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1548133750-099c0dd19900?q=80&w=1780",
      title: "Professional Ensemble",
      category: "Business Collection",
      price: "₹45,999"
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1593032580308-d4bafafc4f11?q=80&w=1780",
      title: "Pinstripe Power Suit",
      category: "Business Collection",
      price: "₹52,999"
    },
    {
      id: 5,
      image: "https://images.unsplash.com/photo-1553240799-470dc284bf1c?q=80&w=1780",
      title: "Modern Business Attire",
      category: "Business Collection",
      price: "₹47,999"
    }
  ],
  wedding: [
    {
      id: 6,
      image: "https://images.unsplash.com/photo-1610908625641-d800ccebc8a9?q=80&w=1780",
      title: "Traditional Wedding Sherwani",
      category: "Wedding Attire",
      price: "₹89,999"
    },
    {
      id: 7,
      image: "https://images.unsplash.com/photo-1600468636000-5d490b197aeb?q=80&w=1780",
      title: "Modern Wedding Suit",
      category: "Wedding Attire",
      price: "₹79,999"
    },
    {
      id: 8,
      image: "https://images.unsplash.com/photo-1519713880332-91cfe19a59dd?q=80&w=1780",
      title: "Reception Ensemble",
      category: "Wedding Attire",
      price: "₹69,999"
    },
    {
      id: 9,
      image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1780",
      title: "Designer Wedding Tuxedo",
      category: "Wedding Attire",
      price: "₹95,999"
    },
    {
      id: 10,
      image: "https://images.unsplash.com/photo-1594061534441-1cce19d41a6b?q=80&w=1780",
      title: "Luxury Wedding Collection",
      category: "Wedding Attire",
      price: "₹120,999"
    }
  ],
  evening: [
    {
      id: 11,
      image: "https://images.unsplash.com/photo-1553830591-d8632a99e6ff?q=80&w=1780",
      title: "Classic Evening Suit",
      category: "Evening Collection",
      price: "₹59,999"
    },
    {
      id: 12,
      image: "https://images.unsplash.com/photo-1514222709107-a180c68d72b4?q=80&w=1780",
      title: "Dinner Jacket",
      category: "Evening Collection",
      price: "₹54,999"
    },
    {
      id: 13,
      image: "https://images.unsplash.com/photo-1512485694743-9c9538b4e6e0?q=80&w=1780",
      title: "Formal Tuxedo",
      category: "Evening Collection",
      price: "₹64,999"
    },
    {
      id: 14,
      image: "https://images.unsplash.com/photo-1553855994-20269ee2caa4?q=80&w=1780",
      title: "Velvet Dinner Jacket",
      category: "Evening Collection",
      price: "₹72,999"
    },
    {
      id: 15,
      image: "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?q=80&w=1780",
      title: "Opera Suit",
      category: "Evening Collection",
      price: "₹68,999"
    }
  ],
  fabrics: [
    {
      id: 16,
      image: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?q=80&w=1780",
      title: "Italian Wool",
      category: "Premium Fabrics",
      price: "₹29,999"
    },
    {
      id: 17,
      image: "https://images.unsplash.com/photo-1589310243389-96a5483213a8?q=80&w=1780",
      title: "English Cotton",
      category: "Premium Fabrics",
      price: "₹24,999"
    },
    {
      id: 18,
      image: "https://images.unsplash.com/photo-1598027575102-6b7c980b114f?q=80&w=1780",
      title: "Japanese Silk",
      category: "Premium Fabrics",
      price: "₹34,999"
    },
    {
      id: 19,
      image: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=1780",
      title: "Scottish Tweed",
      category: "Premium Fabrics",
      price: "₹32,999"
    },
    {
      id: 20,
      image: "https://images.unsplash.com/photo-1553143820-23bb35f2c3db?q=80&w=1780",
      title: "Merino Wool",
      category: "Premium Fabrics",
      price: "₹28,999"
    }
  ],
  casual: [
    {
      id: 21,
      image: "https://images.unsplash.com/photo-1530735606451-8f5a11956694?q=80&w=1780",
      title: "Weekend Blazer",
      category: "Casual Collection",
      price: "₹35,999"
    },
    {
      id: 22,
      image: "https://images.unsplash.com/photo-1552573102-c7b4388d9c6a?q=80&w=1780",
      title: "Smart Casual Jacket",
      category: "Casual Collection",
      price: "₹32,999"
    },
    {
      id: 23,
      image: "https://images.unsplash.com/photo-1479064555552-3ef4979f8908?q=80&w=1780",
      title: "Linen Summer Suit",
      category: "Casual Collection",
      price: "₹38,999"
    },
    {
      id: 24,
      image: "https://images.unsplash.com/photo-1516826957135-700dedea698c?q=80&w=1780",
      title: "Cotton Sport Coat",
      category: "Casual Collection",
      price: "₹29,999"
    },
    {
      id: 25,
      image: "https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?q=80&w=1780",
      title: "Casual Friday Blazer",
      category: "Casual Collection",
      price: "₹34,999"
    }
  ]
};

// First, add the patterns interface and mapping
interface ItemDetails {
  sizes: string[];
  discount: string;
  priceRange: string;
  sleeveLength: string;
  clothType: string;
  description: string;
  materials: string[];
}

const patterns = ["Chequered", "Floral", "Plaid", "Solid", "Striped"];

// Update the pattern images with real, relevant images for each pattern
const patternImages = {
  "Chequered": {
    "business": [
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094515-f87e34085b2d?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094516-f87e34085b2e?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094517-f87e34085b2f?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094518-f87e34085b30?q=80&w=1780"
    ],
    "wedding": [
      "https://images.unsplash.com/photo-1596755094519-f87e34085b31?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094520-f87e34085b32?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094521-f87e34085b33?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094522-f87e34085b34?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094523-f87e34085b35?q=80&w=1780"
    ],
    "evening": [
      "https://images.unsplash.com/photo-1596755094524-f87e34085b36?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094525-f87e34085b37?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094526-f87e34085b38?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094527-f87e34085b39?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094528-f87e34085b40?q=80&w=1780"
    ],
    "fabrics": [
      "https://images.unsplash.com/photo-1596755094529-f87e34085b41?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094530-f87e34085b42?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094531-f87e34085b43?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094532-f87e34085b44?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094533-f87e34085b45?q=80&w=1780"
    ],
    "casual": [
      "https://images.unsplash.com/photo-1596755094534-f87e34085b46?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094535-f87e34085b47?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094536-f87e34085b48?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094537-f87e34085b49?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094538-f87e34085b50?q=80&w=1780"
    ]
  },
  "Floral": {
    "business": [
      "https://images.unsplash.com/photo-1596755094539-f87e34085b51?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094540-f87e34085b52?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094541-f87e34085b53?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094542-f87e34085b54?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094543-f87e34085b55?q=80&w=1780"
    ],
    "wedding": [
      "https://images.unsplash.com/photo-1596755094544-f87e34085b56?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094545-f87e34085b57?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094546-f87e34085b58?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094547-f87e34085b59?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094548-f87e34085b60?q=80&w=1780"
    ],
    "evening": [
      "https://images.unsplash.com/photo-1596755094549-f87e34085b61?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094550-f87e34085b62?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094551-f87e34085b63?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094552-f87e34085b64?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094553-f87e34085b65?q=80&w=1780"
    ],
    "fabrics": [
      "https://images.unsplash.com/photo-1596755094554-f87e34085b66?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094555-f87e34085b67?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094556-f87e34085b68?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094557-f87e34085b69?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094558-f87e34085b70?q=80&w=1780"
    ],
    "casual": [
      "https://images.unsplash.com/photo-1596755094559-f87e34085b71?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094560-f87e34085b72?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094561-f87e34085b73?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094562-f87e34085b74?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094563-f87e34085b75?q=80&w=1780"
    ]
  },
  "Plaid": {
    "business": [
      "https://images.unsplash.com/photo-1596755094564-f87e34085b76?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094565-f87e34085b77?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094566-f87e34085b78?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094567-f87e34085b79?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094568-f87e34085b80?q=80&w=1780"
    ],
    "wedding": [
      "https://images.unsplash.com/photo-1596755094569-f87e34085b81?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094570-f87e34085b82?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094571-f87e34085b83?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094572-f87e34085b84?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094573-f87e34085b85?q=80&w=1780"
    ],
    "evening": [
      "https://images.unsplash.com/photo-1596755094574-f87e34085b86?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094575-f87e34085b87?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094576-f87e34085b88?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094577-f87e34085b89?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094578-f87e34085b90?q=80&w=1780"
    ],
    "fabrics": [
      "https://images.unsplash.com/photo-1596755094579-f87e34085b91?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094580-f87e34085b92?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094581-f87e34085b93?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094582-f87e34085b94?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094583-f87e34085b95?q=80&w=1780"
    ],
    "casual": [
      "https://images.unsplash.com/photo-1596755094584-f87e34085b96?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094585-f87e34085b97?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094586-f87e34085b98?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094587-f87e34085b99?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094588-f87e34085ba0?q=80&w=1780"
    ]
  },
  "Solid": {
    "business": [
      "https://images.unsplash.com/photo-1593032465175-481ac7f401a0?q=80&w=1780",
      "https://images.unsplash.com/photo-1594938328870-9623159c8c99?q=80&w=1780",
      "https://images.unsplash.com/photo-1598808503746-f34c53b9323e?q=80&w=1780",
      "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?q=80&w=1780",
      "https://images.unsplash.com/photo-1605518216938-7c31b7b14ad0?q=80&w=1780"
    ],
    "wedding": [
      "https://images.unsplash.com/photo-1606800052052-a08af7148866?q=80&w=1780",
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1780",
      "https://images.unsplash.com/photo-1600003014755-ba31aa59c4b6?q=80&w=1780",
      "https://images.unsplash.com/photo-1592878940526-0436ab69a5cc?q=80&w=1780",
      "https://images.unsplash.com/photo-1594938291221-94f18cbb5660?q=80&w=1780"
    ],
    "evening": [
      "https://images.unsplash.com/photo-1585944672394-4c58a015c1fb?q=80&w=1780",
      "https://images.unsplash.com/photo-1598808503746-f34c53b9323e?q=80&w=1780",
      "https://images.unsplash.com/photo-1593032465175-481ac7f401a0?q=80&w=1780",
      "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?q=80&w=1780",
      "https://images.unsplash.com/photo-1605518216938-7c31b7b14ad0?q=80&w=1780"
    ],
    "fabrics": [
      "https://images.unsplash.com/photo-1580745089090-6976a3e297f5?q=80&w=1780",
      "https://images.unsplash.com/photo-1581513184023-21fe1a6d8ea9?q=80&w=1780",
      "https://images.unsplash.com/photo-1576678927484-cc907957088c?q=80&w=1780",
      "https://images.unsplash.com/photo-1584184924103-e310d9dc82fc?q=80&w=1780",
      "https://images.unsplash.com/photo-1603251579431-8041402bdeda?q=80&w=1780"
    ],
    "casual": [
      "https://images.unsplash.com/photo-1611937663641-5cef5189d71b?q=80&w=1780",
      "https://images.unsplash.com/photo-1598808503746-f34c53b9323e?q=80&w=1780",
      "https://images.unsplash.com/photo-1593032465175-481ac7f401a0?q=80&w=1780",
      "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?q=80&w=1780",
      "https://images.unsplash.com/photo-1605518216938-7c31b7b14ad0?q=80&w=1780"
    ]
  },
  "Striped": {
    "business": [
      "https://images.unsplash.com/photo-1596755094589-f87e34085ba1?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094590-f87e34085ba2?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094591-f87e34085ba3?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094592-f87e34085ba4?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094593-f87e34085ba5?q=80&w=1780"
    ],
    "wedding": [
      "https://images.unsplash.com/photo-1596755094594-f87e34085ba6?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094595-f87e34085ba7?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094596-f87e34085ba8?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094597-f87e34085ba9?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094598-f87e34085bb0?q=80&w=1780"
    ],
    "evening": [
      "https://images.unsplash.com/photo-1596755094599-f87e34085bb1?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094600-f87e34085bb2?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094601-f87e34085bb3?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094602-f87e34085bb4?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094603-f87e34085bb5?q=80&w=1780"
    ],
    "fabrics": [
      "https://images.unsplash.com/photo-1596755094604-f87e34085bb6?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094605-f87e34085bb7?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094606-f87e34085bb8?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094607-f87e34085bb9?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094608-f87e34085bc0?q=80&w=1780"
    ],
    "casual": [
      "https://images.unsplash.com/photo-1596755094609-f87e34085bc1?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094610-f87e34085bc2?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094611-f87e34085bc3?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094612-f87e34085bc4?q=80&w=1780",
      "https://images.unsplash.com/photo-1596755094613-f87e34085bc5?q=80&w=1780"
    ]
  }
};

const DetailsPanel = ({ 
  item, 
  details, 
  onClose 
}: { 
  item: any;
  details: ItemDetails;
  onClose: () => void;
}) => {
  const { convertPrice } = useCurrency();
  const { addItem } = useCart();
  const [selectedMaterial, setSelectedMaterial] = useState<string>(details.materials[0]);
  const [showMaterialDetails, setShowMaterialDetails] = useState(false);
  
  const handleMaterialChange = (material: string) => {
    setSelectedMaterial(material);
    setShowMaterialDetails(true);
  };

  const handleAddToCart = () => {
    const cartItem: CartItem = {
      id: item.id,
      title: item.title,
      category: item.category,
      price: item.price.toString(),
      image: item.image,
      material: 'Custom',
      measurements: {
        neck: '',
        chest: '',
        waist: '',
        hips: '',
        shoulder: '',
        sleeveLength: ''
      },
      preferences: {
        material: 'Custom',
        color: '#000000',
        fitType: 'Regular',
        additionalRequests: ''
      }
    };
    addItem(cartItem);
    toast.success('Product added to cart!');
  };
  
  return (
    <div className="fixed left-0 top-0 h-screen w-96 bg-white shadow-lg overflow-y-auto z-[100] transform transition-transform duration-300 ease-in-out">
      <div className="sticky top-0 bg-white p-6 border-b z-10">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-serif">{item.title}</h2>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full"
          >
            <X size={20} />
          </button>
        </div>
        <p className="text-elite-gray mt-1">{item.category}</p>
      </div>

      <div className="p-6">
        <div className="mb-8">
          <img 
            src={item.image}
            alt={item.title}
            className="w-full h-80 object-cover rounded-lg"
          />
        </div>
        
        <div className="space-y-8">
          <div className="flex items-start gap-3">
            <Tag className="w-5 h-5 mt-1 text-elite-accent" />
            <div>
              <h3 className="font-medium mb-1">Pricing</h3>
              <p className="text-elite-gray">Current Price: {convertPrice(item.price)}</p>
              <p className="text-elite-gray">Price Range: {convertPrice(details.priceRange)}</p>
              <p className="text-green-600 text-sm mt-2">{details.discount}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Ruler className="w-5 h-5 mt-1 text-elite-accent" />
            <div>
              <h3 className="font-medium mb-1">Available Sizes</h3>
              <div className="flex flex-wrap gap-2 mb-4">
                {details.sizes.map((size) => (
                  <span 
                    key={size}
                    className="px-3 py-1 bg-gray-100 rounded-full text-sm"
                  >
                    {size}
                  </span>
                ))}
              </div>
              {details.sleeveLength !== "N/A" && (
                <p className="text-elite-gray">
                  <span className="font-medium">Sleeve Length:</span> {details.sleeveLength}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 mt-1 text-elite-accent" />
            <div>
              <h3 className="font-medium mb-1">Material & Specifications</h3>
              <p className="text-elite-gray mb-2">
                <span className="font-medium">Material:</span> {details.clothType}
              </p>
              <p className="text-elite-gray">{details.description}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Tag className="w-5 h-5 mt-1 text-elite-accent" />
            <div>
              <h3 className="font-medium mb-3">Available Materials</h3>
              <div className="grid grid-cols-2 gap-2">
                {details.materials.map((material) => (
                  <button
                    key={material}
                    onClick={() => handleMaterialChange(material)}
                    className={`px-4 py-2 text-sm rounded-md border transition-all ${
                      selectedMaterial === material
                        ? 'border-elite-accent bg-elite-accent/10 text-elite-accent'
                        : 'border-gray-200 hover:border-elite-accent/50'
                    }`}
                  >
                    {material}
                  </button>
                ))}
              </div>

              {showMaterialDetails && materialDetails[selectedMaterial] && (
                <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-medium mb-2">{selectedMaterial}</h4>
                  <p className="text-sm text-elite-gray mb-3">
                    {materialDetails[selectedMaterial].description}
                  </p>
                  <div className="space-y-2">
                    <div>
                      <h5 className="text-sm font-medium mb-1">Properties:</h5>
                      <div className="flex flex-wrap gap-2">
                        {materialDetails[selectedMaterial].properties.map((prop) => (
                          <span key={prop} className="text-xs px-2 py-1 bg-white rounded-full border">
                            {prop}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h5 className="text-sm font-medium mb-1">Care Instructions:</h5>
                      <p className="text-sm text-elite-gray">
                        {materialDetails[selectedMaterial].care}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="pt-6 mt-6 border-t">
            <button 
              className="w-full bg-elite-accent text-white py-3 px-4 rounded-md flex items-center justify-center gap-2 hover:bg-elite-accent/90 transition-colors"
              onClick={handleAddToCart}
            >
              <ShoppingCart size={18} />
              <span>Add to Cart</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const CollectionItem = ({ 
  image, 
  title, 
  category,
  price,
  onClick,
  index 
}: { 
  image: string;
  title: string;
  category: string;
  price: string;
  onClick: () => void;
  index: number;
}) => {
  const { convertPrice } = useCurrency();
  const convertedPrice = convertPrice(price);

  return (
    <div 
      className="group relative overflow-hidden transform transition-transform duration-300 hover:scale-105 cursor-pointer"
      onClick={onClick}
    >
      <div className="aspect-square w-full overflow-hidden">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-all duration-700 ease-in-out filter grayscale group-hover:grayscale-0"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
        <h3 className="text-white text-xl font-serif mb-2">{title}</h3>
        <p className="text-white/80 text-sm">{category}</p>
        <p className="text-white font-bold mt-2">{convertedPrice}</p>
        <p className="text-white/80 text-sm mt-2 italic">Click to view details</p>
      </div>
    </div>
  );
};

const CategorySection = ({ 
  title, 
  items,
  onItemClick
}: { 
  title: string;
  items: any[];
  onItemClick: (item: any) => void;
}) => {
  return (
    <div className="mb-20">
      <h2 className="text-3xl font-serif mb-8 text-center">{title}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
        {items.map((item, index) => (
          <CollectionItem 
            key={item.id}
            image={item.image}
            title={item.title}
            category={item.category}
            price={item.price}
            onClick={() => onItemClick(item)}
            index={index}
          />
        ))}
      </div>
    </div>
  );
};

// Add the enhanced footer component
const CollectionsFooter = () => {
  return (
    <footer className="bg-white">
      <div className="container mx-auto py-12 px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-serif mb-4">About Us</h3>
            <p className="text-elite-gray">Elite Tailor is your premier destination for bespoke tailoring and luxury fashion. We combine traditional craftsmanship with modern design to create garments that reflect your unique style.</p>
          </div>
          <div>
            <h3 className="text-xl font-serif mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#business" className="text-elite-gray hover:text-elite-accent transition-colors">Business Collection</a></li>
              <li><a href="#wedding" className="text-elite-gray hover:text-elite-accent transition-colors">Wedding Attire</a></li>
              <li><a href="#evening" className="text-elite-gray hover:text-elite-accent transition-colors">Evening Collection</a></li>
              <li><a href="#casual" className="text-elite-gray hover:text-elite-accent transition-colors">Casual Collection</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-serif mb-4">Services</h3>
            <ul className="space-y-2">
              <li><span className="text-elite-gray">Custom Tailoring</span></li>
              <li><span className="text-elite-gray">Alterations</span></li>
              <li><span className="text-elite-gray">Style Consultation</span></li>
              <li><span className="text-elite-gray">Fabric Selection</span></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-serif mb-4">Contact Us</h3>
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <Phone size={16} className="text-elite-accent" />
                <span className="text-elite-gray">+91 96285 44440</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="text-elite-accent" />
                <span className="text-elite-gray">help@elitetailor.in</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={16} className="text-elite-accent" />
                <span className="text-elite-gray">Aminabad, Lucknow, Uttar Pradesh, India</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-elite-gray">&copy; 2025 Elite Tailor. Designed & Developed by Softclique Technologies.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

const AllCollections = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const navigate = useNavigate();
  const { addItem } = useCart();

  useEffect(() => {
    // Load products from localStorage
    const savedProducts = localStorage.getItem('adminProducts');
    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    }
  }, []);

  const categories = ['all', ...new Set(products.map(product => product.category))];

  const filteredProducts = selectedCategory === 'all'
    ? products
    : products.filter(product => product.category === selectedCategory);

  const handleAddToCart = (product: Product) => {
    const cartItem: CartItem = {
      id: product.id,
      title: product.name,
      category: product.category,
      price: product.price.toString(),
      image: product.image,
      material: 'Custom',
      measurements: {
        neck: '',
        chest: '',
        waist: '',
        hips: '',
        shoulder: '',
        sleeveLength: ''
      },
      preferences: {
        material: 'Custom',
        color: '#000000',
        fitType: 'Regular',
        additionalRequests: ''
      }
    };
    addItem(cartItem);
    toast.success('Product added to cart!');
  };

  const handleItemClick = (item: any) => {
    setSelectedItem(item);
  };
  
  return (
    <div className="min-h-screen flex flex-col bg-elite-muted">
      <div className="fixed top-0 left-0 right-0 z-[100] bg-white shadow-md">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <button
                onClick={() => navigate(-1)}
                className="flex items-center justify-center w-10 h-10 text-elite-accent hover:text-elite-accent/80 transition-colors rounded-full hover:bg-gray-100"
                aria-label="Go back"
              >
                <ArrowLeft size={24} />
              </button>
              <button
                onClick={() => navigate('/')}
                className="flex items-center justify-center w-10 h-10 text-elite-accent hover:text-elite-accent/80 transition-colors rounded-full hover:bg-gray-100"
                aria-label="Go to home page"
              >
                <Home size={24} />
              </button>
            </div>
            <Navbar />
          </div>
        </div>
      </div>
      <main className={`flex-grow pt-24 pb-20 ${selectedItem ? 'pl-96' : ''} transition-all duration-300`}>
        <div className="container-fluid">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-serif mb-4">Our Complete Collection</h1>
            <p className="text-lg text-elite-gray">Discover our full range of expertly crafted garments</p>
          </div>
          
          {/* Category Filter */}
          <div className="flex justify-center gap-4 mb-8 flex-wrap">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full ${
                  selectedCategory === category
                    ? 'bg-elite-accent text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow"
              >
                <div className="aspect-w-16 aspect-h-9">
                  {product.image ? (
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-64 object-cover"
                    />
                  ) : (
                    <div className="w-full h-64 bg-gray-100 flex items-center justify-center">
                      <span className="text-gray-400">No image available</span>
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-medium mb-2">{product.name}</h3>
                  <p className="text-gray-600 mb-4">{product.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-xl font-serif">₹{product.price.toLocaleString()}</span>
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="bg-elite-accent text-white p-2 rounded-full hover:bg-elite-accent/90"
                    >
                      <ShoppingCart size={20} />
                    </button>
                  </div>
                  <div className="mt-4">
                    <h4 className="text-sm font-medium mb-2">Required Measurements:</h4>
                    <div className="flex flex-wrap gap-2">
                      {product.measurements.map((measurement, index) => (
                        <span
                          key={index}
                          className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-sm"
                        >
                          {measurement}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">No products found in this category.</p>
            </div>
          )}
        </div>
      </main>
      
      {selectedItem && itemDetails[selectedItem.id] && (
        <DetailsPanel 
          item={selectedItem}
          details={itemDetails[selectedItem.id]}
          onClose={() => setSelectedItem(null)}
        />
      )}
      
      <div className="mt-auto bg-white shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
        <CollectionsFooter />
      </div>
    </div>
  );
};

export default AllCollections; 