import React from "react";
import { Button } from "@/components/ui/button";

const categories = [
  { id: "all", name: "All categories" },
  { id: "painting_drawing", name: "Art & Drawing" },
  { id: "arts_crafts", name: "Craft Supplies" },
  { id: "jewelry_beading", name: "Jewelry Making" },
  { id: "textile_fiber", name: "Fabric & Textiles" },
  { id: "digital_design", name: "Digital" },
  { id: "photography", name: "Photography" },
  { id: "writing_content", name: "Writing" },
  { id: "baking_food_art", name: "Food Crafts" }
];

export default function CategoryNav({ selectedCategory, setSelectedCategory }) {
  return (
    <div className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex space-x-8 overflow-x-auto py-4">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant="ghost"
              onClick={() => setSelectedCategory(category.id)}
              className={`whitespace-nowrap text-sm font-medium px-3 py-1.5 ${
                selectedCategory === category.id
                  ? "text-orange-600 border-b-2 border-orange-600 bg-transparent"
                  : "text-gray-600 hover:text-gray-900 bg-transparent"
              }`}
            >
              {category.name}
            </Button>
          ))}
        </nav>
      </div>
    </div>
  );
}