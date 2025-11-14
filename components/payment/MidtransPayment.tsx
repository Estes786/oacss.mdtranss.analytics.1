'use client';

import { useState, useEffect } from 'react';
import { CreditCard, Wallet, Building2, QrCode, CheckCircle2, XCircle, Loader2 } from 'lucide-react';

declare global {
  interface Window {
    snap: any;
  }
}

interface PaymentProps {
  amount: number;
  productName: string;
  productId: string;
  onSuccess?: (result: any) => void;
  onError?: (error: any) => void;
  onClose?: () => void;
}

export default function MidtransPayment({
  amount,
  productName,
  productId,
  onSuccess,
  onError,
  onClose,
}: PaymentProps) {
  const [selectedMethod, setSelectedMethod] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [snapLoaded, setSnapLoaded] = useState(false);

  useEffect(() => {
    // Check if Snap.js is loaded
    const checkSnap = setInterval(() => {
      if (window.snap) {
        setSnapLoaded(true);
        clearInterval(checkSnap);
      }
    }, 100);

    return () => clearInterval(checkSnap);
  }, []);

  const paymentMethods = [
    {
      id: 'gopay',
      name: 'GoPay',
      icon: '💚',
      type: 'ewallet',
      description: 'Bayar dengan GoPay',
    },
    {
      id: 'dana',
      name: 'DANA',
      icon: '💙',
      type: 'ewallet',
      description: 'Bayar dengan DANA',
    },
    {
      id: 'ovo',
      name: 'OVO',
      icon: '💜',
      type: 'ewallet',
      description: 'Bayar dengan OVO',
    },
    {
      id: 'shopeepay',
      name: 'ShopeePay',
      icon: '🧡',
      type: 'ewallet',
      description: 'Bayar dengan ShopeePay',
    },
    {
      id: 'bca_va',
      name: 'BCA Virtual Account',
      icon: '🏦',
      type: 'bank_transfer',
      description: 'Transfer ke BCA VA',
    },
    {
      id: 'mandiri_va',
      name: 'Mandiri Virtual Account',
      icon: '🏦',
      type: 'bank_transfer',
      description: 'Transfer ke Mandiri VA',
    },
    {
      id: 'bni_va',
      name: 'BNI Virtual Account',
      icon: '🏦',
      type: 'bank_transfer',
      description: 'Transfer ke BNI VA',
    },
    {
      id: 'bri_va',
      name: 'BRI Virtual Account',
      icon: '🏦',
      type: 'bank_transfer',
      description: 'Transfer ke BRI VA',
    },
    {
      id: 'qris',
      name: 'QRIS',
      icon: '📱',
      type: 'qris',
      description: 'Scan QR Code untuk bayar',
    },
  ];

  const handlePayment = async () => {
    if (!selectedMethod) {
      alert('Pilih metode pembayaran terlebih dahulu');
      return;
    }

    if (!snapLoaded) {
      alert('Payment system loading... Please wait');
      return;
    }

    setLoading(true);

    try {
      // Call backend API to create transaction
      const response = await fetch('/api/payment/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount,
          productName,
          productId,
          paymentMethod: selectedMethod,
          customerDetails: {
            firstName: 'Customer',
            email: 'customer@example.com',
            phone: '081234567890',
          },
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to create transaction');
      }

      const data = await response.json();

      // Open Snap payment popup
      window.snap.pay(data.token, {
        onSuccess: function (result: any) {
          console.log('Payment success:', result);
          setLoading(false);
          onSuccess?.(result);
        },
        onPending: function (result: any) {
          console.log('Payment pending:', result);
          setLoading(false);
          alert('Menunggu pembayaran...');
        },
        onError: function (result: any) {
          console.error('Payment error:', result);
          setLoading(false);
          onError?.(result);
        },
        onClose: function () {
          console.log('Payment popup closed');
          setLoading(false);
          onClose?.();
        },
      });
    } catch (error) {
      console.error('Payment error:', error);
      setLoading(false);
      alert('Gagal memproses pembayaran. Silakan coba lagi.');
      onError?.(error);
    }
  };

  return (
    <div className="payment-form max-w-2xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">
          Pembayaran
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          {productName}
        </p>
        <p className="text-3xl font-bold text-blue-600 mt-2">
          Rp {amount.toLocaleString('id-ID')}
        </p>
      </div>

      <div className="mb-6">
        <h3 className="font-semibold mb-4 text-gray-900 dark:text-white">
          Pilih Metode Pembayaran
        </h3>
        <div className="grid md:grid-cols-2 gap-3">
          {paymentMethods.map((method) => (
            <button
              key={method.id}
              onClick={() => setSelectedMethod(method.id)}
              className={`payment-method-card text-left ${
                selectedMethod === method.id ? 'active' : ''
              }`}
              disabled={loading}
            >
              <div className="flex items-center space-x-3">
                <span className="text-3xl">{method.icon}</span>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {method.name}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    {method.description}
                  </p>
                </div>
              </div>
              {selectedMethod === method.id && (
                <CheckCircle2 className="absolute top-2 right-2 h-5 w-5 text-blue-600" />
              )}
            </button>
          ))}
        </div>
      </div>

      {!snapLoaded && (
        <div className="mb-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg flex items-center space-x-2">
          <Loader2 className="h-5 w-5 text-yellow-600 animate-spin" />
          <p className="text-sm text-yellow-800 dark:text-yellow-200">
            Loading payment system...
          </p>
        </div>
      )}

      <button
        onClick={handlePayment}
        disabled={!selectedMethod || loading || !snapLoaded}
        className={`w-full py-4 rounded-lg font-semibold text-lg transition flex items-center justify-center space-x-2 ${
          !selectedMethod || loading || !snapLoaded
            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
            : 'bg-blue-600 text-white hover:bg-blue-700'
        }`}
      >
        {loading ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            <span>Processing...</span>
          </>
        ) : (
          <>
            <CreditCard className="h-5 w-5" />
            <span>Bayar Sekarang</span>
          </>
        )}
      </button>

      <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
        <p className="text-sm text-blue-800 dark:text-blue-200 text-center">
          🔒 Pembayaran aman dengan Midtrans
        </p>
      </div>
    </div>
  );
}
