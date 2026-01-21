export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  rating: number;
  inStock: boolean;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Premium Ceramic Tiles",
    description: "High-quality ceramic tiles perfect for kitchens and bathrooms",
    price: 2500,
    image: "https://images.unsplash.com/photo-1615877547715-76d11b23aa8d?w=400&h=400&fit=crop",
    category: "Ceramic",
    rating: 4.8,
    inStock: true,
  },
  {
    id: "2",
    name: "Marble Finish Tiles",
    description: "Elegant marble finish tiles for modern interiors",
    price: 4500,
    image: "https://images.unsplash.com/photo-1578500494198-246f612d03b3?w=400&h=400&fit=crop",
    category: "Marble",
    rating: 4.9,
    inStock: true,
  },
  {
    id: "3",
    name: "Drain Buster ",
    description: "Durable stone tiles with rustic appeal",
    price: 2200,
    image: "https://images.unsplash.com/photo-1557672172-298e090d0f80?w=400&h=400&fit=crop",
    category: "Stone",
    rating: 4.6,
    inStock: true,
  },
  {
    id: "4",
    name: "Porcelain Tiles",
    description: "Water-resistant porcelain tiles for outdoor use",
    price: 3800,
    image: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=400&h=400&fit=crop",
    category: "Porcelain",
    rating: 4.6,
    inStock: true,
  },
  {
    id: "5",
    name: "Glass Mosaic Tiles",
    description: "Colorful glass mosaic tiles for accent walls",
    price: 5200,
    image: "https://images.unsplash.com/photo-1584622181563-430f63602d4b?w=400&h=400&fit=crop",
    category: "Mosaic",
    rating: 4.9,
    inStock: true,
  },
  {
    id: "6",
    name: "Terrazzo Tiles",
    description: "Sustainable terrazzo tiles with modern design",
    price: 4000,
    image: "https://images.unsplash.com/photo-1578500494198-246f612d03b3?w=400&h=400&fit=crop",
    category: "Terrazzo",
    rating: 4.8,
    inStock: true,
  },
];
