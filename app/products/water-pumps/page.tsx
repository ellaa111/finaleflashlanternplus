import { WaterPumpsLayout } from "@/components/water-pumps-layout"

const waterPumpProducts = [
  {
    id: "wp-001",
    model: "JSWM 2A",
    name: "Pedrollo JSWM 2A",
    description: "1.1kW Pump",
    price: "KSh 28,500",
    image: "/images/water-pumps/pedrollo-pkm60.png",
    features: ["1.1kW Motor", "Self-Priming", "Cast Iron Body", "High Efficiency"],
    inStock: true,
    isFeatured: true,
  },
  {
    id: "wp-002",
    model: "DDP60",
    name: "Dayliff DDP60",
    description: "0.37KW Pump",
    price: "KSh 6,700",
    image: "/images/water-pumps/dayliff-ddp60.png",
    features: ["0.37kW Motor", "Digital Controller", "Compact Design", "Energy Efficient"],
    inStock: true,
  },
  {
    id: "wp-003",
    model: "DDW 750S",
    name: "Dayliff DDW 750S",
    description: "0.7kW Drainage Pump",
    price: "KSh 11,199",
    image: "/images/water-pumps/dayliff-750-pool-pump.png",
    features: ["0.7kW Motor", "Drainage Application", "Robust Construction", "Float Switch Compatible"],
    inStock: true,
  },
  {
    id: "wp-004",
    model: "DDF50",
    name: "Dayliff DDF50",
    description: "750S Fountain Pump",
    price: "KSh 11,455",
    image: "/images/water-pumps/dayliff-ddw750v.png",
    features: ["Fountain Application", "Submersible Design", "Corrosion Resistant", "Quiet Operation"],
    inStock: true,
  },
  {
    id: "wp-005",
    model: "Presscontrol",
    name: "Accessory Presscontrol",
    description: '1.5kW 1"',
    price: "KSh 13,500",
    image: "/images/water-pumps/press-control.png",
    features: ["1.5kW Capacity", '1" Connection', "Automatic Control", "LED Indicators"],
    inStock: true,
    isFeatured: true,
  },
  {
    id: "wp-006",
    model: "DDA 1200C",
    name: "Dayliff DDA 1200C",
    description: "1.2kW Submersible Pump",
    price: "KSh 26,000",
    image: "/images/water-pumps/dayliff-dda1200.png",
    features: ["1.2kW Motor", "Submersible Design", "Stainless Steel", "Float Switch Included"],
    inStock: true,
  },
  {
    id: "wp-007",
    model: "Control Brio",
    name: "Control Brio",
    description: "Pump Controller",
    price: "KSh 12,165",
    image: "/images/water-pumps/brio-pump-controller.png",
    features: ["Digital Display", "Pressure Gauge", "Automatic Control", "Easy Installation"],
    inStock: true,
  },
  {
    id: "wp-008",
    model: "pKm60",
    name: "Pedrollo pKm60",
    description: ".37kW Water Pump",
    price: "KSh 9,000",
    image: "/images/water-pumps/pedrollo-pkm60.png",
    features: ["0.37kW Motor", "Centrifugal Design", "Self-Priming", "Compact Size"],
    inStock: true,
  },
  {
    id: "wp-009",
    model: "Mineral Pot",
    name: "Dayliff Mineral",
    description: "Water Pot",
    price: "KSh 4,000",
    image: "/images/water-pumps/dayliff-mineral-pot.png",
    features: ["Multi-Stage Filtration", "Mineral Enhancement", "Portable Design", "Easy Maintenance"],
    inStock: true,
  },
  {
    id: "wp-010",
    model: "YDF-3",
    name: "Dayliff YDF-3",
    description: "Floatswitch",
    price: "KSh 1,664",
    image: "/images/water-pumps/float-switch.png",
    features: ["Automatic Control", "Water Level Sensing", "Durable Cable", "Easy Installation"],
    inStock: true,
  },
]

export default function WaterPumpsPage() {
  return (
    <WaterPumpsLayout
      title="Water Pumps - General Machinery"
      description="Professional water pumping solutions for industrial, residential, and agricultural applications"
      products={waterPumpProducts}
    />
  )
}
