import React from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Palette, 
  Scissors, 
  Shirt, 
  Gem, 
  Monitor, 
  PenTool, 
  ChefHat, 
  Camera,
  Brush,
  Package
} from "lucide-react";

const categories = [
  { id: "all", name: "All Products" },
  { id: "painting_drawing", name: "Painting & Drawing" },
  { id: "arts_crafts", name: "Arts & Crafts" },
  { id: "textile_fiber", name: "Textile & Fiber" },
  { id: "jewelry_beading", name: "Jewelry & Beading" },
  { id: "digital_design", name: "Digital Design" },
  { id: "writing_content", name: "Writing" },
  { id: "baking_food_art", name: "Food Art" },
  { id: "photography", name: "Photography" },
];

export default function CategoryFilter({ selectedCategory, setSelectedCategory, products }) {
  const getCategoryCount = (categoryId) => {
    if (categoryId === "all") return products.length;
    return products.filter(p => p.category === categoryId).length;
  };

  return (
    <div>
      <h3 className="font-semibold text-gray-900 mb-4 text-lg">Categories</h3>
      <div className="space-y-1">
        {categories.map((category) => {
          const count = getCategoryCount(category.id);
          const isSelected = selectedCategory === category.id;
          
          return (
            <Button
              key={category.id}
              variant="ghost"
              className={`w-full justify-start h-auto p-2 text-base font-normal ${
                isSelected 
                  ? "text-gray-900 font-semibold bg-gray-100" 
                  : "text-gray-600 hover:text-gray-900 hover:bg-gray-100/80"
              }`}
              onClick={() => setSelectedCategory(category.id)}
            >
              <span className="flex-1 text-left">{category.name}</span>
               <span className={`text-sm ${isSelected ? 'text-gray-800' : 'text-gray-400'}`}>
                {count}
              </span>
            </Button>
          );
        })}
      </div>
    </div>
  );
}