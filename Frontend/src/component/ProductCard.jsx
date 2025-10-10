import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { motion } from 'framer-motion';

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

function ProductCard({ product }) {
  const { addToCart, incrementQuantity, decrementQuantity, getCartItemQuantity } = useContext(CartContext);
  const quantity = getCartItemQuantity(product._id);

  return (
    <motion.div 
      className="border rounded-lg p-4 shadow-lg"
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      <img src={product.image} alt={product.name} className="w-full h-48 object-contain mb-4 transform hover:scale-105 transition-transform duration-300" />
      <h2 className="text-xl font-bold mb-2">{product.name}</h2>
      <p className="text-gray-700 mb-4">{product.description}</p>
      <div className="flex items-center justify-between">
        <span className="text-2xl font-bold">${product.price}</span>
        {quantity === 0 ? (
          <button 
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-300"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
        ) : (
          <div className="flex items-center space-x-2">
            <button 
              className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-700 transition duration-300"
              onClick={() => decrementQuantity(product._id)}
            >
              -
            </button>
            <span className="text-xl font-bold">{quantity}</span>
            <button 
              className="bg-green-500 text-white px-3 py-1 rounded-lg hover:bg-green-700 transition duration-300"
              onClick={() => incrementQuantity(product._id)}
            >
              +
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default ProductCard;
