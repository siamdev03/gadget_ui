import {
  BadgePercent,
  Truck,
  RefreshCcw,
  Tag,
  Headphones,
} from "lucide-react";

export default function FeatureBar() {
  const features = [
    {
      icon: <BadgePercent className="text-purple-500" />,
      text: "36 Months EMI",
    },
    {
      icon: <Truck className="text-yellow-500" />,
      text: "Fastest Home Delivery",
    },
    {
      icon: <RefreshCcw className="text-green-500" />,
      text: "Exchange Facility",
    },
    {
      icon: <Tag className="text-red-500" />,
      text: "Best Price Deals",
    },
    {
      icon: <Headphones className="text-orange-500" />,
      text: "After-Sales Service",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto mt-6 px-4">
      <div className="bg-gray-100 rounded-2xl shadow-sm px-6 py-4 flex items-center justify-between gap-4 flex-wrap">
        
        {features.map((item, i) => (
          <div
            key={i}
            className="flex items-center gap-3 text-gray-700 text-sm"
          >
            <div className="text-2xl">{item.icon}</div>
            <span className="font-medium">{item.text}</span>
          </div>
        ))}

      </div>
    </div>
  );
}