import React from "react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";

export default function FilterSidebar({ priceRange, setPriceRange, products }) {
  const priceRanges = [
    { label: "Under $25", min: 0, max: 25 },
    { label: "$25 to $50", min: 25, max: 50 },
    { label: "$50 to $100", min: 50, max: 100 },
    { label: "$100 to $200", min: 100, max: 200 },
    { label: "Over $200", min: 200, max: 1000 }
  ];

  const materials = [
    "Canvas", "Paper", "Wood", "Metal", "Ceramic", "Fabric", "Glass", "Plastic", "Leather", "Stone"
  ];

  return (
    <div className="space-y-8 p-4">
      {/* Price */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Price</h3>
        <div className="space-y-3">
          {priceRanges.map((range) => (
            <label key={range.label} className="flex items-center">
              <input
                type="radio"
                name="price"
                checked={priceRange[0] === range.min && priceRange[1] === range.max}
                onChange={() => setPriceRange([range.min, range.max])}
                className="w-4 h-4 text-orange-600 border-gray-300 focus:ring-orange-500"
              />
              <span className="ml-2 text-sm text-gray-600">{range.label}</span>
            </label>
          ))}
        </div>
        
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="flex items-center space-x-2">
            <Input
              type="number"
              placeholder="Min"
              value={priceRange[0]}
              onChange={(e) => setPriceRange([parseInt(e.target.value) || 0, priceRange[1]])}
              className="w-20 text-sm"
            />
            <span className="text-gray-400">to</span>
            <Input
              type="number"
              placeholder="Max"
              value={priceRange[1]}
              onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value) || 1000])}
              className="w-20 text-sm"
            />
          </div>
        </div>
      </div>

      {/* Customer Rating */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Customer rating</h3>
        <div className="space-y-2">
          {[5, 4, 3].map((rating) => (
            <label key={rating} className="flex items-center">
              <input
                type="checkbox"
                className="w-4 h-4 text-orange-600 border-gray-300 focus:ring-orange-500"
              />
              <div className="ml-2 flex items-center">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < rating ? "text-yellow-400 fill-current" : "text-gray-300"
                    }`}
                  />
                ))}
                <span className="ml-1 text-sm text-gray-600">& up</span>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Special Offers */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Special offers</h3>
        <div className="space-y-2">
          <label className="flex items-center">
            <input
              type="checkbox"
              className="w-4 h-4 text-orange-600 border-gray-300 focus:ring-orange-500"
            />
            <span className="ml-2 text-sm text-gray-600">On sale</span>
          </label>
          <label className="flex items-center">
            <input
              type="checkbox"
              className="w-4 h-4 text-orange-600 border-gray-300 focus:ring-orange-500"
            />
            <span className="ml-2 text-sm text-gray-600">Free shipping</span>
          </label>
        </div>
      </div>

      {/* Material */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Material</h3>
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {materials.map((material) => (
            <label key={material} className="flex items-center">
              <input
                type="checkbox"
                className="w-4 h-4 text-orange-600 border-gray-300 focus:ring-orange-500"
              />
              <span className="ml-2 text-sm text-gray-600">{material}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Clear Filters */}
      <div className="pt-4 border-t border-gray-200">
        <Button 
          variant="outline" 
          className="w-full" 
          onClick={() => setPriceRange([0, 1000])}
        >
          Clear all filters
        </Button>
      </div>
    </div>
  );
}