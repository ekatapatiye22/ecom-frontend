import React, { useState, useEffect, useContext } from 'react';
import ProductCard from '../component/ProductCard';
import { authDataContext } from '../context/AuthContext';
import axios from 'axios';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

function Collections() {
  const [products, setProducts] = useState([]);
  const { serverUrl } = useContext(authDataContext);
  const location = useLocation();
  const searchQuery = new URLSearchParams(location.search).get('q');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        let url = serverUrl + '/api/products';
        if (searchQuery) {
          url = serverUrl + `/api/products/search?q=${searchQuery}`;
        }
        const response = await axios.get(url);
        setProducts(response.data);
      } catch (error) {
        console.error('Error fetching products:', error);
      }
    };

    fetchProducts();
  }, [serverUrl, searchQuery]);

  return (
    <div className="container mx-auto px-4 py-8 pt-[70px]">
      <h1 className="text-3xl font-bold mb-8">Collections</h1>
      <motion.div 
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {products.map(product => (
          <ProductCard key={product._id} product={product} />
        ))}
      </motion.div>
    </div>
  );
}

export default Collections;
