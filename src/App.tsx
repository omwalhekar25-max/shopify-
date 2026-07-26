import React, { useState, useEffect } from 'react';
import { PageType, Product, ProductVariant, CartItem } from './types';
import { PRODUCTS } from './data/products';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';

// Pages
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductPage } from './pages/ProductPage';
import { AboutPage } from './pages/AboutPage';
import { TrackOrderPage } from './pages/TrackOrderPage';
import { FAQPage } from './pages/FAQPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';
import { SilkScrollSection } from './components/SilkScrollSection';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [selectedProductId, setSelectedProductId] = useState<string>('aur-001');
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  // Cart state initialized from localStorage
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('aurelia_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Save cart changes
  useEffect(() => {
    try {
      localStorage.setItem('aurelia_cart', JSON.stringify(cart));
    } catch (err) {
      console.error('Failed to save cart:', err);
    }
  }, [cart]);

  // Navigation Handler
  const handleNavigate = (page: PageType, productId?: string) => {
    if (productId) {
      setSelectedProductId(productId);
      setCurrentPage('product');
    } else {
      setCurrentPage(page);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Cart Handlers
  const handleAddToCart = (
    product: Product,
    variant?: ProductVariant,
    quantity: number = 1
  ) => {
    const selectedVariant = variant || product.variants[0];
    setCart((prevCart) => {
      const existingIdx = prevCart.findIndex(
        (item) =>
          item.product.id === product.id && item.selectedVariant.id === selectedVariant.id
      );

      if (existingIdx > -1) {
        const updated = [...prevCart];
        updated[existingIdx].quantity += quantity;
        return updated;
      } else {
        return [...prevCart, { product, selectedVariant, quantity }];
      }
    });
  };

  const handleUpdateQuantity = (productId: string, variantId: string, delta: number) => {
    setCart((prevCart) =>
      prevCart
        .map((item) => {
          if (item.product.id === productId && item.selectedVariant.id === variantId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveItem = (productId: string, variantId: string) => {
    setCart((prevCart) =>
      prevCart.filter(
        (item) => !(item.product.id === productId && item.selectedVariant.id === variantId)
      )
    );
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const currentProduct =
    PRODUCTS.find((p) => p.id === selectedProductId) || PRODUCTS[0];

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6F2] text-[#333333] font-sans relative">
      {/* Scroll Progress Bar at the top */}
      <ScrollProgressBar />

      {/* Global Header */}
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        products={PRODUCTS}
      />

      {/* Main Dynamic View */}
      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            products={PRODUCTS}
            onNavigate={handleNavigate}
            onAddToCart={(p, v) => handleAddToCart(p, v, 1)}
          />
        )}

        {currentPage === 'shop' && (
          <ShopPage
            products={PRODUCTS}
            onNavigate={handleNavigate}
            onAddToCart={(p, v) => handleAddToCart(p, v, 1)}
          />
        )}

        {currentPage === 'product' && (
          <ProductPage
            product={currentProduct}
            allProducts={PRODUCTS}
            onNavigate={handleNavigate}
            onAddToCart={handleAddToCart}
          />
        )}

        {currentPage === 'about' && <AboutPage onNavigate={handleNavigate} />}

        {currentPage === 'track' && <TrackOrderPage onNavigate={handleNavigate} />}

        {currentPage === 'faq' && <FAQPage onNavigate={handleNavigate} />}

        {currentPage === 'contact' && <ContactPage onNavigate={handleNavigate} />}

        {currentPage === 'silk-motion' && (
          <SilkScrollSection standalone onNavigate={handleNavigate} />
        )}

        {['privacy', 'terms', 'shipping-policy', 'refund-policy'].includes(currentPage) && (
          <LegalPage initialTab={currentPage} onNavigate={handleNavigate} />
        )}
      </main>

      {/* Global Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Global Cart Slide-Over Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onNavigate={handleNavigate}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
