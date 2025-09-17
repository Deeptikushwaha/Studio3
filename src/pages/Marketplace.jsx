import React, { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardFooter, CardHeader } from "@/components/ui/card";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle } from "@/components/ui/drawer";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { 
  ListFilter, 
  ShoppingCart, 
  ShoppingBag, 
  Package, 
  ArrowDownWideNarrow,
  Heart
} from "lucide-react";
import { toast } from "sonner";
import { mockProducts } from "@/services/dataService";
import { motion } from "framer-motion";

export default function Marketplace() {
  const [products] = useState(mockProducts);
  const [filteredProducts, setFilteredProducts] = useState(mockProducts);
  const [loading, setLoading] = useState(false);
  const [cart, setCart] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [isCheckoutDrawerOpen, setIsCheckoutDrawerOpen] = useState(false);
  const [sortBy, setSortBy] = useState("relevance");
  const [filters, setFilters] = useState({});
  const [showFilters, setShowFilters] = useState(false);

  // Load cart from localStorage on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedCart = localStorage.getItem("marketplace-cart");
      if (savedCart) {
        setCart(JSON.parse(savedCart));
      }
    }
  }, []);

  // Save cart to localStorage when it changes
  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("marketplace-cart", JSON.stringify(cart));
    }
  }, [cart]);

  // Apply filters and sorting
  useEffect(() => {
    let filtered = [...products];

    // Apply filters
    if (filters.category) {
      filtered = filtered.filter(p => p.category === filters.category);
    }
    if (filters.search) {
      const search = filters.search.toLowerCase();
      filtered = filtered.filter(p => 
        p.title.toLowerCase().includes(search) ||
        p.artist.toLowerCase().includes(search) ||
        p.tags.some(tag => tag.toLowerCase().includes(search))
      );
    }
    if (filters.sustainability) {
      filtered = filtered.filter(p => p.sustainability === filters.sustainability);
    }
    if (filters.vendorType) {
      filtered = filtered.filter(p => p.vendorType === filters.vendorType);
    }
    if (filters.priceRange) {
      filtered = filtered.filter(p => 
        p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]
      );
    }

    // Apply sorting
    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        // Mock sorting by newest
        break;
      default:
        // Relevance (default order)
        break;
    }

    setFilteredProducts(filtered);
  }, [products, filters, sortBy]);

  const addToCart = useCallback((product, quantity = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, cartQuantity: item.cartQuantity + quantity }
            : item
        );
      }
      return [...prev, { ...product, cartQuantity: quantity }];
    });
    toast.success("Added to cart");
  }, []);

  const updateCartQuantity = useCallback((productId, quantity) => {
    setCart(prev => {
      if (quantity <= 0) {
        return prev.filter(item => item.id !== productId);
      }
      return prev.map(item =>
        item.id === productId
          ? { ...item, cartQuantity: quantity }
          : item
      );
    });
  }, []);

  const removeFromCart = useCallback((productId) => {
    setCart(prev => prev.filter(item => item.id !== productId));
    toast.success("Removed from cart");
  }, []);

  const handleCheckout = useCallback(() => {
    setLoading(true);
    // Simulate checkout
    setTimeout(() => {
    setLoading(false);
      setCart([]);
      setIsCheckoutDrawerOpen(false);
      toast.success("Order placed successfully!");
    }, 2000);
  }, []);

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.cartQuantity), 0);
  const activeFilterCount = Object.values(filters).filter(Boolean).length;

  return (
    <div className="space-y-6">
      {/* Hero Section - Vetrina Style with Scroll Animation */}
      <section className="bg-white relative overflow-hidden">
        <div className="container max-w-7xl mx-auto px-4 py-20 lg:py-32">
          <div className="text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
                Discover Quality Art Materials for Every Creative Journey
              </h1>
              <p className="text-xl lg:text-2xl text-gray-600 mb-12 max-w-2xl mx-auto">
                From independent artists and trusted suppliers worldwide
              </p>
            </motion.div>
            
            {/* Search Bar - Vetrina Style */}
            <motion.div 
              className="max-w-2xl mx-auto mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="relative">
                <Input
                  placeholder="Search for art materials, supplies, tools..."
                  className="w-full h-14 text-lg pl-6 pr-20 border-2 border-gray-200 rounded-full focus:border-blue-500 focus:ring-0"
                />
                <Button 
                  className="absolute right-2 top-2 h-10 px-6 bg-blue-600 hover:bg-blue-700 text-white rounded-full"
                  onClick={() => {
                    const mainContent = document.getElementById('main-content');
                    if (mainContent) {
                      mainContent.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                >
                  Find Materials
                </Button>
              </div>
            </motion.div>

            {/* Promotional Banner */}
            <motion.div 
              className="bg-blue-100 text-blue-800 px-6 py-3 rounded-full inline-block text-sm font-medium"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              🎨 Holiday Sale! Art supplies are up to 50% off!
            </motion.div>
          </div>
        </div>
      </section>

      {/* Popular Materials Section - Vetrina Style with Scroll Animation */}
      <section className="bg-gray-50 py-16">
        <div className="container max-w-7xl mx-auto px-4">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Popular Materials
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover our top picks that blend quality, creativity, and inspiration for every artist.
            </p>
          </motion.div>

          {/* Featured Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {filteredProducts.slice(0, 4).map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="group hover:shadow-xl transition-all duration-300 bg-white">
                  <CardHeader className="p-0">
                    <div className="aspect-square overflow-hidden rounded-t-lg">
                      <img
                        src={product.image}
                        alt={product.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="secondary" className="text-xs">
                          {product.category}
                        </Badge>
                        {product.originalPrice && (
                          <Badge className="bg-red-100 text-red-800 text-xs">
                            Sale
                          </Badge>
                        )}
                      </div>
                      <h3 className="font-semibold text-gray-900 mb-1 line-clamp-2">{product.title}</h3>
                      <p className="text-sm text-gray-500 mb-2">by {product.artist}</p>
                      <div className="flex items-center gap-2">
                        {product.originalPrice && (
                          <span className="text-sm text-gray-400 line-through">
                            ${product.originalPrice.toFixed(2)}
                          </span>
                        )}
                        <span className="font-bold text-lg">${product.price.toFixed(2)}</span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardFooter className="p-4 pt-0">
                    <Button
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                      onClick={() => addToCart(product)}
                    >
                      <ShoppingBag className="h-4 w-4 mr-2" />
                      Add to Cart
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div 
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Button variant="outline" size="lg" className="px-8">
              View All Materials
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Shop by Categories - Vetrina Style with Scroll Animation */}
      <section className="py-16 bg-white">
        <div className="container max-w-7xl mx-auto px-4">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Shop by Categories
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore our curated collection and find the perfect materials for your creative projects.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { name: "Paints", icon: "🎨", color: "bg-blue-100 text-blue-800" },
              { name: "Canvas", icon: "🖼️", color: "bg-green-100 text-green-800" },
              { name: "Brushes", icon: "🖌️", color: "bg-purple-100 text-purple-800" },
              { name: "Papers", icon: "📄", color: "bg-yellow-100 text-yellow-800" },
              { name: "Tools", icon: "🔧", color: "bg-gray-100 text-gray-800" },
              { name: "Digital", icon: "💻", color: "bg-pink-100 text-pink-800" }
            ].map((category, index) => (
              <motion.button
                key={category.name}
                className={`p-6 rounded-xl text-center hover:scale-105 transition-all duration-300 ${category.color}`}
                onClick={() => setFilters(prev => ({ ...prev, category: category.name.toLowerCase() }))}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="text-3xl mb-2">{category.icon}</div>
                <div className="font-semibold">{category.name}</div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Primary Content Column */}
          <div className="lg:col-span-2">
            {/* Toolbar */}
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between mb-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="relative">
                  <Input
                    placeholder="Search materials..."
                    className="w-full sm:w-64"
                    value={filters.search || ""}
                    onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
                  />
                </div>

                <Select value={filters.category} onValueChange={(value) => 
                  setFilters(prev => ({ ...prev, category: value === "all" ? undefined : value }))
                }>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="paint">Paint</SelectItem>
                    <SelectItem value="textiles">Textiles</SelectItem>
                    <SelectItem value="paper">Paper</SelectItem>
                    <SelectItem value="pigments">Pigments</SelectItem>
                    <SelectItem value="tools">Tools</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-40">
                    <ArrowDownWideNarrow className="h-4 w-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="relevance">Relevance</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="newest">Newest</SelectItem>
                  </SelectContent>
                </Select>

                <Button
                  variant="outline"
                  onClick={() => setShowFilters(!showFilters)}
                  className="flex items-center gap-2"
                >
                  <ListFilter className="h-4 w-4" />
                  Filters
                  {activeFilterCount > 0 && (
                    <Badge variant="secondary" className="ml-1">
                      {activeFilterCount}
                    </Badge>
                  )}
                </Button>
              </div>

              {/* Cart Summary */}
              {cart.length > 0 && (
                <Button
                  variant="outline"
                  onClick={() => setIsCheckoutDrawerOpen(true)}
                  className="flex items-center gap-2"
                >
                  <ShoppingCart className="h-4 w-4" />
                  Cart ({cart.length}) - ${cartTotal.toFixed(2)}
                </Button>
              )}
            </div>

            {/* Active Filters */}
            {activeFilterCount > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {Object.entries(filters).map(([key, value]) => {
                  if (!value) return null;
                  return (
                    <Badge
                      key={key}
                      variant="secondary"
                      className="flex items-center gap-1 cursor-pointer"
                      onClick={() => setFilters(prev => ({ ...prev, [key]: undefined }))}
                    >
                      {key}: {value.toString()}
                      <span className="ml-1">×</span>
                    </Badge>
                  );
                })}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setFilters({})}
                  className="h-6 px-2 text-xs"
                >
                  Clear all
                </Button>
              </div>
            )}

            {/* Filters Panel */}
            {showFilters && (
              <Card className="p-4 mb-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label className="text-sm font-medium mb-2 block">Price Range</Label>
                    <div className="flex items-center gap-2">
                      <Input
                        type="number"
                        placeholder="Min"
                        className="w-20"
                        value={filters.priceRange?.[0] || ""}
                        onChange={(e) => {
                          const min = parseFloat(e.target.value) || 0;
                          setFilters(prev => ({ 
                            ...prev, 
                            priceRange: [min, prev.priceRange?.[1] || 1000] 
                          }));
                        }}
                      />
                      <span>-</span>
                      <Input
                        type="number"
                        placeholder="Max"
                        className="w-20"
                        value={filters.priceRange?.[1] || ""}
                        onChange={(e) => {
                          const max = parseFloat(e.target.value) || 1000;
                          setFilters(prev => ({ 
                            ...prev, 
                            priceRange: [prev.priceRange?.[0] || 0, max] 
                          }));
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <Label className="text-sm font-medium mb-2 block">Sustainability</Label>
                    <Select 
                      value={filters.sustainability} 
                      onValueChange={(value) => 
                        setFilters(prev => ({ ...prev, sustainability: value === "all" ? undefined : value }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="All types" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Types</SelectItem>
                        <SelectItem value="eco-friendly">Eco-friendly</SelectItem>
                        <SelectItem value="traditional">Traditional</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className="text-sm font-medium mb-2 block">Vendor Type</Label>
                    <Select 
                      value={filters.vendorType} 
                      onValueChange={(value) => 
                        setFilters(prev => ({ ...prev, vendorType: value === "all" ? undefined : value }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="All vendors" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Vendors</SelectItem>
                        <SelectItem value="independent">Independent</SelectItem>
                        <SelectItem value="established">Established</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </Card>
            )}

            {/* Product Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {loading ? (
                Array.from({ length: 6 }).map((_, i) => (
                  <Card key={`loading-${i}`} className="animate-pulse">
                    <CardHeader>
                      <div className="aspect-square bg-gray-100 rounded-md mb-4" />
                      <div className="h-4 bg-gray-100 rounded w-3/4 mb-2" />
                      <div className="h-3 bg-gray-100 rounded w-1/2" />
                    </CardHeader>
                  </Card>
                ))
              ) : (
                filteredProducts.length === 0 ? (
                  <div className="col-span-full text-center py-12">
                    <Package className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                    <h3 className="text-lg font-medium mb-2">No products found</h3>
                    <p className="text-gray-500 mb-4">Try adjusting your filters or search terms</p>
                    <Button onClick={() => setFilters({})}>Clear filters</Button>
                  </div>
                ) : (
                  filteredProducts.map((product) => (
                    <Card key={product.id} className="group hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <div className="aspect-square overflow-hidden rounded-md mb-4">
                          <img
                            src={product.image}
                            alt={product.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                          />
                        </div>
                        <div>
                          <h3 className="font-medium line-clamp-2 mb-1">{product.title}</h3>
                          <p className="text-sm text-gray-500 mb-2">{product.artist}</p>
                          <div className="flex items-center gap-2 mb-2">
                            {product.originalPrice && (
                              <span className="text-sm text-gray-400 line-through">
                                ${product.originalPrice.toFixed(2)}
                              </span>
                            )}
                            <span className="font-medium">${product.price.toFixed(2)}</span>
                          </div>
                          <div className="flex flex-wrap gap-1 mb-3">
                            {product.tags.slice(0, 2).map((tag) => (
                              <Badge key={tag} variant="secondary" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </CardHeader>
                      <CardFooter className="flex flex-col gap-2">
                        <div className="flex w-full gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            className="flex-1"
                            onClick={() => {
                              setSelectedProduct(product);
                              setIsProductModalOpen(true);
                            }}
                          >
                            View
                          </Button>
                          <Button
                            size="sm"
                            className="flex-1 bg-orange-600 hover:bg-orange-700"
                            onClick={() => addToCart(product)}
                            disabled={!product.inStock}
                          >
                            <ShoppingBag className="h-4 w-4 mr-1" />
                            Add to Cart
                          </Button>
                        </div>
                      </CardFooter>
                    </Card>
                  ))
                )
              )}
            </div>
          </div>

          {/* Secondary Content Column - Contextual Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              <div className="bg-white border rounded-lg p-6">
                <h3 className="font-semibold mb-4">Featured Categories</h3>
                <div className="space-y-2">
                  <button className="block w-full text-left px-3 py-2 hover:bg-gray-100 rounded-md text-sm">
                    Premium Pigments
                  </button>
                  <button className="block w-full text-left px-3 py-2 hover:bg-gray-100 rounded-md text-sm">
                    Canvas & Textiles
                  </button>
                  <button className="block w-full text-left px-3 py-2 hover:bg-gray-100 rounded-md text-sm">
                    Specialty Papers
                  </button>
                  <button className="block w-full text-left px-3 py-2 hover:bg-gray-100 rounded-md text-sm">
                    Professional Tools
                  </button>
                </div>
              </div>
              
              <div className="bg-white border rounded-lg p-6">
                <h3 className="font-semibold mb-4">Sustainable Options</h3>
                <p className="text-sm text-gray-500 mb-3">
                  Discover eco-friendly materials from verified sustainable suppliers.
                </p>
                <button className="text-sm text-orange-600 hover:text-orange-700 font-medium">
                  View all sustainable products →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Vetrina-Style Product Detail Modal */}
      <Dialog open={isProductModalOpen} onOpenChange={setIsProductModalOpen}>
        <DialogContent className="max-w-7xl max-h-[95vh] overflow-hidden p-0">
          {selectedProduct && (
            <div className="flex flex-col lg:flex-row h-full">
              {/* Product Images - Vetrina Style */}
              <div className="lg:w-1/2 bg-gray-50 p-8">
                <div className="relative">
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.title}
                    className="w-full aspect-square object-cover rounded-2xl shadow-2xl"
                  />
                  
                  {/* Sale Badge */}
                  {selectedProduct.originalPrice && (
                    <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      Sale
                    </div>
                  )}
                  
                  {/* Favorite Button */}
                  <button className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-lg hover:bg-white transition-colors">
                    <Heart className="h-5 w-5 text-gray-600" />
                  </button>
                </div>
              </div>

              {/* Product Details - Vetrina Style */}
              <div className="lg:w-1/2 p-8 flex flex-col justify-between">
                <div className="space-y-6">
                  {/* Header */}
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="secondary" className="text-xs">
                        {selectedProduct.category}
                      </Badge>
                      {selectedProduct.originalPrice && (
                        <Badge className="bg-red-100 text-red-800 text-xs">
                          Sale
                        </Badge>
                      )}
                    </div>
                    <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
                      {selectedProduct.title}
                    </h1>
                    <p className="text-lg text-gray-600 mb-1">by {selectedProduct.artist}</p>
                    <p className="text-sm text-gray-500">{selectedProduct.vendor}</p>
                  </div>

                  {/* Price */}
                  <div className="flex items-center gap-3">
                    {selectedProduct.originalPrice && (
                      <span className="text-xl text-gray-400 line-through">
                        ${selectedProduct.originalPrice.toFixed(2)}
                      </span>
                    )}
                    <span className="text-4xl font-bold text-gray-900">
                      ${selectedProduct.price.toFixed(2)}
                    </span>
                    {selectedProduct.originalPrice && (
                      <span className="text-sm text-red-600 font-semibold">
                        Save ${(selectedProduct.originalPrice - selectedProduct.price).toFixed(2)}
                      </span>
                    )}
                  </div>

                  {/* Rating */}
                  <div className="flex items-center gap-2">
                    <div className="flex">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span
                          key={`star-${i}`}
                          className={`text-lg ${
                            i < 4 ? 'text-yellow-400' : 'text-gray-300'
                          }`}
                        >
                          ★
                        </span>
                      ))}
                    </div>
                    <span className="text-sm text-gray-600">(4.8) • 127 reviews</span>
                  </div>

                  {/* Description */}
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Description</h3>
                    <p className="text-gray-600 leading-relaxed">{selectedProduct.description}</p>
                  </div>

                  {/* Materials */}
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Materials</h3>
                    <p className="text-gray-600">{selectedProduct.materials}</p>
                  </div>

                  {/* Tags */}
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Tags</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedProduct.tags.map((tag) => (
                        <Badge key={tag} variant="outline" className="text-sm">
                          {tag}
                        </Badge>
            ))}
          </div>
                  </div>

                  {/* Shipping Info */}
                  <div className="bg-gray-50 rounded-xl p-4">
                    <h3 className="font-semibold mb-2">Shipping & Returns</h3>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span>Free shipping on orders over $50</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span>30-day return policy</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                        <span>Estimated delivery: 3-5 business days</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons - Vetrina Style */}
                <div className="space-y-4 pt-6 border-t">
                  <div className="flex gap-3">
                    <Button
                      className="flex-1 bg-blue-600 hover:bg-blue-700 text-white h-14 text-lg font-semibold rounded-xl"
                      onClick={() => {
                        addToCart(selectedProduct);
                        setIsProductModalOpen(false);
                      }}
                      disabled={!selectedProduct.inStock}
                    >
                      <ShoppingBag className="h-5 w-5 mr-2" />
                      Add to Cart
                    </Button>
                    <Button
                      variant="outline"
                      className="flex-1 h-14 text-lg font-semibold rounded-xl border-2"
                      onClick={() => {
                        addToCart(selectedProduct);
                        setIsProductModalOpen(false);
                        setIsCheckoutDrawerOpen(true);
                      }}
                      disabled={!selectedProduct.inStock}
                    >
                      Buy Now
                    </Button>
                  </div>
                  
                  {!selectedProduct.inStock && (
                    <div className="text-center py-4">
                      <p className="text-red-600 font-semibold">Out of Stock</p>
                      <p className="text-sm text-gray-500">Get notified when back in stock</p>
                    </div>
                  )}
                </div>
                </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Checkout Drawer */}
      <Drawer open={isCheckoutDrawerOpen} onOpenChange={setIsCheckoutDrawerOpen}>
        <DrawerContent className="max-h-[90vh]">
          <DrawerHeader>
            <DrawerTitle>Checkout</DrawerTitle>
          </DrawerHeader>
          <div className="p-6 space-y-6 overflow-y-auto">
            {/* Cart Items */}
            <div className="space-y-4">
              <h3 className="font-medium">Your Items</h3>
              {cart.map((item) => (
                <div key={item.id} className="flex items-center gap-4 p-4 border rounded-md">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-16 h-16 object-cover rounded-md"
                  />
                  <div className="flex-1">
                    <h4 className="font-medium">{item.title}</h4>
                    <p className="text-sm text-gray-500">{item.artist}</p>
                    <p className="text-sm font-medium">${item.price.toFixed(2)} each</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => updateCartQuantity(item.id, item.cartQuantity - 1)}
                    >
                      -
                    </Button>
                    <span className="w-8 text-center">{item.cartQuantity}</span>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => updateCartQuantity(item.id, item.cartQuantity + 1)}
                    >
                      +
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      Remove
                    </Button>
          </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="border-t pt-4">
              <div className="flex justify-between items-center mb-4">
                <span className="text-lg font-medium">Total</span>
                <span className="text-lg font-bold">${cartTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* Checkout Form */}
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="first-name">First Name</Label>
                  <Input id="first-name" placeholder="Enter first name" />
                </div>
                <div>
                  <Label htmlFor="last-name">Last Name</Label>
                  <Input id="last-name" placeholder="Enter last name" />
                </div>
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="Enter email" />
              </div>
              <div>
                <Label htmlFor="address">Address</Label>
                <Textarea id="address" placeholder="Enter shipping address" />
              </div>
            </div>

            <Button
              className="w-full bg-orange-600 hover:bg-orange-700"
              onClick={handleCheckout}
              disabled={loading || cart.length === 0}
            >
              {loading ? "Processing..." : `Place Order - $${cartTotal.toFixed(2)}`}
            </Button>
          </div>
        </DrawerContent>
      </Drawer>

      {/* Customer Testimonials - Vetrina Style with Scroll Animation */}
      <section className="bg-gray-50 py-16">
        <div className="container max-w-7xl mx-auto px-4">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Real Stories From Happy Artists
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              See why our customers love shopping with us for their creative supplies.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                quote: "Exactly What My Studio Needed!",
                text: "I've been searching for the perfect art supplies to complete my studio setup, and I finally found them here. The quality is incredible, and the materials are so unique. I've already recommended this store to my artist friends!",
                author: "Samantha L.",
                location: "New York",
                date: "Nov 15, 2024"
              },
              {
                quote: "Affordable Quality That Looks Premium",
                text: "I couldn't believe how affordable these supplies are for how premium they look. They've transformed my workspace into a professional and inspiring space. Highly recommended!",
                author: "Emily R.",
                location: "Los Angeles", 
                date: "Nov 29, 2024"
              },
              {
                quote: "Perfect for Any Creative Project",
                text: "I bought supplies for my latest project, and I absolutely loved the quality! The materials are so versatile that there's something for every type of artist. I'll be coming back for more.",
                author: "Liam H.",
                location: "Austin",
                date: "Nov 25, 2024"
              }
            ].map((testimonial, index) => (
                <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-6 bg-white hover:shadow-lg transition-shadow">
                  <div className="mb-4">
                    <h3 className="font-semibold text-gray-900 mb-2">{testimonial.quote}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">"{testimonial.text}"</p>
                  </div>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div>
                      <div className="font-medium">{testimonial.author}</div>
                      <div>{testimonial.location}</div>
                    </div>
                    <div>{testimonial.date}</div>
                  </div>
                </Card>
                </motion.div>
              ))}
            </div>
        </div>
        </section>

      {/* Newsletter Signup - Vetrina Style with Scroll Animation */}
      <section className="bg-blue-600 py-16">
        <div className="container max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Subscribe to our newsletter and get 15% off your first purchase!
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Subscribe to receive all our updates and exclusive offers.
            </p>
          </motion.div>
          <motion.div 
            className="max-w-md mx-auto flex gap-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Input
              placeholder="Enter your email"
              className="flex-1 h-12 text-lg border-0 rounded-full"
            />
            <Button 
              className="bg-white text-blue-600 hover:bg-gray-100 px-8 rounded-full font-semibold"
              size="lg"
            >
              Subscribe
            </Button>
          </motion.div>
      </div>
      </section>
    </div>
  );
}