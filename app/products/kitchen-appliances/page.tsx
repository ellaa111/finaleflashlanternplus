import { WaterPumpsLayout } from "@/components/water-pumps-layout"

const kitchenApplianceProducts = [
  {
    id: "ka-001",
    model: "GK5449",
    name: "1.7L Electric Plastic Kettle",
    description: "Compact electric kettle with 1.7L capacity, perfect for daily use with automatic shut-off feature.",
    price: "Ksh 1,750",
    image: "/images/kitchen-appliances/black-electric-kettle.png",
    features: ["1.7L Capacity", "Automatic Shut-off", "Boil-dry Protection", "360° Swivel Base"],
    inStock: true,
    isFeatured: true,
    discount: "-10%",
  },
  {
    id: "ka-002",
    model: "GK38042",
    name: "1.8L Stainless Steel Kettle",
    description: "Premium stainless steel electric kettle with 1.8L capacity and elegant design.",
    price: "Ksh 2,175",
    image: "/images/kitchen-appliances/stainless-steel-kettle.png",
    features: ["1.8L Capacity", "Stainless Steel Body", "LED Indicator", "Concealed Heating Element"],
    inStock: true,
    discount: "-10%",
  },
  {
    id: "ka-003",
    model: "KNGC6034",
    name: "Stainless Steel Double Gas Burner",
    description: "High-quality double gas burner with stainless steel construction and efficient flame control.",
    price: "Ksh 3,995",
    image: "/images/kitchen-appliances/krypton-gas-burner.png",
    features: ["Double Burner", "Stainless Steel", "Adjustable Flame", "Compact Design"],
    inStock: true,
    isNew: true,
    discount: "-10%",
  },
  {
    id: "ka-004",
    model: "GAF 35701",
    name: "Digital Air Fryer",
    description: "Advanced digital air fryer with multiple cooking presets for healthy, oil-free cooking.",
    price: "Ksh 8,500",
    image: "/images/kitchen-appliances/digital-air-fryer.png",
    features: ["Digital Display", "Multiple Presets", "Oil-Free Cooking", "Easy Clean Basket"],
    inStock: true,
    discount: "-10%",
  },
  {
    id: "ka-005",
    model: "GSB54851",
    name: "High-Speed Blender",
    description: "Powerful blender with glass pitcher and multiple speed settings for smoothies and food preparation.",
    price: "Ksh 4,500",
    image: "/images/kitchen-appliances/pink-blender.png",
    features: ["Glass Pitcher", "Multiple Speeds", "Pulse Function", "Easy Pour Spout"],
    inStock: true,
    isFeatured: true,
  },
  {
    id: "ka-006",
    model: "GMO2706CB",
    name: "Digital Microwave Oven",
    description: "Countertop microwave oven with digital controls and multiple cooking functions.",
    price: "Ksh 12,900",
    image: "/images/kitchen-appliances/microwave-oven.png",
    features: ["Digital Controls", "Multiple Functions", "Timer Display", "Child Safety Lock"],
    inStock: true,
  },
]

export default function KitchenAppliancesPage() {
  return (
    <WaterPumpsLayout
      title="Kitchen Appliances - Culinary Excellence"
      description="Modern kitchen equipment and appliances for professional cooking and food preparation"
      products={kitchenApplianceProducts}
    />
  )
}
