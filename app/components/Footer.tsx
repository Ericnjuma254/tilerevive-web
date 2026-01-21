'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram } from 'lucide-react';
import Subscribe from './Subscribe';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Newsletter Section */}
      <div className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Subscribe
            variant="compact"
            title="Stay Updated"
            description="Get tile care tips and special offers delivered to your inbox"
            backgroundColor="bg-blue-600/20"
            textColor="text-white"
          />
        </div>
      </div>

      {/* Footer Content */}
      <div className="py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-sm font-bold">TR</span>
              </div>
              Tile Revive
            </h3>
            <p className="text-gray-400 mb-4">
              Premium tiles for every space. Transform your home with quality and style.
            </p>
            <div className="flex gap-4">
              <motion.a
                href="https://www.facebook.com/profile.php?id=61563008337612"
                target="_blank"
                rel="noopener noreferrer"
                title="Visit Tile Revive on Facebook"
                aria-label="Follow us on Facebook"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="p-3 bg-blue-600 rounded-full hover:bg-blue-700 transition-all duration-300 flex items-center justify-center"
              >
                <Facebook size={20} />
              </motion.a>
              <motion.a
                href="https://x.com/tile_revive"
                target="_blank"
                rel="noopener noreferrer"
                title="Visit Tile Revive on Twitter"
                aria-label="Follow us on Twitter"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="p-3 bg-sky-500 rounded-full hover:bg-sky-600 transition-all duration-300 flex items-center justify-center"
              >
                <Twitter size={20} />
              </motion.a>
              <motion.a
                href="https://www.tiktok.com/@tilerevive"
                target="_blank"
                rel="noopener noreferrer"
                title="Visit Tile Revive on Tiktok"
                aria-label="Follow us on Tiktok"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="p-3 bg-black rounded-full hover:bg-gray-800 transition-all duration-300 flex items-center justify-center"
              >
                <Twitter size={20} />
              </motion.a>
              <motion.a
                href="https://www.instagram.com/tilerevivesolutions/"
                target="_blank"
                rel="noopener noreferrer"
                title="Visit Tile Revive on Instagram"
                aria-label="Follow us on Instagram"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="p-3 bg-pink-600 rounded-full hover:bg-pink-700 transition-all duration-300 flex items-center justify-center"
              >
                <Instagram size={20} />
              </motion.a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#" className="hover:text-white transition">
                  Home
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-white transition">
                  Products
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  FAQ
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Support */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="font-bold mb-4">Support</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#" className="hover:text-white transition">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Shipping Info
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Returns
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="font-bold mb-4">Contact</h4>
            <div className="space-y-3 text-gray-400">
              <div className="flex items-center gap-2">
                <Phone size={18} />
                <a href="tel:+254712345678" className="hover:text-white transition">
                  +254 712 345 678
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={18} />
                <a href="mailto:info@tilerevive.co.ke" className="hover:text-white transition">
                  info@tilerevive.co.ke
                </a>
              </div>
              <div className="flex items-start gap-2">
                <MapPin size={18} className="mt-1" />
                <p>Nairobi, Kenya</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">
            <p>&copy; 2026 Tile Revive. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition">
                Terms of Service
              </a>
              <a href="#" className="hover:text-white transition">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-white transition">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
