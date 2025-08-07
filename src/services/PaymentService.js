import { loadStripe } from '@stripe/stripe-js';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

class PaymentService {
  static async createPaymentIntent(amount, organizationId) {
    try {
      const response = await fetch('https://kindnesshome-backend.onrender.com/api/payments/create-intent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify({
          amount,
          organizationId,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to create payment intent');
      }

      const data = await response.json();
      return data.clientSecret;
    } catch (error) {
      console.error('Payment intent creation failed:', error);
      throw error;
    }
  }

  static async processPayment(clientSecret, paymentMethod) {
    try {
      const stripe = await stripePromise;
      const { paymentIntent, error } = await stripe.confirmCardPayment(clientSecret, {
        payment_method: paymentMethod,
      });

      if (error) {
        throw error;
      }

      return paymentIntent;
    } catch (error) {
      console.error('Payment processing failed:', error);
      throw error;
    }
  }

  static async getDonationHistory() {
    try {
      const response = await fetch('https://kindnesshome-backend.onrender.com/api/payments/history', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
      });

      if (!response.ok) {
        throw new Error('Failed to fetch donation history');
      }

      return await response.json();
    } catch (error) {
      console.error('Failed to fetch donation history:', error);
      throw error;
    }
  }

  static async savePaymentMethod(paymentMethod) {
    try {
      const response = await fetch('https://kindnesshome-backend.onrender.com/api/payments/methods', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify({ paymentMethod }),
      });

      if (!response.ok) {
        throw new Error('Failed to save payment method');
      }

      return await response.json();
    } catch (error) {
      console.error('Failed to save payment method:', error);
      throw error;
    }
  }

  static async getPaymentMethods() {
    try {
      const response = await fetch('https://kindnesshome-backend.onrender.com/api/payments/methods', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
      });

      if (!response.ok) {
        throw new Error('Failed to fetch payment methods');
      }

      return await response.json();
    } catch (error) {
      console.error('Failed to fetch payment methods:', error);
      throw error;
    }
  }
}
