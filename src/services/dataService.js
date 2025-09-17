// Mock data service to replace Base44 API
// This provides sample data for the marketplace

export const mockProducts = [
  {
    id: "1",
    title: "Ultramarine Blue Pigment",
    artist: "Sarah Chen",
    vendor: "Chen Pigments Co.",
    price: 45.00,
    originalPrice: 60.00,
    category: "pigments",
    tags: ["pure", "historical", "lightfast"],
    image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=300&fit=crop",
    description: "Premium ultramarine blue pigment made from traditional methods. Perfect for oil and acrylic painting with excellent lightfastness.",
    materials: "Lapis lazuli, traditional binding agents",
    shipping: "Ships within 2-3 business days",
    sustainability: "eco-friendly",
    vendorType: "independent",
    reviews: [
      { id: "r1", user: "Artist123", rating: 5, comment: "Exceptional quality!", date: "2024-01-15" }
    ],
    inStock: true,
    quantity: 12
  },
  {
    id: "2",
    title: "Vintage Canvas Roll",
    artist: "Marcus Webb",
    vendor: "Heritage Materials",
    price: 120.00,
    category: "textiles",
    tags: ["vintage", "primed", "cotton"],
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop",
    description: "Authentic vintage canvas roll, pre-primed and ready for painting. Excellent texture and tooth.",
    materials: "100% cotton canvas, traditional primer",
    shipping: "Free shipping on orders over $100",
    sustainability: "traditional",
    vendorType: "established",
    reviews: [],
    inStock: true
  },
  {
    id: "3",
    title: "Handmade Paper Set",
    artist: "Elena Rodriguez",
    vendor: "Artisan Papers",
    price: 35.00,
    category: "paper",
    tags: ["handmade", "texture", "watercolor"],
    image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=300&fit=crop",
    description: "Beautiful handmade watercolor paper with unique texture. Perfect for botanical illustrations.",
    materials: "Cotton fiber, natural sizing",
    shipping: "Ships within 1-2 business days",
    sustainability: "eco-friendly",
    vendorType: "independent",
    reviews: [
      { id: "r2", user: "WatercolorPro", rating: 4, comment: "Great texture for botanical work", date: "2024-01-10" }
    ],
    inStock: true,
    quantity: 8
  },
  {
    id: "4",
    title: "Professional Brush Set",
    artist: "David Kim",
    vendor: "Artisan Tools",
    price: 85.00,
    category: "tools",
    tags: ["professional", "synthetic", "versatile"],
    image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=300&fit=crop",
    description: "High-quality synthetic brush set perfect for acrylic and watercolor painting.",
    materials: "Synthetic bristles, wooden handles",
    shipping: "Ships within 1-2 business days",
    sustainability: "eco-friendly",
    vendorType: "established",
    reviews: [
      { id: "r3", user: "PainterPro", rating: 5, comment: "Excellent brushes, great value!", date: "2024-01-12" }
    ],
    inStock: true,
    quantity: 15
  },
  {
    id: "5",
    title: "Acrylic Paint Set",
    artist: "Maria Santos",
    vendor: "Color Studio",
    price: 65.00,
    originalPrice: 80.00,
    category: "paint",
    tags: ["acrylic", "professional", "vibrant"],
    image: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=400&h=300&fit=crop",
    description: "Professional-grade acrylic paint set with vibrant colors and excellent coverage.",
    materials: "Acrylic polymer, high-quality pigments",
    shipping: "Free shipping on orders over $50",
    sustainability: "traditional",
    vendorType: "established",
    reviews: [
      { id: "r4", user: "ColorLover", rating: 4, comment: "Great colors, smooth application", date: "2024-01-08" }
    ],
    inStock: true,
    quantity: 20
  }
];

export const mockPosts = [
  {
    id: "1",
    title: "Abstract Watercolor Techniques",
    description: "Exploring new ways to create abstract art with watercolors",
    artist_name: "Sarah Chen",
    image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=600&fit=crop",
    tags: ["watercolor", "abstract", "techniques"],
    created_date: "2024-01-15"
  },
  {
    id: "2", 
    title: "Digital Art Process",
    description: "My workflow for creating digital illustrations",
    artist_name: "Marcus Webb",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=500&fit=crop",
    tags: ["digital", "illustration", "process"],
    created_date: "2024-01-14"
  },
  {
    id: "3",
    title: "Mixed Media Experiment",
    description: "Combining traditional and digital techniques",
    artist_name: "Elena Rodriguez", 
    image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=700&fit=crop",
    tags: ["mixed-media", "experimental", "traditional"],
    created_date: "2024-01-13"
  },
  {
    id: "4",
    title: "Portrait Painting Tips",
    description: "Techniques for capturing realistic portraits",
    artist_name: "David Kim",
    image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=550&fit=crop",
    tags: ["portrait", "realistic", "techniques"],
    created_date: "2024-01-12"
  }
];

// Mock API functions
export const ProductService = {
  list: async (sortBy = "-created_date", limit = 50) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    return mockProducts.slice(0, limit);
  },
  
  getById: async (id) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockProducts.find(product => product.id === id);
  }
};

export const PostService = {
  list: async (sortBy = "-created_date", limit = 50) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return mockPosts.slice(0, limit);
  },
  
  getById: async (id) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockPosts.find(post => post.id === id);
  }
};

export const UserService = {
  me: async () => {
    await new Promise(resolve => setTimeout(resolve, 200));
    return {
      id: "user-1",
      full_name: "Demo User",
      email: "demo@studio3.com",
      avatar_url: "https://ui-avatars.com/api/?name=Demo+User&background=ea580c&color=fff"
    };
  }
};

export const FileService = {
  upload: async (file) => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return {
      file_url: URL.createObjectURL(file),
      file_id: `file-${Date.now()}`
    };
  }
};
