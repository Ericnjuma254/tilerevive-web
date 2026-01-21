'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, CheckCircle, AlertCircle } from 'lucide-react';

interface SubscribeProps {
  variant?: 'default' | 'compact';
  title?: string;
  description?: string;
  backgroundColor?: string;
  textColor?: string;
}

export default function Subscribe({
  variant = 'default',
  title = 'Subscribe to Our Newsletter',
  description = 'Get exclusive offers, tile care tips, and latest news delivered to your inbox.',
  backgroundColor = 'bg-gradient-to-r from-blue-50 to-indigo-50',
  textColor = 'text-gray-900',
}: SubscribeProps) {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus('idle');

    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus('success');
        setMessage(data.message);
        setEmail('');
        // Clear success message after 5 seconds
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error');
        setMessage(data.message);
      }
    } catch (error) {
      console.error('Subscription error:', error);
      setStatus('error');
      setMessage('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (variant === 'compact') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className={`${backgroundColor} rounded-lg p-4 md:p-6`}
      >
        <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={loading}
            className="flex-1 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:border-blue-600 disabled:bg-gray-100"
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            disabled={loading}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition disabled:bg-gray-400"
          >
            {loading ? 'Subscribing...' : 'Subscribe'}
          </motion.button>
        </form>
        {status === 'success' && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-green-600 text-sm mt-2 flex items-center gap-2"
          >
            <CheckCircle size={16} />
            {message}
          </motion.p>
        )}
        {status === 'error' && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-red-600 text-sm mt-2 flex items-center gap-2"
          >
            <AlertCircle size={16} />
            {message}
          </motion.p>
        )}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`${backgroundColor} py-16 md:py-20 rounded-lg`}
    >
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mb-6"
        >
          <Mail className="w-12 h-12 text-blue-600 mx-auto mb-4" />
          <h2 className={`text-3xl md:text-4xl font-bold ${textColor} mb-4`}>{title}</h2>
          <p className={`text-lg ${textColor === 'text-gray-900' ? 'text-gray-600' : 'text-blue-100'} mb-8`}>
            {description}
          </p>
        </motion.div>

        <form onSubmit={handleSubscribe} className="max-w-md mx-auto">
          <div className="flex flex-col sm:flex-row gap-3 mb-4">
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={loading}
              className="flex-1 px-4 py-3 rounded-lg border-2 border-transparent focus:outline-none focus:border-blue-600 disabled:bg-gray-100"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              disabled={loading}
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-700 transition disabled:bg-gray-400 whitespace-nowrap"
            >
              {loading ? 'Subscribing...' : 'Subscribe'}
            </motion.button>
          </div>

          {status === 'success' && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center gap-3"
            >
              <CheckCircle size={20} className="text-green-600 flex-shrink-0" />
              <div className="text-left">
                <p className="font-semibold text-green-800">Success!</p>
                <p className="text-sm text-green-700">{message}</p>
              </div>
            </motion.div>
          )}

          {status === 'error' && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center gap-3"
            >
              <AlertCircle size={20} className="text-red-600 flex-shrink-0" />
              <div className="text-left">
                <p className="font-semibold text-red-800">Error</p>
                <p className="text-sm text-red-700">{message}</p>
              </div>
            </motion.div>
          )}
        </form>

        <p className={`text-sm mt-6 ${textColor === 'text-gray-900' ? 'text-gray-500' : 'text-blue-200'}`}>
          We respect your privacy. Unsubscribe at any time.
        </p>
      </div>
    </motion.div>
  );
}
