'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useState } from 'react';
import { mediaGallery } from '@/lib/blog';
import { X } from 'lucide-react';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import CartModal from '@/app/components/CartModal';
import MpesaModal from '@/app/components/MpesaModal';
import { Product } from '@/lib/products';

interface CartItem extends Product {
  quantity: number;
}

export default function MediaPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [filter, setFilter] = useState<'All' | 'Before & After' | 'Customer Review' | 'Project' | 'Inspiration'>('All');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMpesaOpen, setIsMpesaOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const categories: Array<'All' | 'Before & After' | 'Customer Review' | 'Project' | 'Inspiration'> = [
    'All',
    'Before & After',
    'Customer Review',
    'Project',
    'Inspiration',
  ];

  const filteredImages =
    filter === 'All' ? mediaGallery : mediaGallery.filter((item) => item.category === filter);

  return (
    <>
      <Header cartCount={cartItems.length} onCartClick={() => setIsCartOpen(true)} />
      <main className="min-h-screen bg-white">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Media Gallery</h1>
            <p className="text-xl text-blue-100">
              Explore our tile restoration projects, customer reviews, and design inspiration
            </p>
          </motion.div>
        </div>
      </div>

      {/* Filter Buttons */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilter(category)}
              className={`px-6 py-2 rounded-full font-semibold transition-all ${
                filter === category
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </div>

        {/* Gallery Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredImages.map((item, index) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => setSelectedImage(item.image)}
              className="relative h-64 bg-gray-200 rounded-lg overflow-hidden cursor-pointer group"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-300"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-300 flex flex-col items-center justify-center">
                <h3 className="text-white text-center font-bold px-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 line-clamp-2">
                  {item.title}
                </h3>
                <p className="text-blue-200 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 mt-2">
                  {item.category}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {filteredImages.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No images found in this category.</p>
          </div>
        )}
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="relative max-w-4xl w-full h-96 md:h-[600px]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={selectedImage}
              alt="Full view"
              fill
              className="object-contain"
            />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-10 right-0 text-white hover:text-gray-300 transition"
              title="Close image"
            >
              <X size={32} />
            </button>
          </motion.div>
        </motion.div>
      )}

      {/* Call to Action */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 py-16 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Transform Your Tiles Today</h2>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
              Ready to see your tiles restored to their original beauty? Contact us for a free consultation and quote.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-blue-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-700 transition"
            >
              Get Free Quote
            </motion.button>
          </motion.div>
        </div>
        </div>
      </main>
      <Footer />
      <CartModal
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onRemove={(id) => setCartItems((prev) => prev.filter((item) => item.id !== id))}
        onUpdateQuantity={(id, qty) => setCartItems((prev) => prev.map((item) => item.id === id ? { ...item, quantity: qty } : item))}
        onCheckout={() => {
          setIsMpesaOpen(true);
          setIsCartOpen(false);
        }}
      />
      <MpesaModal
        isOpen={isMpesaOpen}
        onClose={() => setIsMpesaOpen(false)}
        total={cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)}
        onSuccess={() => {
          setIsMpesaOpen(false);
          setCartItems([]);
        }}
      />
    </>
  );
}
