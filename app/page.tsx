'use client';

import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import Features from './components/Features';
import Subscribe from './components/Subscribe';
import Footer from './components/Footer';
import CartModal from './components/CartModal';
import MpesaModal from './components/MpesaModal';
import { products, Product } from '@/lib/products';

interface CartItem extends Product {
  quantity: number;
}

export default function Home() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMpesaOpen, setIsMpesaOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const handleAddToCart = (product: Product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const handleRemoveFromCart = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productId));
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    setIsMpesaOpen(true);
  };

  const totalAmount = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handlePaymentSuccess = () => {
    setCartItems([]);
  };

  const handleShopClick = () => {
    const productSection = document.getElementById('products');
    productSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="min-h-screen bg-white">
      <Header cartCount={cartItems.length} onCartClick={() => setIsCartOpen(true)} />
      <Hero onShopClick={handleShopClick} />
      <ProductGrid products={products} onAddToCart={handleAddToCart} />
      <Features />
      <Subscribe
        title="Stay in the Loop"
        description="Subscribe to our newsletter for exclusive offers, tile care tips, and the latest news from Tile Revive."
      />
      <Footer />

      {/* Modals */}
      <CartModal
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onRemove={handleRemoveFromCart}
        onUpdateQuantity={handleUpdateQuantity}
        onCheckout={handleCheckout}
      />

      <MpesaModal
        isOpen={isMpesaOpen}
        onClose={() => setIsMpesaOpen(false)}
        total={totalAmount}
        onSuccess={handlePaymentSuccess}
      />
    </main>
  );
}
