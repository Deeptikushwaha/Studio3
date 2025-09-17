import React, { useState } from "react";
import { Heart, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Badge } from "@/components/ui/badge";

export default function ProductCard({ product }) {
  const [isLiked, setIsLiked] = useState(false);

  // Force image refresh with timestamp
  const getImageUrl = (url) => {
    if (!url) return "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80&t=" + Date.now();
    return url.includes('?') ? url + "&t=" + Date.now() : url + "?t=" + Date.now();
  };

  return (
    <div className="group text-sm">
      <div className="relative mb-2">
        <Link to={createPageUrl(`Product?id=${product.id}`)} className="block relative aspect-[4/5] w-full overflow-hidden rounded-md bg-gray-100">
          <img
            src={getImageUrl(product.image_url)}
            alt={product.name}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
            key={product.id + "_" + Date.now()}
          />
        </Link>
        
        {product.is_featured && (
          <Badge className="absolute top-3 left-3 bg-white text-black border-none shadow-md">
            Best Seller
          </Badge>
        )}

        <Button
          variant="ghost"
          size="icon"
          className="absolute top-3 right-3 w-8 h-8 bg-white/50 backdrop-blur-sm hover:bg-white rounded-full"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setIsLiked(!isLiked);
          }}
        >
          <Heart className={`w-4 h-4 ${isLiked ? "fill-current text-red-500" : "text-gray-600"}`} />
        </Button>
      </div>
      
      <div className="px-1">
        <div className="flex justify-between items-center mb-2">
            <div className="flex space-x-1">
                <div className="w-4 h-4 rounded-full bg-gray-800 border-2 border-white ring-1 ring-gray-400"></div>
                <div className="w-4 h-4 rounded-full bg-blue-200 border-2 border-white ring-1 ring-gray-400"></div>
                <div className="w-4 h-4 rounded-full bg-red-300 border-2 border-white ring-1 ring-gray-400"></div>
            </div>
            {product.rating && (
                <div className="flex items-center text-xs text-gray-600">
                    <Star className="w-3.5 h-3.5 mr-1 fill-current text-gray-800" />
                    <span className="font-medium text-gray-900">{product.rating.toFixed(1)}</span>
                    <span className="ml-1">({product.review_count || 0})</span>
                </div>
            )}
        </div>
        
        <h3 className="font-medium text-gray-800 truncate pr-2">
          <Link to={createPageUrl(`Product?id=${product.id}`)}>{product.name}</Link>
        </h3>
        <p className="text-gray-500">
          US$ {product.price.toFixed(2)}
        </p>
      </div>
    </div>
  );
}