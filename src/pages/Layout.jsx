

import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Palette } from "lucide-react";
import ModernHeader from "@/components/ModernHeader";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import PropTypes from "prop-types";

export default function Layout({ children, currentPageName }) {
  const navigate = useNavigate();
  const [hoveredCategory, setHoveredCategory] = React.useState(null);

  // Refs for managing header height and dropdown hover timeout
  const headerRef = React.useRef(null);
  const [headerHeight, setHeaderHeight] = React.useState(0);
  const dropdownHideTimeoutRef = React.useRef(null); // Ref for timeout ID
  const recentlyClicked = React.useRef(false); // Ref to prevent re-hover after click

  // Effect to measure header height after render
  React.useEffect(() => {
    if (headerRef.current) {
      // Set header height to position the fixed dropdown correctly
      setHeaderHeight(headerRef.current.offsetHeight);
    }
  }, []); // Run once on mount

  // Event handlers for managing dropdown visibility
  const handleCategoryMouseEnter = (categoryName) => {
    if (recentlyClicked.current) { // Do not show dropdown if a link was just clicked
      return;
    }
    clearTimeout(dropdownHideTimeoutRef.current); // Clear any pending hide
    setHoveredCategory(categoryName);
  };

  const handleCategoryMouseLeave = () => {
    // Start a timeout to hide the dropdown, allowing time for the mouse to enter the dropdown itself
    dropdownHideTimeoutRef.current = setTimeout(() => {
      setHoveredCategory(null);
    }, 100); // 100ms delay
  };

  const handleDropdownMouseEnter = () => {
    clearTimeout(dropdownHideTimeoutRef.current); // If mouse enters dropdown, clear pending hide
  };

  const handleDropdownMouseLeave = () => {
    setHoveredCategory(null); // Hide immediately when leaving the dropdown itself
  };

  const handleCategoryClick = () => {
    clearTimeout(dropdownHideTimeoutRef.current);
    setHoveredCategory(null);
    recentlyClicked.current = true; // Set flag on click
    setTimeout(() => {
      recentlyClicked.current = false; // Reset the flag after a short delay
    }, 200); // 200ms delay
  };


  const categoriesWithSubs = [
    {
      name: "Art & Drawing",
      path: "#",
      subcategories: [
        { name: "Paints", items: ["Watercolor", "Acrylic", "Oil Paint", "Gouache"] },
        { name: "Drawing Tools", items: ["Pencils", "Charcoal", "Pastels", "Markers"] },
        { name: "Surfaces", items: ["Canvas", "Paper", "Drawing Boards", "Sketchbooks"] }
      ]
    },
    {
      name: "Craft Supplies",
      path: "#",
      subcategories: [
        { name: "Adhesives", items: ["Glue", "Tape", "Epoxy", "Hot Glue"] },
        { name: "Cutting Tools", items: ["Scissors", "Craft Knives", "Rotary Cutters", "Punches"] },
        { name: "Materials", items: ["Foam", "Felt", "Cardstock", "Wire"] }
      ]
    },
    {
      name: "Jewelry Making",
      path: "#",
      subcategories: [
        { name: "Beads", items: ["Glass Beads", "Metal Beads", "Wood Beads", "Stone Beads"] },
        { name: "Findings", items: ["Jump Rings", "Clasps", "Earring Hooks", "Chain"] },
        { name: "Tools", items: ["Pliers", "Wire Cutters", "Crimping Tools", "Mandrels"] }
      ]
    },
    {
      name: "Fabric & Textiles",
      path: "#",
      subcategories: [
        { name: "Yarn & Thread", items: ["Cotton Yarn", "Wool Yarn", "Embroidery Thread", "Sewing Thread"] },
        { name: "Sewing Notions", items: ["Buttons", "Zippers", "Pins", "Needles"] },
        { name: "Fabrics", items: ["Cotton", "Silk", "Linen", "Fleece"] }
      ]
    },
    {
      name: "Digital Design",
      path: "#",
      subcategories: [
        { name: "Hardware", items: ["Drawing Tablets", "Stylus", "Monitors", "Graphics Cards"] },
        { name: "Software", items: ["Adobe Creative", "Procreate", "Figma", "Sketch"] },
        { name: "Assets", items: ["Stock Photos", "Fonts", "Templates", "Icons"] }
      ]
    },
    {
      name: "Photography",
      path: "#",
      subcategories: [
        { name: "Camera Gear", items: ["DSLR Cameras", "Mirrorless", "Lenses", "Tripods"] },
        { name: "Lighting", items: ["Studio Lights", "Flash", "Reflectors", "Softboxes"] },
        { name: "Accessories", items: ["Memory Cards", "Batteries", "Camera Bags", "Filters"] }
      ]
    },
    {
      name: "Writing",
      path: "#",
      subcategories: [
        { name: "Journals & Notebooks", items: ["Lined Journals", "Blank Sketchbooks", "Planners", "Notebooks"] },
        { name: "Writing Tools", items: ["Fountain Pens", "Ballpoint Pens", "Mechanical Pencils", "Markers"] },
        { name: "Digital Assets", items: ["Writing Software", "Templates", "Fonts", "Stock Images"] }
      ]
    }
  ];

  const hideCategoryNav = ['Category', 'Product'].includes(currentPageName);

  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans relative">
      {/* Animated Background */}
      <AnimatedBackground />

      {/* Modern Header */}
      <ModernHeader 
        activeTab={currentPageName?.toLowerCase()}
        onTabChange={(tab) => {
          // Navigate to the selected tab
          if (tab === 'marketplace') {
            navigate('/');
          } else {
            // Convert to proper case for routing
            const routeMap = {
              'discover': '/Discover',
              'studio': '/Studio',
              'cart': '/Cart',
              'vendors': '/Vendors'
            };
            const route = routeMap[tab] || `/${tab.charAt(0).toUpperCase() + tab.slice(1)}`;
            navigate(route);
          }
        }}
        onSearch={(query) => {
          // Handle search functionality
          console.log('Search query:', query);
        }}
        isAuthenticated={false}
      />

      {/* Blur Overlay */}
      {hoveredCategory && (
        <div className="fixed inset-0 bg-black/5 backdrop-blur-sm z-40"></div>
      )}

      {/* Legacy Header - keeping for category navigation */}
      <header 
        ref={headerRef} 
        className="sticky top-16 z-40 bg-white/80 backdrop-blur-md border-b border-gray-200"
        onMouseLeave={() => { recentlyClicked.current = false; }} // Reset flag when mouse leaves header
      >
        <div className="max-w-7xl mx-auto">

          {/* Bottom Row - Categories */}
          {/* This div is now the positioning context for the dropdown as per outline */}
          {!hideCategoryNav && (
            <div className="relative px-4 sm:px-6 lg:px-8 pb-2"> 
              <nav className="flex items-center justify-center space-x-6">
                {categoriesWithSubs.map((category) => (
                  <div
                    key={category.name}
                    className="relative"
                    onMouseEnter={() => handleCategoryMouseEnter(category.name)}
                    onMouseLeave={handleCategoryMouseLeave}
                  >
                    <Link
                      to={createPageUrl(`Category?category=${category.name.toLowerCase().replace(/ & /g, '_').replace(/ /g, '_')}`)}
                      className="text-xs text-gray-600 hover:text-gray-900 transition-colors duration-200 whitespace-nowrap py-1"
                      onClick={handleCategoryClick}
                    >
                      {category.name}
                    </Link>
                  </div>
                ))}
              </nav>

              {/* Full Width Dropdown - Fixed Position */}
              {hoveredCategory && (
                <div 
                  className="fixed left-0 right-0 bg-white shadow-xl border-t border-gray-200 z-50" 
                  style={{ top: `${headerHeight}px` }} // Use dynamic header height for correct positioning
                  onMouseEnter={handleDropdownMouseEnter} // Keep dropdown visible when mouse enters it
                  onMouseLeave={handleDropdownMouseLeave} // Hide when mouse leaves the dropdown
                >
                  <div className="max-w-6xl mx-auto p-8">
                    <div className="grid grid-cols-3 gap-8">
                      {categoriesWithSubs
                        .find(cat => cat.name === hoveredCategory)
                        ?.subcategories.map((subcategory) => (
                          <div key={subcategory.name}>
                            <h3 className="font-semibold text-gray-900 mb-4 text-base">
                              {subcategory.name}
                            </h3>
                            <div className="space-y-2">
                              {subcategory.items.map((item) => (
                                <Link
                                  key={item}
                                  to={createPageUrl(`Category?category=${hoveredCategory.toLowerCase().replace(/ & /g, '_').replace(/ /g, '_')}&subcategory=${encodeURIComponent(item.toLowerCase().replace(/ /g, '_'))}`)}
                                  className="block text-sm text-gray-600 hover:text-gray-900 transition-colors duration-200"
                                  onClick={handleCategoryClick}
                                >
                                  {item}
                                </Link>
                              ))}
                            </div>
                          </div>
                        ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 pt-4">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-gray-50/80 text-gray-500 py-12 mt-20">
        <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
            <div className="col-span-2 md:col-span-1">
               <div className="flex items-center space-x-2.5 mb-4">
                  <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
                    <Palette className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 tracking-tighter">Studio 3</h3>
                </div>
              <p className="text-sm">
                The best creative tools, from the best vendors.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold text-gray-900 mb-4 text-sm">Shop</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="#" className="hover:text-gray-900 transition-colors">Painting</Link></li>
                <li><Link to="#" className="hover:text-gray-900 transition-colors">Crafts</Link></li>
                <li><Link to="#" className="hover:text-gray-900 transition-colors">Digital</Link></li>
                <li><Link to="#" className="hover:text-gray-900 transition-colors">Photography</Link></li>
              </ul>
            </div>
            
             <div>
              <h4 className="font-semibold text-gray-900 mb-4 text-sm">Create</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to={createPageUrl("Discover")} className="hover:text-gray-900 transition-colors">Discover</Link></li>
                <li><Link to={createPageUrl("Studio")} className="hover:text-gray-900 transition-colors">Studio 3</Link></li>
                <li><Link to="#" className="hover:text-gray-900 transition-colors">Community</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-gray-900 mb-4 text-sm">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="#" className="hover:text-gray-900 transition-colors">About</Link></li>
                <li><Link to={createPageUrl("Vendors")} className="hover:text-gray-900 transition-colors">Vendors</Link></li>
                <li><Link to="#" className="hover:text-gray-900 transition-colors">Support</Link></li>
                 <li><Link to="#" className="hover:text-gray-900 transition-colors">Contact</Link></li>
              </ul>
            </div>
             <div>
              <h4 className="font-semibold text-gray-900 mb-4 text-sm">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="#" className="hover:text-gray-900 transition-colors">Privacy Policy</Link></li>
                <li><Link to="#" className="hover:text-gray-900 transition-colors">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-200 pt-8 mt-8 text-center text-sm">
            <p>&copy; 2024 Studio 3 Inc. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

Layout.propTypes = {
  children: PropTypes.node.isRequired,
  currentPageName: PropTypes.string
};

