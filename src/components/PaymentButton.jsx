import React, { useState } from 'react';
import { CreditCard, Loader2 } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

const PaymentButton = ({ amount, onSuccess, type = 'oneTime' }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');
  const { createSession } = usePaymentContext();

  const handlePayment = async () => {
    setIsProcessing(true);
    setError('');

    try {
      await createSession();
      onSuccess();
    } catch (err) {
      setError(err.message || 'Payment failed. Please try again.');
      console.error('Payment error:', err);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-4">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-center">
          {error}
        </div>
      )}

      <button
        onClick={handlePayment}
        disabled={isProcessing}
        className="btn-primary w-full sm:w-auto flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isProcessing ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            <span>Processing...</span>
          </>
        ) : (
          <>
            <CreditCard className="h-5 w-5" />
            <span>Pay with Crypto Wallet</span>
          </>
        )}
      </button>

      <p className="text-xs text-primary/60 text-center">
        Secure payment powered by blockchain technology
      </p>
    </div>
  );
};

export default PaymentButton;