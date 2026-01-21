'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const mpesaSchema = z.object({
  phoneNumber: z
    .string()
    .regex(/^(\+254|0)[17]\d{8}$/, 'Invalid M-Pesa number (format: +254712345678 or 0712345678)'),
  email: z.string().email('Invalid email address'),
  fullName: z.string().min(2, 'Full name required'),
  location: z.string().min(5, 'Location/address required'),
});

type MpesaFormData = z.infer<typeof mpesaSchema>;

interface MpesaModalProps {
  isOpen: boolean;
  onClose: () => void;
  total: number;
  onSuccess: () => void;
}

export default function MpesaModal({
  isOpen,
  onClose,
  total,
  onSuccess,
}: MpesaModalProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<MpesaFormData>({
    resolver: zodResolver(mpesaSchema),
  });

  const onSubmit = async (data: MpesaFormData) => {
    console.log('Processing payment for:', data.phoneNumber);
    setIsProcessing(true);
    
    // Simulate API call to M-Pesa
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      
      // Reset and close after 3 seconds
      setTimeout(() => {
        setIsSuccess(false);
        onSuccess();
        onClose();
      }, 3000);
    }, 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black bg-opacity-50 z-50"
          />

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-2xl shadow-2xl z-50 w-full max-w-md max-h-[90vh] overflow-y-auto"
          >
            {/* Header */}
            <div className="flex justify-between items-center p-6 border-b sticky top-0 bg-white">
              <h2 className="text-2xl font-bold text-gray-900">M-Pesa Payment</h2>
              <button
                onClick={onClose}
                title="Close payment modal"
                aria-label="Close payment modal"
                className="p-2 hover:bg-gray-100 rounded-lg transition"
              >
                <X size={24} />
              </button>
            </div>

            {/* Content */}
            <div className="p-6">
              {isSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                >
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 0.6 }}
                    className="mb-4"
                  >
                    <CheckCircle size={64} className="text-green-500 mx-auto" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Payment Successful!
                  </h3>
                  <p className="text-gray-600">
                    Your order has been confirmed. You&apos;ll receive an SMS confirmation shortly.
                  </p>
                </motion.div>
              ) : (
                <>
                  {/* Amount */}
                  <div className="bg-blue-50 p-4 rounded-lg mb-6 border border-blue-200">
                    <p className="text-gray-600 text-sm mb-1">Amount to Pay</p>
                    <p className="text-3xl font-bold text-blue-600">
                      KES {total.toLocaleString()}
                    </p>
                  </div>

                  {/* Form */}
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    {/* Full Name */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        {...register('fullName')}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                        placeholder="John Doe"
                      />
                      {errors.fullName && (
                        <p className="text-red-600 text-sm mt-1">
                          {errors.fullName.message}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        {...register('email')}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                        placeholder="john@example.com"
                      />
                      {errors.email && (
                        <p className="text-red-600 text-sm mt-1">
                          {errors.email.message}
                        </p>
                      )}
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-2">
                        M-Pesa Phone Number
                      </label>
                      <input
                        type="tel"
                        {...register('phoneNumber')}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                        placeholder="+254712345678"
                      />
                      {errors.phoneNumber && (
                        <p className="text-red-600 text-sm mt-1">
                          {errors.phoneNumber.message}
                        </p>
                      )}
                      <p className="text-gray-500 text-xs mt-1">
                        Format: +254712345678 or 0712345678
                      </p>
                    </div>

                    {/* Delivery Location */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-2">
                        Delivery Location
                      </label>
                      <textarea
                        {...register('location')}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                        placeholder="Enter your full delivery address (e.g., 123 Main St, Nairobi, Kenya)"
                        rows={3}
                      />
                      {errors.location && (
                        <p className="text-red-600 text-sm mt-1">
                          {errors.location.message}
                        </p>
                      )}
                    </div>

                    {/* Info */}
                    <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                      <p className="text-sm text-yellow-800">
                        You&apos;ll be prompted to enter your M-Pesa PIN on your phone to confirm this payment.
                      </p>
                    </div>

                    {/* Submit Button */}
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      disabled={isProcessing}
                      className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isProcessing ? (
                        <span className="flex items-center justify-center gap-2">
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity }}
                            className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                          />
                          Processing...
                        </span>
                      ) : (
                        `Pay KES ${total.toLocaleString()}`
                      )}
                    </motion.button>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
