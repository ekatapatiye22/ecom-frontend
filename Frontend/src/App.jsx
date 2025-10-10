import React, { useContext } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Login from './pages/Login.jsx';
import Registration from './pages/Registration.jsx';
import Nav from './component/Nav.jsx';
import { userDataContext } from './context/UserContext.jsx';
import Collections from './pages/Collections.jsx';
import Cart from './pages/Cart.jsx';
import Checkout from './pages/Checkout.jsx';
import Orders from './pages/Orders.jsx';
import OrderComplete from './pages/OrderComplete.jsx';
import { AnimatePresence, motion } from 'framer-motion';

const pageVariants = {
  initial: {
    opacity: 0,
  },
  in: {
    opacity: 1,
  },
  out: {
    opacity: 0,
  },
};

function App() {
  const { userData } = useContext(userDataContext);
  const location = useLocation();

  const showNav = !['/login', '/signup'].includes(location.pathname);
  
  return (
    <div className="app-container">
      {showNav && <Nav />}
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<motion.div initial="initial" animate="in" exit="out" variants={pageVariants}><Home /></motion.div>} />
          <Route path="/login" element={<motion.div initial="initial" animate="in" exit="out" variants={pageVariants}><Login /></motion.div>} />
          <Route path="/signup" element={<motion.div initial="initial" animate="in" exit="out" variants={pageVariants}><Registration /></motion.div>} />
          <Route path="/collections" element={<motion.div initial="initial" animate="in" exit="out" variants={pageVariants}><Collections /></motion.div>} />
          <Route path="/cart" element={<motion.div initial="initial" animate="in" exit="out" variants={pageVariants}><Cart /></motion.div>} />
          <Route path="/checkout" element={<motion.div initial="initial" animate="in" exit="out" variants={pageVariants}><Checkout /></motion.div>} />
          <Route path="/orders" element={<motion.div initial="initial" animate="in" exit="out" variants={pageVariants}><Orders /></motion.div>} />
          <Route path="/order-complete" element={<motion.div initial="initial" animate="in" exit="out" variants={pageVariants}><OrderComplete /></motion.div>} />
          <Route path="*" element={<h1>404 Not Found</h1>} />
        </Routes>
      </AnimatePresence>
    </div>
  );
}

export default App;