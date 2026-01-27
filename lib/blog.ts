export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  category: string;
  date: string;
  author: string;
  readTime: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "How to Keep Your Tiles Clean and Shiny Year-Round",
    excerpt: "Discover professional tips and techniques to maintain your ceramic, marble, and stone tiles in pristine condition.",
    content: "Regular maintenance is key to keeping your tiles looking beautiful and extending their lifespan. In this comprehensive guide, we share expert tips from professional cleaners on daily care routines, deep cleaning methods, and protective treatments that will keep your tiles sparkling all year. Learn about the best cleaning products for different tile types, how to remove stubborn stains, and preventative measures to avoid common tile damage.",
    image: "https://images.unsplash.com/photo-1578500494198-246f612d03b3?w=600&h=400&fit=crop",
    category: "Tile Care",
    date: "2024-01-15",
    author: "Tile Revive Team",
    readTime: "5 min read",
  },
  {
    id: "2",
    title: "Marble vs. Porcelain: Which Tile is Right for Your Home?",
    excerpt: "Compare the pros and cons of popular tile materials to find the perfect choice for your space.",
    content: "Choosing the right tile material is crucial for both aesthetics and functionality. Marble tiles offer timeless elegance and luxury but require more maintenance. Porcelain tiles are durable, water-resistant, and ideal for high-traffic areas. Stone tiles bring natural charm but need regular sealing. Learn about durability, cost, maintenance requirements, and design options for each material type. Our experts help you make an informed decision based on your lifestyle and design preferences.",
    image: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=600&h=400&fit=crop",
    category: "Tile Comparison",
    date: "2024-01-10",
    author: "Tile Revive Team",
    readTime: "7 min read",
  },
  {
    id: "3",
    title: "Before & After: Stunning Tile Restoration Projects",
    excerpt: "See how professional restoration can transform dull, stained tiles into stunning focal points.",
    content: "Our tile restoration service has helped hundreds of homeowners bring new life to their tired, stained tiles. From deep cleaning to grout restoration and protective sealing, discover the transformative power of professional tile care. This post showcases our most impressive before-and-after projects, including severely stained bathroom tiles, worn kitchen backsplashes, and outdoor patio tiles. Learn about the restoration techniques we used and how you can achieve similar results in your home.",
    image: "https://images.unsplash.com/photo-1615877547715-76d11b23aa8d?w=600&h=400&fit=crop",
    category: "Case Studies",
    date: "2024-01-05",
    author: "Tile Revive Team",
    readTime: "6 min read",
  },
  {
    id: "4",
    title: "The Ultimate Guide to Grout Cleaning and Restoration",
    excerpt: "Learn professional methods to clean, seal, and restore grout for a refreshed tile appearance.",
    content: "Grout is often overlooked but plays a crucial role in your tile's overall appearance. Dirty, discolored grout can make even beautiful tiles look dull and neglected. This guide covers everything you need to know about grout cleaning, including DIY methods for light staining and professional restoration options for severe damage. Discover why grout sealing is essential for long-term protection, how to prevent mold and mildew growth, and the latest grout color options to enhance your tile design.",
    image: "https://images.unsplash.com/photo-1557672172-298e090d0f80?w=600&h=400&fit=crop",
    category: "Tile Care",
    date: "2024-01-01",
    author: "Tile Revive Team",
    readTime: "8 min read",
  },
];

export interface MediaItem {
  id: string;
  title: string;
  image: string;
  category: "Before & After" | "Customer Review" | "Project" | "Inspiration";
  date: string;
}

export const mediaGallery: MediaItem[] = [
  {
    id: "m1",
    title: "Bathroom Tile Restoration - Complete Transformation",
    image: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=500&h=500&fit=crop",
    category: "Before & After",
    date: "2024-01-18",
  },
  {
    id: "m2",
    title: "Customer Review: Five-Star Tile Cleaning Service",
    image: "https://images.unsplash.com/photo-1615877547715-76d11b23aa8d?w=500&h=500&fit=crop",
    category: "Customer Review",
    date: "2024-01-16",
  },
  {
    id: "m3",
    title: "Kitchen Backsplash Tile Project",
    image: "https://images.unsplash.com/photo-1578500494198-246f612d03b3?w=500&h=500&fit=crop",
    category: "Project",
    date: "2024-01-14",
  },
  {
    id: "m4",
    title: "Marble Floor Restoration",
    image: "https://images.unsplash.com/photo-1557672172-298e090d0f80?w=500&h=500&fit=crop",
    category: "Before & After",
    date: "2024-01-12",
  },
  {
    id: "m5",
    title: "Modern Tile Design Inspiration",
    image: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=500&h=500&fit=crop",
    category: "Inspiration",
    date: "2024-01-10",
  },
  {
    id: "m6",
    title: "Happy Customer - Patio Tile Restoration",
    image: "https://images.unsplash.com/photo-1578500494198-246f612d03b3?w=500&h=500&fit=crop",
    category: "Customer Review",
    date: "2024-01-08",
  },
];
