'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

interface HeroProps {
  onShopClick: () => void;
}

export default function Hero({ onShopClick }: HeroProps) {
  return (
    <section
      id="home"
      className="min-h-[600px] bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Transform Your Space with{' '}
              <span className="text-blue-600">Premium Tiles</span>
            </h2>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              Discover our curated collection of high-quality tiles for every style and budget. From classic ceramic to luxurious marble, we&apos;ve got everything you need.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onShopClick}
                className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-blue-700 transition"
              >
                Shop Now <ArrowRight size={20} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition"
              >
                Learn More
              </motion.button>
            </div>

            {/* Features */}
            <div className="mt-12 grid grid-cols-3 gap-4">
              <div>
                <p className="text-2xl font-bold text-blue-600">500+</p>
                <p className="text-gray-700 text-sm">Products</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-blue-600">4.8★</p>
                <p className="text-gray-700 text-sm">Rating</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-blue-600">Fast</p>
                <p className="text-gray-700 text-sm">Delivery</p>
              </div>
            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden md:block"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-indigo-600 rounded-3xl blur-3xl opacity-30"></div>
              <Image
                src="https://images.unsplash.com/photo-1615877547715-76d11b23aa8d?w=500&h=500&fit=crop"
                alt="Premium Tiles"
                width={500}
                height={500}
                className="relative rounded-3xl shadow-2xl"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
