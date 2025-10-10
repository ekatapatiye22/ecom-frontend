import React, { useState, useEffect, useContext } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import CheckoutForm from '../component/CheckoutForm';
import { authDataContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const stripePromise = loadStripe('pk_test_51SFxR0Ro2qA9Oh1MYqY8K6qCYGPeNX2VpW0pGil0cpTU1LkQ03j35zXMp1rf65sP1S9OEbmEPDKjBS8e5USjaqRA00R9aadFmQ');

function Checkout() {
  const { serverUrl, isAuthenticated, loading: authLoading } = useContext(authDataContext);
  const { cart } = useContext(CartContext);
  const [clientSecret, setClientSecret] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const totalPrice = cart.reduce((acc, item) => acc + item.price, 0);
  const amountInCents = Math.round(totalPrice * 100);

  useEffect(() => {
    if (!authLoading) {
      if (!isAuthenticated) {
        navigate('/login');
        return;
      }

      const fetchClientSecret = async () => {
        if (amountInCents <= 0) {
          setError('Cart is empty or total is zero.');
          setLoading(false);
          return;
        }

        try {
          const { data } = await axios.post(serverUrl + '/api/payment/create-payment-intent', {
            amount: amountInCents,
          }, { withCredentials: true });
          setClientSecret(data.clientSecret);
        } catch (err) {
          console.error('Error fetching client secret:', err.response.data);
          setError('Failed to load payment options. Please try again.');
        } finally {
          setLoading(false);
        }
      };
      fetchClientSecret();
    }
  }, [serverUrl, amountInCents, isAuthenticated, navigate, authLoading]);

  return (
    <div className="container mx-auto px-4 py-8 pt-[70px]">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>
      {error && <div className="text-red-500">{error}</div>}
      {loading && <div>Loading payment options...</div>}
      {clientSecret && !loading && (
        <Elements options={{ clientSecret }} stripe={stripePromise}>
          <CheckoutForm />
        </Elements>
      )}
    </div>
  );
}

export default Checkout;