import React, { useContext, useState, useRef, useEffect } from 'react';
import logo from '../assets/logo.png';
import { IoSearch, IoHomeSharp } from "react-icons/io5";
import { FaUser } from "react-icons/fa";
import { HiMiniShoppingCart } from "react-icons/hi2";
import { BsCollection } from "react-icons/bs";

import { userDataContext } from '../context/UserContext';
import { useNavigate } from 'react-router-dom';
import { authDataContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';
import axios from 'axios';

function Nav() {
  const { userData, setUserData } = useContext(userDataContext);
  const { cart, setCart } = useContext(CartContext);
  const { serverUrl, logout } = useContext(authDataContext);

  const [showSearch, setShowSearch] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [showProfile, setShowProfile] = useState(false);

  const navigate = useNavigate();
  const profileIconContainerRef = useRef(null);
  const profileDropdownRef = useRef(null);
  const searchContainerRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        showProfile &&
        profileDropdownRef.current &&
        !profileDropdownRef.current.contains(event.target) &&
        profileIconContainerRef.current &&
        !profileIconContainerRef.current.contains(event.target)
      ) {
        setShowProfile(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showProfile]);

    const handleLogout = async () => {
      try {
        await axios.get (serverUrl + "/api/auth/logout", {withCredentials:true })
        logout();
        setUserData(null)
        setCart([]) // Clear the cart
        navigate('/');
      } catch (error) {
        console.log(error)
      }
      
    }

  const handleSearch = (e) => {
    if (e.key === 'Enter' && searchTerm.trim() !== '') {
      navigate(`/collections?q=${searchTerm}`);
      setShowSearch(false);
      setSearchTerm('');
    }
  };

  return (
    <div className='w-full h-[70px] bg-[#ecfafaec] fixed top-0 z-10 shadow-md shadow-black flex items-center justify-between px-[30px]'>
      
      {/* Logo - Added onClick handler here */}
      <div 
        className='flex items-center gap-[10px] cursor-pointer' 
        onClick={() => navigate('/')} // Redirects to home page
      >
        <img
          src={logo}
          alt="BuzzleBee Logo"
          className='w-[60px] h-[60px] object-contain rounded-lg p-2 bg-gray-100 shadow-xl transform transition duration-200 hover:scale-[1.02]'
        />
        <h1 className='text-[25px] text-black font-sans font-semibold'>BuzzleBee</h1>
      </div>

      {/* Center Menu */}
      <div className='hidden md:flex gap-[12px]'>
        <button
          className='text-[15px] bg-[#000000c9] py-[10px] px-[15px] rounded-2xl hover:bg-slate-500 text-white'
          onClick={() => navigate('/')}
        >
          HOME
        </button>
        <button
          className='text-[15px] bg-[#000000c9] py-[10px] px-[15px] rounded-2xl hover:bg-slate-500 text-white'
          onClick={() => navigate('/collections')}
        >
          COLLECTIONS
        </button>
      </div>

      {/* Right Icons */}
      <div className='flex items-center gap-[20px]'>
        {/* Search */}
        <div
          className='relative flex items-center'
          ref={searchContainerRef}
          onMouseEnter={() => setShowSearch(true)}
          onMouseLeave={() => setShowSearch(false)}
        >
          {/* Search Input Container */}
          <div
            className={`flex items-center bg-[#233533] rounded-[30px] transition-all duration-300 ease-in-out h-[40px] ${showSearch ? 'w-64 pl-4 pr-10' : 'w-10'}`}
          >
            <input
              type="text"
              placeholder="Search here..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={handleSearch}
              className={`bg-transparent text-white placeholder-white outline-none w-full transition-opacity duration-300 ${showSearch ? 'opacity-100' : 'opacity-0'}`}
            />
          </div>

          {/* Corrected Search Icon Positioning */}
          <IoSearch 
            className={`absolute w-[25px] h-[25px] text-white cursor-pointer transition-all duration-300 ${
              showSearch 
                ? 'right-2' // Position to the right when expanded
                : 'left-1/2 -translate-x-1/2' // Center it when collapsed
            }`} 
          />
        </div>

        {/* User */}
        <div ref={profileIconContainerRef}>
          {!userData ? (
            <FaUser
              className='w-[30px] h-[30px] text-[#000] cursor-pointer'
              onClick={() => setShowProfile(prev => !prev)}
            />
          ) : (
            <div
              className='w-[30px] h-[30px] bg-[#080808] text-white rounded-full flex items-center justify-center cursor-pointer'
              onClick={() => setShowProfile(prev => !prev)}
            >
              {userData?.name?.slice(0, 1)}
            </div>
          )}
        </div>

        {/* Cart */}
        <div className='relative cursor-pointer' onClick={() => navigate('/cart')}>
          <HiMiniShoppingCart className='w-[30px] h-[30px] text-[#000]' />
          {cart.length > 0 && (
            <span className='absolute -top-2 -right-2 w-[18px] h-[18px] flex items-center justify-center bg-red-500 text-white rounded-full text-[9px]'>
              {cart.length}
            </span>
          )}
        </div>
      </div>

      {/* Profile Dropdown */}
      {showProfile && (
        <div
          ref={profileDropdownRef}
          className='absolute top-[70px] right-[30px] w-[220px] bg-[#000000d7] border border-[#aaa9a9] rounded-[10px] z-10'
        >
          <ul className='flex flex-col py-[10px] text-white text-[17px]'>
            {userData && <li className='px-[15px] py-[10px] font-semibold'>{userData.name}</li>}
            {!userData && (
              <li
                className='px-[15px] py-[10px] hover:bg-[#2f2f2f] cursor-pointer'
                onClick={() => { navigate('/login'); setShowProfile(false); }}
              >
                Login
              </li>
            )}
            {userData && (
              <>
                <li
                  className='px-[15px] py-[10px] hover:bg-[#2f2f2f] cursor-pointer'
                  onClick={() => { navigate('/orders'); setShowProfile(false); }}
                >
                  Orders
                </li>
                <li
                  className='px-[15px] py-[10px] hover:bg-[#2f2f2f] cursor-pointer'
                  onClick={() => { handleLogout(); setShowProfile(false); }}
                >
                  Logout
                </li>
              </>
            )}
          </ul>
        </div>
      )}

      {/* Mobile Bottom Menu */}
      <div className='w-full h-[90px] flex items-center justify-around px-[20px] fixed bottom-0 left-0 bg-[#191818] md:hidden text-[12px]'>
        <button className='flex flex-col items-center text-white gap-[2px]' onClick={() => navigate('/')}>
          <IoHomeSharp className='w-[25px] h-[25px]' /> Home
        </button>
        <button className='flex flex-col items-center text-white gap-[2px]' onClick={() => navigate('/collections')}>
          <BsCollection className='w-[25px] h-[25px]' /> Collections
        </button>
        <button className='relative flex flex-col items-center text-white gap-[2px]' onClick={() => navigate('/cart')}>
          <HiMiniShoppingCart className='w-[25px] h-[25px]' />
          {cart.length > 0 && (
            <span className='absolute -top-1 -right-1 w-[18px] h-[18px] flex items-center justify-center bg-red-500 text-white rounded-full text-[9px]'>
              {cart.length}
            </span>
          )}
          Cart
        </button>
      </div>
    </div>
  );
}

export default Nav;