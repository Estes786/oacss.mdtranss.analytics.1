'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ShoppingCart, Package, ArrowLeft, Star, CheckCircle2 } from 'lucide-react';
import MidtransPayment from '@/components/payment/MidtransPayment';

export default function MarketplacePage() {
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [showPayment, setShowPayment] = useState(false);

  const products = [
    {
      id: '1',
      name: 'Digital Marketing Course',
      description: 'Complete course for mastering digital marketing',
      price: 500000,
      rating: 4.8,
      reviews: 234,
      image: '📚',
      category: 'Course',
    },
    {
      id: '2',
      name: 'Premium E-Book Bundle',
      description: '10 premium e-books about business growth',
      price: 150000,
      rating: 4.9,
      reviews: 567,
      image: '📖',
      category: 'E-Book',
    },
    {
      id: '3',
      name: 'Website Template Pro',
      description: 'Professional website template with full customization',
      price: 350000,
      rating: 4.7,
      reviews: 123,
      image: '💻',
      category: 'Template',
    },
    {
      id: '4',
      name: 'Business Consulting Package',
      description: '3-hour one-on-one business consultation',
      price: 2000000,
      rating: 5.0,
      reviews: 45,
      image: '💼',
      category: 'Service',
    },
    {
      id: '5',
      name: 'Social Media Content Pack',
      description: '100 ready-to-use social media templates',
      price: 250000,
      rating: 4.6,
      reviews: 189,
      image: '📱',
      category: 'Template',
    },
    {
      id: '6',
      name: 'SEO Masterclass',
      description: 'Learn SEO from beginner to advanced level',
      price: 750000,
      rating: 4.9,
      reviews: 432,
      image: '🎯',
      category: 'Course',
    },
  ];

  const handleBuyNow = (product: any) => {
    setSelectedProduct(product);
    setShowPayment(true);
  };

  const handlePaymentSuccess = (result: any) => {
    alert('Payment successful! Thank you for your purchase.');
    setShowPayment(false);
    setSelectedProduct(null);
  };

  const handlePaymentError = (error: any) => {
    alert('Payment failed. Please try again.');
  };

  const handlePaymentClose = () => {
    setShowPayment(false);
  };

  if (showPayment && selectedProduct) {
    return (
      <div className="min-h-screen p-6">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => setShowPayment(false)}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-6"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Kembali ke Marketplace</span>
          </button>

          <MidtransPayment
            amount={selectedProduct.price}
            productName={selectedProduct.name}
            productId={selectedProduct.id}
            onSuccess={handlePaymentSuccess}
            onError={handlePaymentError}
            onClose={handlePaymentClose}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <Link
                href="/"
                className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-2"
              >
                <ArrowLeft className="h-5 w-5" />
                <span>Back to Home</span>
              </Link>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                Digital Marketplace
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                Premium digital products with instant Midtrans payment
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <Link
                href="/dashboard"
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Dashboard
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Products Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="trinity-card hover:scale-105 transition-transform"
            >
              {/* Product Image/Icon */}
              <div className="text-6xl mb-4 text-center">{product.image}</div>

              {/* Category Badge */}
              <span className="inline-block px-3 py-1 bg-blue-100 dark:bg-blue-900/20 text-blue-600 text-xs font-semibold rounded-full mb-2">
                {product.category}
              </span>

              {/* Product Info */}
              <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">
                {product.name}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                {product.description}
              </p>

              {/* Rating */}
              <div className="flex items-center space-x-2 mb-4">
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                  <span className="font-semibold text-gray-900 dark:text-white">
                    {product.rating}
                  </span>
                </div>
                <span className="text-gray-600 dark:text-gray-400 text-sm">
                  ({product.reviews} reviews)
                </span>
              </div>

              {/* Price */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-blue-600">
                    Rp {product.price.toLocaleString('id-ID')}
                  </p>
                </div>
              </div>

              {/* Buy Button */}
              <button
                onClick={() => handleBuyNow(product)}
                className="w-full mt-4 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-semibold flex items-center justify-center space-x-2"
              >
                <ShoppingCart className="h-5 w-5" />
                <span>Beli Sekarang</span>
              </button>

              {/* Payment Methods */}
              <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
                <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">
                  Payment via:
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="text-xs">💚 GoPay</span>
                  <span className="text-xs">💙 DANA</span>
                  <span className="text-xs">💜 OVO</span>
                  <span className="text-xs">🏦 VA</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Payment Features */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
            <CheckCircle2 className="h-12 w-12 text-green-600 mx-auto mb-4" />
            <h3 className="font-bold text-gray-900 dark:text-white mb-2">
              Secure Payment
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Protected by Midtrans payment gateway
            </p>
          </div>
          <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
            <Package className="h-12 w-12 text-blue-600 mx-auto mb-4" />
            <h3 className="font-bold text-gray-900 dark:text-white mb-2">
              Instant Delivery
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Get your digital products immediately
            </p>
          </div>
          <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
            <Star className="h-12 w-12 text-yellow-600 mx-auto mb-4" />
            <h3 className="font-bold text-gray-900 dark:text-white mb-2">
              Quality Guaranteed
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Premium products from verified sellers
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
