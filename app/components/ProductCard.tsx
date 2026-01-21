'use client';

import { motion } from 'framer-motion';
import { ShoppingCart, Star, Eye } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/lib/products';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const renderStars = () => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Star
          key={i}
          size={16}
          className={i <= product.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
        />
      );
    }
    return stars;
  };

  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow flex flex-col h-full"
    >
      {/* Image Container - Clickable */}
      <Link href={`/products/${product.id}`}>
        <div className="relative h-48 bg-gray-200 overflow-hidden cursor-pointer group">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
          />
          {product.inStock && (
            <div className="absolute top-3 right-3 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
              In Stock
            </div>
          )}
          {product.discountPercentage && (
            <div className="absolute top-3 left-3 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
              -{product.discountPercentage}%
            </div>
          )}
          
          {/* View Details Overlay */}
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 flex items-center justify-center transition-all duration-300">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileHover={{ opacity: 1, scale: 1 }}
              className="opacity-0 group-hover:opacity-100"
            >
              <div className="bg-white text-gray-900 px-4 py-2 rounded-lg font-semibold flex items-center gap-2 text-sm">
                <Eye size={16} />
                View Details
              </div>
            </motion.div>
          </div>
        </div>
      </Link>

      {/* Content */}
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">
          {product.name}
        </h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2 flex-grow">
          {product.description}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-4">
          <div className="flex">{renderStars()}</div>
          <span className="text-xs text-gray-500">({product.reviews.length} reviews)</span>
        </div>

        {/* Price */}
        <div className="mb-4">
          {product.originalPrice ? (
            <div className="flex items-center gap-2">
              <p className="text-2xl font-bold text-blue-600">KES {product.price}</p>
              <p className="text-lg text-gray-500 line-through">
                KES {product.originalPrice}
              </p>
            </div>
          ) : (
            <p className="text-2xl font-bold text-blue-600">KES {product.price}</p>
          )}
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onAddToCart(product)}
            className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-semibold flex items-center justify-center gap-2 text-sm"
            title="Add to cart"
          >
            <ShoppingCart size={18} />
            Cart
          </motion.button>
          <Link href={`/products/${product.id}`} className="flex-1">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full border-2 border-blue-600 text-blue-600 py-2 rounded-lg hover:bg-blue-50 transition font-semibold flex items-center justify-center gap-2 text-sm"
              title="Buy now"
            >
              <ShoppingCart size={18} />
              Buy
            </motion.button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
