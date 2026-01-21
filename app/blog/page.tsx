'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { blogPosts } from '@/lib/blog';
import { Calendar, User, Clock, ArrowRight } from 'lucide-react';
import Subscribe from '@/app/components/Subscribe';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import CartModal from '@/app/components/CartModal';
import MpesaModal from '@/app/components/MpesaModal';
import { Product } from '@/lib/products';

interface CartItem extends Product {
  quantity: number;
}

export default function BlogPage() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMpesaOpen, setIsMpesaOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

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
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Tile Care Blog</h1>
            <p className="text-xl text-blue-100">Expert tips, guides, and inspiration for beautiful tiles</p>
          </motion.div>
        </div>
      </div>

      {/* Blog Posts */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300"
            >
              {/* Image */}
              <div className="relative h-48 bg-gray-200 overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-3 right-3 bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                  {post.category}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 hover:text-blue-600 transition">
                  {post.title}
                </h3>
                
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{post.excerpt}</p>

                {/* Meta Info */}
                <div className="space-y-2 mb-4 text-sm text-gray-500">
                  <div className="flex items-center gap-2">
                    <Calendar size={16} />
                    {new Date(post.date).toLocaleDateString('en-US', { 
                      year: 'numeric', 
                      month: 'short', 
                      day: 'numeric' 
                    })}
                  </div>
                  <div className="flex items-center gap-2">
                    <User size={16} />
                    {post.author}
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={16} />
                    {post.readTime}
                  </div>
                </div>

                {/* Read More Link */}
                <Link href={`/blog/${post.id}`} className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition flex items-center justify-center gap-2 block">
                  <motion.span
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center justify-center gap-2 w-full"
                  >
                    Read Article
                    <ArrowRight size={18} />
                  </motion.span>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Subscribe
          title="Never Miss an Update"
          description="Subscribe to get exclusive offers, tile care tips, and the latest news delivered straight to your inbox."
        />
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
