
import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { SlidersHorizontal, LayoutGrid } from "lucide-react";
import ProductCard from "../components/marketplace/ProductCard";
import { ProductService, mockProducts } from "@/services/dataService";

export default function Category() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedSubcategory, setSelectedSubcategory] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  
  const location = useLocation(); 
  const urlParams = new URLSearchParams(location.search);
  const categoryParam = urlParams.get('category') || 'art_drawing';

  useEffect(() => {
    const subcategoryParam = urlParams.get('subcategory');
    if (subcategoryParam) {
        setSelectedSubcategory(subcategoryParam);
    } else {
        setSelectedSubcategory("all");
    }
    loadProducts();
  }, [categoryParam, location.search]);

  const loadProducts = async () => {
    setLoading(true);
    try {
      // Mock product filtering - in a real app, this would filter by category
      const data = await ProductService.list();
      setProducts(data);
    } catch (error) {
      console.error("Error loading products:", error);
    }
    setLoading(false);
  };

  const categoryData = {
    art_drawing: {
      name: "Art & Drawing",
      subcategories: ["all", "paints", "brushes", "surfaces", "pencils", "pens_markers", "mediums_varnishes", "accessories"]
    },
    craft_supplies: {
      name: "Craft Supplies", 
      subcategories: ["all", "adhesives", "cutting_tools", "craft_kits", "versatile_materials", "storage_organization"]
    },
    jewelry_making: {
      name: "Jewelry Making",
      subcategories: ["all", "beads", "jewelry_findings", "wires_cording", "jewelry_tools"]
    },
    fabric_textiles: {
      name: "Fabric & Textiles",
      subcategories: ["all", "yarn_thread", "knitting_crochet", "embroidery", "sewing_notions", "felting"]
    },
    digital_design: {
      name: "Digital Design",
      subcategories: ["all", "tablets_stylus", "printer_supplies", "cutting_machine"]
    },
    photography: {
      name: "Photography",
      subcategories: ["all", "camera_gear", "lighting_equipment", "photo_accessories"]
    },
    writing: {
      name: "Writing",
      subcategories: ["all", "journals_notebooks", "writing_pens", "digital_assets"]
    }
  };

  const currentCategory = categoryData[categoryParam] || categoryData.art_drawing;

  const filteredProducts = products.filter(product => {
    if (selectedSubcategory === "all") return true;
    // Direct comparison as both selectedSubcategory and product.subcategory are expected to be snake_case
    return product.subcategory === selectedSubcategory;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price_low":
        return a.price - b.price;
      case "price_high":
        return b.price - a.price;
      case "rating":
        return (b.rating || 0) - (a.rating || 0);
      default:
        return new Date(b.created_date) - new Date(a.created_date);
    }
  });

  return (
    <div className="bg-white min-h-screen">
      <div className="pt-8 px-4">
        <h1 className="text-sm font-medium text-gray-900 mb-4">
          {currentCategory.name}
        </h1>
        <nav className="flex flex-wrap items-center gap-x-4 gap-y-2">
          {currentCategory.subcategories.map((subcategory) => {
            return (
              <button
                key={subcategory}
                onClick={() => setSelectedSubcategory(subcategory)}
                className={`text-xs font-medium pb-1 transition-colors duration-200 ${
                  selectedSubcategory === subcategory
                    ? "text-gray-900 border-b-2 border-gray-900"
                    : "text-gray-500 hover:text-gray-900"
                }`}
              >
                {/* Convert snake_case to Title Case for display */}
                {subcategory.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
              </button>
            )
          })}
        </nav>
      </div>

      <div className="sticky top-[100px] bg-white z-10 pt-8 mb-8 px-4">
        <div className="flex items-center justify-between pb-4">
          <h2 className="text-sm font-medium text-gray-900">
            Filter and Order
          </h2>
          <div className="flex border border-gray-300 divide-x divide-gray-300 rounded-sm">
            <Button variant='ghost' size="icon" className="h-8 w-8 rounded-none bg-gray-100">
              <LayoutGrid className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      <main className="w-full">
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-2 gap-y-3 px-4">
            {Array(12).fill(0).map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-gray-200 rounded-md aspect-[4/5] mb-3"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              </div>
            ))}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-x-2 gap-y-3 px-4">
              {sortedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            {sortedProducts.length === 0 && !loading && (
              <div className="text-center py-16 col-span-full px-4 sm:px-6 lg:px-8">
                <p className="text-gray-500 text-lg">No products found in this category.</p>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
