'use client';

import { useState, useEffect, useRef } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowLeft, ShoppingCart, Star, Truck, Shield, RotateCcw } from 'lucide-react';
import { products, Product, Review } from '@/lib/products';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import CartModal from '@/app/components/CartModal';
import MpesaModal from '@/app/components/MpesaModal';

interface CartItem extends Product {
  quantity: number;
}

export default function ProductDetailPage() {
  const params = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMpesaOpen, setIsMpesaOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const loadedIdRef = useRef<string | null>(null);

  // Review form state
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewName, setReviewName] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const updateProduct = () => {
      if (params?.id && params.id !== loadedIdRef.current) {
        const foundProduct = products.find((p) => p.id === params.id);
        setProduct(foundProduct || null);
        setIsLoading(false);
        loadedIdRef.current = params.id as string;
      }
    };
    updateProduct();
  }, [params?.id]);

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Mock API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    const newReview: Review = {
      id: new Date().toISOString(),
      author: reviewName,
      rating: reviewRating,
      comment: reviewComment,
      date: new Date().toISOString(),
    };
    if (product) {
      setProduct({
        ...product,
        reviews: [newReview, ...product.reviews],
      });
    }
    setReviewName('');
    setReviewComment('');
    setReviewRating(5);
    setIsSubmitting(false);
  };
  
  const renderStars = (rating: number) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Star
          key={i}
          size={18}
          className={i <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
        />
      );
    }
    return stars;
  };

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

  if (!product) {
    return (
      <>
        <Header cartCount={cartItems.length} onCartClick={() => setIsCartOpen(true)} />
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-md"
          >
          <div className="text-6xl mb-4">😕</div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Product Not Found</h1>
          <p className="text-gray-600 mb-8">Sorry, the product you&apos;re looking for doesn&apos;t exist or has been removed.</p>
          <Link href="/">
            <motion.span
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition inline-flex items-center gap-2 cursor-pointer"
            >
              <ArrowLeft size={20} />
              Back to Products
            </motion.span>
          </Link>
        </motion.div>
        </div>
        <Footer />
      </>
    );
  }

  const relatedProducts = product 
    ? products.filter(
        (p) => p.category === product.category && p.id !== product.id
      ) 
    : [];

  return (
    <>
      <Header cartCount={cartItems.length} onCartClick={() => setIsCartOpen(true)} />
      <main className="min-h-screen bg-white">
        {/* Header */}
        <div className="bg-white border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <Link href="/" className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold text-sm md:text-base">
              <ArrowLeft size={20} />
              Back to Products
            </Link>
          </div>
        </div>

      {/* Product Detail */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-12 md:mb-20">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center justify-center bg-gray-100 rounded-2xl p-4 md:p-8 h-80 md:h-96"
          >
            <div className="relative w-full h-full">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover rounded-lg"
                priority
              />
            </div>
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col justify-start"
          >
            <div className="mb-4 flex justify-between items-center">
              <span className="inline-block bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-xs md:text-sm font-semibold">
                {product.category}
              </span>
              {product.discountPercentage && (
                <span className="inline-block bg-red-500 text-white px-3 py-1 rounded-full text-xs md:text-sm font-semibold">
                  -{product.discountPercentage}% OFF
                </span>
              )}
            </div>

            <h1 className="text-2xl md:text-4xl font-bold text-gray-900 mb-4">{product.name}</h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-6 flex-wrap">
              <div className="flex items-center gap-1">
                {renderStars(product.rating)}
              </div>
              <span className="text-lg font-semibold text-gray-900">{product.rating.toFixed(1)}</span>
              <a href="#reviews" className="text-gray-600 text-sm hover:text-blue-600">({product.reviews.length} reviews)</a>
            </div>

            {/* Price */}
            <div className="mb-8">
              {product.originalPrice ? (
                <div className="flex items-baseline gap-3">
                  <p className="text-3xl md:text-5xl font-bold text-blue-600">KES {product.price.toLocaleString()}</p>
                  <p className="text-xl md:text-2xl text-gray-500 line-through">
                    KES {product.originalPrice.toLocaleString()}
                  </p>
                </div>
              ) : (
                <p className="text-3xl md:text-5xl font-bold text-blue-600">KES {product.price.toLocaleString()}</p>
              )}
              <p className="text-gray-600 text-sm mt-2">Price per unit</p>
            </div>

            {/* Description */}
            <div className="mb-8">
              <h2 className="text-lg md:text-xl font-bold text-gray-900 mb-3">Description</h2>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base">{product.description}</p>
            </div>

            {/* Features */}
            <div className="mb-8 grid grid-cols-1 gap-3">
              <div className="flex items-start md:items-center gap-3 p-3 md:p-4 bg-gray-50 rounded-lg">
                <Truck className="text-blue-600 flex-shrink-0" size={24} />
                <div>
                  <p className="font-semibold text-gray-900 text-sm md:text-base">Fast Delivery</p>
                  <p className="text-xs md:text-sm text-gray-600">Delivered within 24-48 hours</p>
                </div>
              </div>
              <div className="flex items-start md:items-center gap-3 p-3 md:p-4 bg-gray-50 rounded-lg">
                <Shield className="text-blue-600 flex-shrink-0" size={24} />
                <div>
                  <p className="font-semibold text-gray-900 text-sm md:text-base">Quality Guaranteed</p>
                  <p className="text-xs md:text-sm text-gray-600">Manufacturer warranty included</p>
                </div>
              </div>
              <div className="flex items-start md:items-center gap-3 p-3 md:p-4 bg-gray-50 rounded-lg">
                <RotateCcw className="text-blue-600 flex-shrink-0" size={24} />
                <div>
                  <p className="font-semibold text-gray-900 text-sm md:text-base">Easy Returns</p>
                  <p className="text-xs md:text-sm text-gray-600">30-day money-back guarantee</p>
                </div>
              </div>
            </div>

            {/* Quantity & Actions */}
            <div className="mb-8">
              <label className="block text-sm md:text-base font-semibold text-gray-900 mb-3">Quantity</label>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <div className="flex items-center border border-gray-300 rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 md:px-4 py-3 hover:bg-gray-100 transition text-lg"
                  >
                    −
                  </button>
                  <span className="px-4 md:px-6 py-3 font-semibold text-lg">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 md:px-4 py-3 hover:bg-gray-100 transition text-lg"
                  >
                    +
                  </button>
                </div>
                <p className="text-lg md:text-xl font-semibold text-gray-900">
                  Total: KES {(product.price * quantity).toLocaleString()}
                </p>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex-1 bg-blue-600 text-white py-3 md:py-4 rounded-lg font-bold text-base md:text-lg hover:bg-blue-700 transition flex items-center justify-center gap-2"
              >
                <ShoppingCart size={20} />
                Add to Cart
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex-1 border-2 border-blue-600 text-blue-600 py-3 md:py-4 rounded-lg font-bold text-base md:text-lg hover:bg-blue-50 transition"
              >
                Buy Now
              </motion.button>
            </div>

            {/* Stock Status */}
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-green-700 font-semibold text-sm md:text-base">✓ In Stock - Available Now</p>
            </div>
          </motion.div>
        </div>

        {/* Reviews Section */}
        <div id="reviews" className="mt-12 md:mt-20 border-t pt-12 md:pt-20">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">Customer Reviews</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Review Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h3 className="text-xl font-bold mb-4">Leave a Review</h3>
              <form onSubmit={handleReviewSubmit} className="space-y-4 bg-gray-50 p-6 rounded-lg">
                <div>
                  <label className="block text-sm font-semibold mb-2">Your Name</label>
                  <input
                    type="text"
                    value={reviewName}
                    onChange={(e) => setReviewName(e.target.value)}
                    className="w-full p-2 border rounded"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Rating</label>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={24}
                        className={`cursor-pointer ${i < reviewRating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
                        onClick={() => setReviewRating(i + 1)}
                      />
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Your Review</label>
                  <textarea
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    className="w-full p-2 border rounded"
                    rows={4}
                    required
                  />
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50"
                >
                  {isSubmitting ? 'Submitting...' : 'Submit Review'}
                </motion.button>
              </form>
            </motion.div>

            {/* Existing Reviews */}
            <div className="space-y-6">
              {product.reviews.length > 0 ? (
                product.reviews.map((review) => (
                  <motion.div 
                    key={review.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white p-6 rounded-lg shadow"
                  >
                    <div className="flex justify-between items-center mb-2">
                      <h4 className="font-bold text-gray-900">{review.author}</h4>
                      <span className="text-xs text-gray-500">{new Date(review.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-1 mb-2">
                      {renderStars(review.rating)}
                    </div>
                    <p className="text-gray-700">{review.comment}</p>
                  </motion.div>
                ))
              ) : (
                <p>No reviews yet. Be the first to review this product!</p>
              )}
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-12 md:mt-20 border-t pt-12 md:pt-20">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {relatedProducts.map((relatedProduct) => (
                <Link key={relatedProduct.id} href={`/products/${relatedProduct.id}`}>
                  <motion.div
                    whileHover={{ y: -8 }}
                    className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow cursor-pointer h-full"
                  >
                    <div className="relative h-40 md:h-48 bg-gray-200">
                      <Image
                        src={relatedProduct.image}
                        alt={relatedProduct.name}
                        fill
                        className="object-cover hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute top-3 right-3 bg-green-500 text-white px-2 md:px-3 py-1 rounded-full text-xs font-semibold">
                        In Stock
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-gray-900 mb-2 line-clamp-2 text-sm md:text-base">{relatedProduct.name}</h3>
                      <div className="flex items-center gap-1 mb-3">
                        <Star size={16} className="fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-semibold text-gray-900">{relatedProduct.rating}</span>
                      </div>
                      <p className="text-xl md:text-2xl font-bold text-blue-600">KES {relatedProduct.price}</p>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>
          </div>
        )}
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
