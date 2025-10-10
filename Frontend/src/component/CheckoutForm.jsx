import React, { useState, useContext } from 'react';
import { PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { CartContext } from '../context/CartContext';
import { authDataContext } from '../context/AuthContext';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import logo from '../assets/logo.png';

function CheckoutForm() {
  const stripe = useStripe();
  const elements = useElements();
  const { cart, setCart } = useContext(CartContext);
  const { serverUrl } = useContext(authDataContext);
  const [error, setError] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [succeeded, setSucceeded] = useState(false);
  const navigate = useNavigate();

  const totalPrice = cart.reduce((acc, item) => acc + item.price, 0);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setProcessing(true);

    const { error: stripeError, paymentIntent } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        // return_url: window.location.origin + '/order-complete', // Removed
      },
      redirect: 'if_required',
    });

    if (stripeError) {
      setError(`Payment failed: ${stripeError.message}`);
      setProcessing(false);
    } else if (paymentIntent && paymentIntent.status === 'succeeded') {
      setError(null);
      setProcessing(false);
      setSucceeded(true);

      // Create order after successful payment
      try {
        const orderData = {
          paymentIntentId: paymentIntent.id,
          totalAmount: totalPrice,
          items: cart.map(item => ({
            productId: item._id,
            name: item.name,
            price: item.price,
            quantity: item.quantity,
            image: item.image || logo,
          })),
        };
        await axios.post(serverUrl + '/api/orders', orderData, { withCredentials: true });
        console.log('Order created successfully!');
      } catch (orderError) {
        console.error('Error creating order:', orderError);
        setError('Payment succeeded, but failed to create order. Please contact support.');
      }

      // Clear cart after order creation
      setCart([]);
      try {
        await axios.post(serverUrl + '/api/user/clearcart', {}, { withCredentials: true });
      } catch (clearCartError) {
        console.error('Error clearing cart:', clearCartError);
      }

      // Explicitly navigate to the order complete page
      navigate('/order-complete');

    } else {
      setError('Payment state is not final. Please check your order status.');
      setProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <PaymentElement
          options={{
              layout: "tabs",
              // paymentMethodTypes: ['card'] // Removed unrecognized parameter
          }}
      />

      <button disabled={processing || succeeded || !stripe || !elements}
              className="bg-blue-500 text-white px-4 py-2 rounded-lg mt-4">
        {processing ? 'Processing...' : `Pay ₹${totalPrice.toFixed(2)}`}
      </button>
      {error && <div>{error}</div>}
      {succeeded && <div>Payment succeeded!</div>}
    </form>
  );
}


export default CheckoutForm;


