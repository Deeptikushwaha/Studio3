import React, { useState, useEffect } from 'react';
import { Search, User, Plus, Menu, X, ShoppingCart, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';

export default function ModernHeader({ 
  activeTab = "marketplace", 
  onTabChange, 
  onSearch, 
  isAuthenticated = false,
  userAvatar,
  userName,
  className = "" 
}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [searchSuggestions, setSearchSuggestions] = useState([]);
  const [isSearchLoading, setIsSearchLoading] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState("signin");
  const [showListModal, setShowListModal] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [authForm, setAuthForm] = useState({ email: "", password: "" });
  const [authLoading, setAuthLoading] = useState(false);
  const [listForm, setListForm] = useState({ title: "", description: "" });
  const [cartCount, setCartCount] = useState(0);

  // Handle scroll for sticky header
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Debounced search
  const debouncedSearch = React.useCallback(
    debounce((query) => {
      if (query.trim() && onSearch) {
        setIsSearchLoading(true);
        onSearch(query);
        // Mock search suggestions
        setTimeout(() => {
          setSearchSuggestions([
            { id: "1", title: "Acrylic Paint Set", type: "product" },
            { id: "2", title: "Canvas Boards", type: "product" },
            { id: "3", title: "Abstract Art", type: "category" }
          ]);
          setIsSearchLoading(false);
        }, 500);
      } else {
        setSearchSuggestions([]);
        setIsSearchLoading(false);
      }
    }, 300),
    [onSearch]
  );

  useEffect(() => {
    debouncedSearch(searchQuery);
  }, [searchQuery, debouncedSearch]);

  const handleTabClick = (tab) => {
    if (onTabChange) {
      onTabChange(tab);
    }
  };

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    if (!authForm.email || !authForm.password) {
      toast.error("Please fill in all fields");
      return;
    }

    setAuthLoading(true);
    try {
      // Mock auth call
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success(authMode === "signin" ? "Welcome back!" : "Account created successfully!");
      setShowAuthModal(false);
      setAuthForm({ email: "", password: "" });
    } catch (error) {
      toast.error("Authentication failed. Please try again.");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleContinueAsGuest = () => {
    toast.success("Continuing as guest");
    setShowAuthModal(false);
  };

  const handleListItem = () => {
    if (!isAuthenticated) {
      setShowAuthModal(true);
      return;
    }
    setShowListModal(true);
  };

  const handleListSubmit = async (e) => {
    e.preventDefault();
    if (!listForm.title.trim()) {
      toast.error("Please enter a title");
      return;
    }

    try {
      // Mock list item call
      await new Promise(resolve => setTimeout(resolve, 500));
      toast.success("Item listed successfully!");
      setShowListModal(false);
      setListForm({ title: "", description: "" });
    } catch (error) {
      toast.error("Failed to list item. Please try again.");
    }
  };
 
  return (
    <header className={`sticky top-0 z-50 bg-white border-b border-gray-100 transition-all duration-200 ${isScrolled ? "py-3" : "py-6"} ${className}`}>
      <div className="container max-w-7xl mx-auto flex items-center justify-between px-4">
        {/* Logo - Vetrina Style */}
        <div className="flex items-center">
          <h1 className="text-2xl font-bold text-gray-900">Studio 3</h1>
        </div>

        {/* Desktop Navigation - Apple Style with Hover Animations */}
        <nav className="hidden md:flex items-center space-x-8">
          {(["marketplace", "discover", "studio"]).map((tab) => (
            <div key={tab} className="relative group">
              <button
                onClick={() => handleTabClick(tab)}
                className={`capitalize font-medium transition-all duration-300 ease-out apple-hover ${
                  activeTab === tab 
                    ? "text-gray-900" 
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                {tab}
              </button>
              
              {/* Hover indicator - Apple style */}
              <div className={`absolute bottom-0 left-0 h-0.5 bg-blue-500 transition-all duration-300 ease-out ${
                activeTab === tab 
                  ? "w-full opacity-100" 
                  : "w-0 opacity-0 group-hover:w-full group-hover:opacity-100"
              }`} />
              
              {/* Dropdown content for each tab */}
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 ease-out translate-y-2 group-hover:translate-y-0 dropdown-menu">
                <div className="bg-white rounded-xl shadow-2xl border border-gray-100 py-4 min-w-48 hover-lift">
                  {tab === "marketplace" && (
                    <div className="px-4 space-y-2">
                      <a href="#" className="block px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
                        All Materials
                      </a>
                      <a href="#" className="block px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
                        Paints & Brushes
                      </a>
                      <a href="#" className="block px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
                        Canvas & Paper
                      </a>
                      <a href="#" className="block px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
                        Digital Tools
                      </a>
                    </div>
                  )}
                  
                  {tab === "discover" && (
                    <div className="px-4 space-y-2">
                      <a href="#" className="block px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
                        Featured Artists
                      </a>
                      <a href="#" className="block px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
                        Trending Art
                      </a>
                      <a href="#" className="block px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
                        Community Posts
                      </a>
                      <a href="#" className="block px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
                        Art Challenges
                      </a>
                    </div>
                  )}
                  
                  {tab === "studio" && (
                    <div className="px-4 space-y-2">
                      <a href="#" className="block px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
                        My Studio
                      </a>
                      <a href="#" className="block px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
                        Create Post
                      </a>
                      <a href="#" className="block px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
                        List Item
                      </a>
                      <a href="#" className="block px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
                        Analytics
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </nav>

        {/* Right side actions - Vetrina Style */}
        <div className="flex items-center space-x-6">
          {/* Search - Apple Style with Hover Animation */}
          <div className="relative group">
            <button
              onClick={() => setShowSearch(!showSearch)}
              className="text-gray-600 hover:text-gray-900 transition-all duration-300 ease-out p-2 rounded-lg hover:bg-gray-100 apple-hover"
            >
              <Search className="h-5 w-5" />
            </button>
            
            {/* Search tooltip - Apple style */}
            <div className="absolute top-full right-0 mt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 ease-out translate-y-2 group-hover:translate-y-0 dropdown-menu">
              <div className="bg-white rounded-xl shadow-2xl border border-gray-100 py-3 px-4 min-w-48 hover-lift">
                <div className="text-sm font-medium text-gray-900 mb-1">Search</div>
                <div className="text-xs text-gray-500">Find materials, artists, and more</div>
              </div>
            </div>
          </div>

          {/* Cart - Apple Style with Hover Animation */}
          <div className="relative group">
            <button className="text-gray-600 hover:text-gray-900 transition-all duration-300 ease-out p-2 rounded-lg hover:bg-gray-100 relative apple-hover">
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>
            
            {/* Cart preview dropdown - Apple style */}
            {cartCount > 0 && (
              <div className="absolute top-full right-0 mt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 ease-out translate-y-2 group-hover:translate-y-0 dropdown-menu">
                <div className="bg-white rounded-xl shadow-2xl border border-gray-100 py-4 min-w-80 hover-lift">
                  <div className="px-4 pb-3 border-b border-gray-100">
                    <div className="text-sm font-medium text-gray-900">Shopping Cart</div>
                    <div className="text-xs text-gray-500">{cartCount} item{cartCount > 1 ? 's' : ''} in cart</div>
                  </div>
                  
                  <div className="px-4 py-3">
                    <div className="text-center text-sm text-gray-500">
                      View your cart to see items
                    </div>
                    <button className="w-full mt-3 bg-blue-600 hover:bg-blue-700 text-white text-sm py-2 px-4 rounded-lg transition-colors">
                      View Cart
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Account - Apple Style with Hover Animation */}
          {isAuthenticated ? (
            <div className="relative group">
              <button className="text-gray-600 hover:text-gray-900 transition-all duration-300 ease-out p-2 rounded-lg hover:bg-gray-100 apple-hover">
                <User className="h-5 w-5" />
              </button>
              
              {/* Account dropdown - Apple style */}
              <div className="absolute top-full right-0 mt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 ease-out translate-y-2 group-hover:translate-y-0 dropdown-menu">
                <div className="bg-white rounded-xl shadow-2xl border border-gray-100 py-2 min-w-56 hover-lift">
                  <div className="px-4 py-2 border-b border-gray-100">
                    <div className="text-sm font-medium text-gray-900">Welcome back!</div>
                    <div className="text-xs text-gray-500">Manage your account</div>
                  </div>
                  
                  <div className="py-2">
                    <a href="#" className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                      <User className="mr-3 h-4 w-4" />
                      Profile
                    </a>
                    <a href="#" className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                      <Plus className="mr-3 h-4 w-4" />
                      List an item
                    </a>
                    <a href="#" className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                      <Eye className="mr-3 h-4 w-4" />
                      My Orders
                    </a>
                    <a href="#" className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                      <HelpCircle className="mr-3 h-4 w-4" />
                      Help & Support
                    </a>
                  </div>
                  
                  <div className="border-t border-gray-100 py-2">
                    <a href="#" className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                      Settings
                    </a>
                    <a href="#" className="flex items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors">
                      Sign out
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="hidden sm:flex items-center space-x-4">
              <button 
                onClick={() => setShowAuthModal(true)}
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                Log in
              </button>
              <button
                onClick={() => {
                  setAuthMode("signup");
                  setShowAuthModal(true);
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors"
              >
                Get started
              </button>
            </div>
          )}

          {/* Search Overlay - Vetrina Style */}
          {showSearch && (
            <div className="fixed inset-0 bg-black/50 z-50 flex items-start justify-center pt-20">
              <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl mx-4">
                <div className="p-6">
                  <div className="relative mb-4">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <Input
                      placeholder="Search for art materials, supplies, tools..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-12 pr-4 py-4 text-lg border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-0"
                      autoFocus
                    />
                    <button
                      onClick={() => setShowSearch(false)}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      ✕
                    </button>
                  </div>
                  
                  {isSearchLoading && (
                    <div className="space-y-3">
                      {[...Array(3)].map((_, i) => (
                        <div key={i} className="h-12 bg-gray-100 animate-pulse rounded-lg" />
                      ))}
                    </div>
                  )}
                  
                  {searchSuggestions.length > 0 && !isSearchLoading && (
                    <div className="space-y-2">
                      {searchSuggestions.map((suggestion) => (
                        <button
                          key={suggestion.id}
                          className="w-full text-left p-3 hover:bg-gray-50 rounded-lg transition-colors"
                          onClick={() => {
                            setSearchQuery(suggestion.title);
                            setShowSearch(false);
                          }}
                        >
                          <div className="font-medium">{suggestion.title}</div>
                          <div className="text-sm text-gray-500 capitalize">({suggestion.type})</div>
                        </button>
                      ))}
                    </div>
                  )}
                  
                  {searchQuery && !isSearchLoading && searchSuggestions.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      No results found for "{searchQuery}"
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Mobile menu */}
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-4 w-4" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80">
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              
              <div className="mt-6 space-y-6">
                {/* Navigation */}
                <nav className="space-y-2">
                  {(["marketplace", "discover", "studio"]).map((tab) => (
                    <Button
                      key={tab}
                      variant={activeTab === tab ? "secondary" : "ghost"}
                      onClick={() => {
                        handleTabClick(tab);
                        setMobileMenuOpen(false);
                      }}
                      className="w-full justify-start capitalize"
                    >
                      {tab}
                    </Button>
                  ))}
                </nav>

                {/* Auth buttons */}
                {!isAuthenticated && (
                  <div className="space-y-2 pt-4 border-t border-gray-200">
                    <Button
                      variant="ghost"
                      className="w-full"
                      onClick={() => {
                        setShowAuthModal(true);
                        setMobileMenuOpen(false);
                      }}
                    >
                      Log in
                    </Button>
                    <Button
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                      onClick={() => {
                        setAuthMode("signup");
                        setShowAuthModal(true);
                        setMobileMenuOpen(false);
                      }}
                    >
                      Get started
                    </Button>
                  </div>
                )}

                {/* List item CTA */}
                <Button
                  onClick={() => {
                    handleListItem();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full bg-orange-600 hover:bg-orange-700 text-white"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  List an item
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* Auth Modal */}
      <Dialog open={showAuthModal} onOpenChange={setShowAuthModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>
              {authMode === "signin" ? "Sign in to Studio 3" : "Join Studio 3"}
            </DialogTitle>
          </DialogHeader>
          
          <form onSubmit={handleAuthSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={authForm.email}
                onChange={(e) => setAuthForm(prev => ({ ...prev, email: e.target.value }))}
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={authForm.password}
                onChange={(e) => setAuthForm(prev => ({ ...prev, password: e.target.value }))}
                required
              />
            </div>
            
            <div className="space-y-2">
              <Button
                type="submit"
                className="w-full bg-orange-600 hover:bg-orange-700 text-white"
                disabled={authLoading}
              >
                {authLoading ? "Loading..." : (authMode === "signin" ? "Sign in" : "Create account")}
              </Button>
              
              <Button
                type="button"
                variant="ghost"
                className="w-full"
                onClick={handleContinueAsGuest}
              >
                Continue as guest
              </Button>
            </div>
            
            <div className="text-center">
              <Button
                type="button"
                variant="link"
                onClick={() => setAuthMode(authMode === "signin" ? "signup" : "signin")}
                className="text-sm"
              >
                {authMode === "signin" 
                  ? "Need an account? Sign up" 
                  : "Already have an account? Sign in"
                }
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* List Item Modal */}
      <Dialog open={showListModal} onOpenChange={setShowListModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>List a new item</DialogTitle>
          </DialogHeader>
          
          <form onSubmit={handleListSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="item-title">Title</Label>
              <Input
                id="item-title"
                placeholder="What are you listing?"
                value={listForm.title}
                onChange={(e) => setListForm(prev => ({ ...prev, title: e.target.value }))}
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="item-description">Description (optional)</Label>
              <Textarea
                id="item-description"
                placeholder="Tell us more about your item..."
                rows={3}
                value={listForm.description}
                onChange={(e) => setListForm(prev => ({ ...prev, description: e.target.value }))}
              />
            </div>
            
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <Plus className="h-8 w-8 mx-auto text-gray-400 mb-2" />
              <p className="text-sm text-gray-500">Upload photos</p>
              <p className="text-xs text-gray-400">Click to add images</p>
            </div>
            
            <div className="flex space-x-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowListModal(false)}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
              >
                Create listing
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </header>
  );
}

function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}
