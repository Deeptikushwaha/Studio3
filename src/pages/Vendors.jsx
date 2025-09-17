
import React, { useState, useEffect } from "react";
import { Star, MapPin, Globe, Mail, Calendar, Award, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ProductService, mockProducts } from "@/services/dataService";

export default function Vendors() {
  const [vendors, setVendors] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      // Mock vendor data
      const mockVendors = [
        {
          id: "vendor-1",
          name: "Chen Pigments Co.",
          description: "Premium art pigments and materials for professional artists. Specializing in traditional and modern painting supplies.",
          location: "San Francisco, CA",
          logo_url: "https://ui-avatars.com/api/?name=Chen+Pigments&background=ea580c&color=fff",
          banner_url: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&h=200&fit=crop",
          is_verified: true,
          rating: 4.8,
          review_count: 127,
          specialty: ["pigments", "paints", "traditional art"],
          website: "https://chenpigments.com"
        },
        {
          id: "vendor-2",
          name: "Heritage Materials",
          description: "Authentic vintage and traditional art materials. We source the finest quality supplies from around the world.",
          location: "New York, NY",
          logo_url: "https://ui-avatars.com/api/?name=Heritage+Materials&background=ea580c&color=fff",
          banner_url: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=200&fit=crop",
          is_verified: true,
          rating: 4.6,
          review_count: 89,
          specialty: ["vintage", "canvas", "traditional"],
          website: "https://heritagematerials.com"
        },
        {
          id: "vendor-3",
          name: "Artisan Papers",
          description: "Handmade papers and specialty materials for watercolor and mixed media artists.",
          location: "Portland, OR",
          logo_url: "https://ui-avatars.com/api/?name=Artisan+Papers&background=ea580c&color=fff",
          banner_url: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=200&fit=crop",
          is_verified: false,
          rating: 4.4,
          review_count: 45,
          specialty: ["handmade", "paper", "watercolor"],
          website: null
        }
      ];
      
      const productsData = await ProductService.list();
      setVendors(mockVendors);
      setProducts(productsData);
    } catch (error) {
      console.error("Error loading data:", error);
    }
    setLoading(false);
  };

  const getVendorProductCount = (vendorId) => {
    return products.filter(p => p.vendor_id === vendorId).length;
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-gray-200 rounded w-1/4"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array(6).fill(0).map((_, i) => (
              <div key={i} className="h-64 bg-gray-200 rounded-2xl"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Studio 3 Trusted Vendors
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover amazing suppliers and artisans from around the world. Each vendor is carefully curated 
            to ensure quality and authenticity in every product.
          </p>
        </motion.div>
      </div>

      {/* Vendors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {vendors.map((vendor, index) => (
          <motion.div
            key={vendor.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
          >
            <Card className="group hover-lift bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden cursor-pointer">
              {/* Banner Image */}
              <div className="relative h-32 bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
                {vendor.banner_url ? (
                  <img
                    src={vendor.banner_url}
                    alt={`${vendor.name} banner`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-blue-100 to-purple-100"></div>
                )}
                
                {/* Verification Badge */}
                {vendor.is_verified && (
                  <div className="absolute top-3 right-3">
                    <Badge className="bg-green-500 text-white border-0 shadow-lg">
                      <Award className="w-3 h-3 mr-1" />
                      Verified
                    </Badge>
                  </div>
                )}
              </div>

              <CardContent className="p-6">
                {/* Logo & Name */}
                <div className="flex items-start space-x-4 mb-4">
                  <div className="w-16 h-16 bg-gray-100 rounded-xl overflow-hidden flex-shrink-0 -mt-8 border-4 border-white shadow-sm">
                    {vendor.logo_url ? (
                      <img
                        src={vendor.logo_url}
                        alt={`${vendor.name} logo`}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center">
                        <span className="text-white font-bold text-lg">
                          {vendor.name[0].toUpperCase()}
                        </span>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0 pt-2">
                    <h3 className="font-bold text-lg text-gray-900 truncate group-hover:text-gray-700 transition-colors">
                      {vendor.name}
                    </h3>
                    {vendor.location && (
                      <p className="text-sm text-gray-500 flex items-center mt-1">
                        <MapPin className="w-3 h-3 mr-1" />
                        {vendor.location}
                      </p>
                    )}
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {vendor.description}
                </p>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <p className="text-2xl font-bold text-gray-900">
                      {getVendorProductCount(vendor.id)}
                    </p>
                    <p className="text-xs text-gray-500">Products</p>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    {vendor.rating ? (
                      <>
                        <div className="flex items-center justify-center space-x-1 mb-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span className="text-lg font-bold text-gray-900">
                            {vendor.rating.toFixed(1)}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500">
                          ({vendor.review_count || 0} reviews)
                        </p>
                      </>
                    ) : (
                      <>
                        <p className="text-2xl font-bold text-gray-400">—</p>
                        <p className="text-xs text-gray-500">No ratings</p>
                      </>
                    )}
                  </div>
                </div>

                {/* Specialties */}
                {vendor.specialty && vendor.specialty.length > 0 && (
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-1">
                      {vendor.specialty.slice(0, 3).map((spec, i) => (
                        <Badge key={i} variant="outline" className="text-xs">
                          {spec}
                        </Badge>
                      ))}
                      {vendor.specialty.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{vendor.specialty.length - 3} more
                        </Badge>
                      )}
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="flex space-x-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1"
                    onClick={() => window.open(`/marketplace?vendor=${vendor.id}`, '_blank')}
                  >
                    <Package className="w-4 h-4 mr-2" />
                    View Products
                  </Button>
                  {vendor.website && (
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => window.open(vendor.website, '_blank')}
                    >
                      <Globe className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {vendors.length === 0 && (
        <div className="text-center py-16">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Package className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No vendors yet</h3>
          <p className="text-gray-500">Check back soon for amazing suppliers!</p>
        </div>
      )}
    </div>
  );
}
