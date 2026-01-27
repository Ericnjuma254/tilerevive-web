'use client';

import { useParams } from 'next/navigation';
import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { blogPosts, BlogPost } from '@/lib/blog';
import { ArrowLeft, Calendar, User, Clock, Share2 } from 'lucide-react';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import CartModal from '@/app/components/CartModal';
import MpesaModal from '@/app/components/MpesaModal';
import { Product } from '@/lib/products';

interface CartItem extends Product {
  quantity: number;
}

export default function BlogPostPage() {
  const params = useParams();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMpesaOpen, setIsMpesaOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const loadedIdRef = useRef<string | null>(null);

  useEffect(() => {
    const updatePost = () => {
      if (params?.id && params.id !== loadedIdRef.current) {
        const foundPost = blogPosts.find((p) => p.id === params.id);
        setPost(foundPost || null);
        setIsLoading(false);
        loadedIdRef.current = params.id as string;
      }
    };
    updatePost();
  }, [params?.id]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity }}
          className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full"
        />
      </div>
    );
  }

  if (!post) {
    return (
      <>
        <Header cartCount={cartItems.length} onCartClick={() => setIsCartOpen(true)} />
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-md"
          >
          <div className="text-6xl mb-4">📝</div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Post Not Found</h1>
          <p className="text-gray-600 mb-8">Sorry, the blog post you&apos;re looking for doesn&apos;t exist.</p>
          <Link href="/blog" className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition inline-flex items-center gap-2">
            <motion.span
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2"
            >
              <ArrowLeft size={20} />
              Back to Blog
            </motion.span>
          </Link>
        </motion.div>
        </div>
        <Footer />
      </>
    );
  }

  const relatedPosts = blogPosts.filter(
    (p) => p.category === post.category && p.id !== post.id
  ).slice(0, 3);

  return (
    <>
      <Header cartCount={cartItems.length} onCartClick={() => setIsCartOpen(true)} />
      <main className="min-h-screen bg-white">
        {/* Header */}
        <div className="bg-white border-b">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <Link href="/blog" className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold text-sm md:text-base">
              <ArrowLeft size={20} />
              Back to Blog
            </Link>
        </div>
      </div>

      {/* Article */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Image */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative w-full h-96 md:h-[500px] rounded-lg overflow-hidden mb-8"
        >
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute top-4 left-4 bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
            {post.category}
          </div>
        </motion.div>

        {/* Title & Meta */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">{post.title}</h1>

          <div className="flex flex-wrap gap-4 md:gap-6 text-gray-600 mb-6 py-6 border-y">
            <div className="flex items-center gap-2">
              <Calendar size={18} />
              {new Date(post.date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </div>
            <div className="flex items-center gap-2">
              <User size={18} />
              {post.author}
            </div>
            <div className="flex items-center gap-2">
              <Clock size={18} />
              {post.readTime}
            </div>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 ml-auto text-blue-600 hover:text-blue-700"
            >
              <Share2 size={18} />
              Share
            </motion.button>
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="prose prose-lg max-w-none mb-12"
        >
          <p className="text-lg text-gray-700 leading-relaxed">{post.content}</p>
        </motion.div>

        {/* Author Bio */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-blue-50 to-indigo-50 p-8 rounded-lg mb-12"
        >
          <h3 className="font-bold text-lg text-gray-900 mb-2">About the Author</h3>
          <p className="text-gray-700">
            The Tile Revive team consists of experienced professionals dedicated to providing expert tile care advice and solutions. With years of industry experience, we share our knowledge to help you maintain beautiful tiles in your home.
          </p>
        </motion.div>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <div className="border-t pt-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Related Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedPosts.map((relatedPost) => (
                <Link key={relatedPost.id} href={`/blog/${relatedPost.id}`}>
                  <motion.div
                    whileHover={{ y: -8 }}
                    className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-shadow cursor-pointer"
                  >
                    <div className="relative h-48 bg-gray-200">
                      <Image
                        src={relatedPost.image}
                        alt={relatedPost.title}
                        fill
                        className="object-cover hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-gray-900 mb-2 line-clamp-2">{relatedPost.title}</h3>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Calendar size={14} />
                        {new Date(relatedPost.date).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </div>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>

      {/* Call to Action */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-4">Ready to Revive Your Tiles?</h2>
            <p className="text-xl text-blue-100 mb-8">Contact us today for professional tile cleaning and restoration</p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition"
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
