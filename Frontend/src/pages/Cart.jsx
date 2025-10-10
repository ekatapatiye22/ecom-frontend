import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

function Cart() {
  const { cart, incrementQuantity, decrementQuantity } = useContext(CartContext);
  const navigate = useNavigate();

  const totalPrice = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <div className="container mx-auto px-4 py-8 pt-[70px]">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div>
          <div className="grid grid-cols-1 gap-4">
            {cart.map(item => (
              <div key={item._id} className="flex items-center justify-between border-b pb-4">
                <div className="flex items-center">
                  <img src={item.image} alt={item.name} className="w-24 h-24 object-cover mr-4" />
                  <div>
                    <h2 className="text-xl font-bold">{item.name}</h2>
                    <p className="text-gray-700">{item.description}</p>
                    <div className="flex items-center space-x-2 mt-2">
                      <button 
                        className="bg-red-500 text-white px-2 py-0.5 rounded-lg hover:bg-red-700 transition duration-300"
                        onClick={() => decrementQuantity(item._id)}
                      >
                        -
                      </button>
                      <span className="text-lg font-bold">{item.quantity}</span>
                      <button 
                        className="bg-green-500 text-white px-2 py-0.5 rounded-lg hover:bg-green-700 transition duration-300"
                        onClick={() => incrementQuantity(item._id)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
                <span className="text-2xl font-bold">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="mt-8 flex justify-end items-center">
            <span className="text-2xl font-bold">Total: ${totalPrice.toFixed(2)}</span>
            <button 
              className="bg-green-500 text-white px-8 py-4 rounded-lg ml-4"
              onClick={() => navigate('/checkout')}
            >
              Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
