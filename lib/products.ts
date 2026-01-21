export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  discountPercentage?: number;
  image: string;
  category: string;
  rating: number;
  reviews: Review[];
  inStock: boolean;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Tile Revive Lavenda – Professional Tile Cleaning & Restoration Services(5L)",
    description: "Tile Revive Lavenda delivers professional tile cleaning, polishing, and stain removal services for kitchens, bathrooms, and commercial spaces. Our expert technicians restore ceramic, marble, porcelain, and stone tiles to pristine condition using advanced cleaning technology and eco-friendly solutions. Transform dull, stained tiles into sparkling surfaces with our comprehensive restoration services. We specialize in deep cleaning, grout restoration, sealing, and protective treatments that extend tile lifespan. Serving residential and commercial clients with guaranteed satisfaction. Get professional tile cleaning today for beautiful, hygienic surfaces.",
    price: 2250,
    originalPrice: 2500,
    discountPercentage: 10,
    image: "https://images.unsplash.com/photo-1615877547715-76d11b23aa8d?w=400&h=400&fit=crop",
    category: "Ceramic",
    rating: 4.8,
    reviews: [
      { id: "1", author: "John Doe", rating: 5, comment: "Excellent product!", date: "2026-01-15" },
      { id: "2", author: "Jane Smith", rating: 4, comment: "Very good, but a bit pricey.", date: "2026-01-10" },
    ],
    inStock: true,
  },
  {
    id: "2",
    name: "Marble Finish Tiles",
    description: "Elevate your home design with elegant marble finish tiles that bring luxury and sophistication to any interior space. These premium marble tiles feature natural veining patterns, perfect for modern kitchens, bathrooms, living rooms, and entryways. Polished marble surface provides a stunning aesthetic while maintaining durability and longevity.",
    price: 4500,
    image: "https://images.unsplash.com/photo-1578500494198-246f612d03b3?w=400&h=400&fit=crop",
    category: "Marble",
    rating: 4.9,
    reviews: [],
    inStock: true,
  },
  {
    id: "3",
    name: "Rustic Stone Tiles",
    description: "Add natural charm to your home with our durable rustic stone tiles. These authentic stone tiles feature earthy tones and textured surfaces, perfect for creating a warm, inviting atmosphere. Ideal for outdoor patios, indoor feature walls, and flooring projects. Weather-resistant and long-lasting, these natural stone tiles enhance any architectural style.",
    price: 1980,
    originalPrice: 2200,
    discountPercentage: 10,
    image: "https://images.unsplash.com/photo-1557672172-298e090d0f80?w=400&h=400&fit=crop",
    category: "Stone",
    rating: 4.6,
    reviews: [],
    inStock: true,
  },
  {
    id: "4",
    name: "Porcelain Tiles",
    description: "Discover premium water-resistant porcelain tiles designed for both indoor and outdoor use. These high-quality porcelain floor tiles are slip-resistant, durable, and perfect for decking, patios, and walkways. UV-resistant surface prevents fading and discoloration. Ideal for tropical climates and high-traffic areas. Versatile design complements any home aesthetic.",
    price: 3800,
    image: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=400&h=400&fit=crop",
    category: "Porcelain",
    rating: 4.6,
    reviews: [],
    inStock: true,
  },
  {
    id: "5",
    name: "Glass Mosaic Tiles",
    description: "Create stunning accent walls with our colorful glass mosaic tiles. These vibrant decorative tiles are perfect for kitchen backsplashes, bathroom walls, and artistic feature walls. Each glass tile piece catches light beautifully, adding depth and dimension to your interior design. Easy to install and maintain, making room renovation projects simple and enjoyable.",
    price: 5200,
    image: "https://images.unsplash.com/photo-1584622181563-430f63602d4b?w=400&h=400&fit=crop",
    category: "Mosaic",
    rating: 4.9,
    reviews: [],
    inStock: true,
  },
  {
    id: "6",
    name: "Terrazzo Tiles",
    description: "Experience modern elegance with our sustainable terrazzo tiles, made from recycled materials for eco-conscious home builders. These contemporary floor tiles feature distinctive aggregate patterns and polished finishes. Perfect for both residential and commercial applications, terrazzo provides superior durability while maintaining environmental responsibility and aesthetic appeal.",
    price: 3600,
    originalPrice: 4000,
    discountPercentage: 10,
    image: "https://images.unsplash.com/photo-1578500494198-246f612d03b3?w=400&h=400&fit=crop",
    category: "Terrazzo",
    rating: 4.8,
    reviews: [],
    inStock: true,
  },
];
