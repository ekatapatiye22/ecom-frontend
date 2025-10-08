import React, { useContext, useState } from 'react'
import logo from '../assets/logo.png'
import { IoSearchCircleOutline } from "react-icons/io5";
import { FaUser } from "react-icons/fa";
import { HiMiniShoppingCart } from "react-icons/hi2";
import { userDataContext } from '../context/UserContext';
import { IoSearchCircleSharp } from "react-icons/io5";
import { useNavigate } from 'react-router-dom';
import { authDataContext } from '../context/AuthContext';
import axios from 'axios';
import { IoHomeSharp } from "react-icons/io5";
import { BsCollection } from "react-icons/bs";
import { BiSolidContact } from "react-icons/bi";


function Nav() {

  let {getCurrentUser, userData} = useContext(userDataContext)

  let {serverUrl} = useContext(authDataContext)

  let[showSearch, setShowSearch] = useState(false)

    let[showProfile, setShowProfile] = useState(false)

    let navigate = useNavigate()


    const handleLogout = async () => {
      try {
        const result = await axios.get (serverUrl + "/api/auth/logout", {withCredentials:true })
        console.log(result.data)
        getCurrentUser()
      } catch (error) {
        console.log(error)
      }
      
    }


  return (
    <div className='w-[100vw] h-[70px] bg-[#ecfafaec] z-10 fixed top-0 flex items-center justify-between px-[30px] shadow-md shadow-black '>
      
      <div className='w-[18%] flex items-center justify-start gap-[10px]'>
    <img 
        src={logo} 
        alt="BuzzleBee Logo" 
        className='w-[60px] h-[60px] object-contain rounded-lg p-2 bg-gray-100 shadow-xl 
                   transform transition duration-200 hover:scale-[1.02]' 
    />
    <h1 className='text-[25px] text-black font-sans font-semibold'> 
        BuzzleBee 
    </h1>
</div>
      <div className='w-[65%] hidden md:flex justify-center'>
        <ul className='flex items-center justify-center gap-[12px] text-white'>
          <li className='text-[15px] hover:bg-slate-500 cursor-pointer bg-[#000000c9] py-[10px] px-[15px] rounded-2xl'>HOME</li>
          <li className='text-[15px] hover:bg-slate-500 cursor-pointer bg-[#000000c9] py-[10px] px-[15px] rounded-2xl'>COLLECTIONS</li>
          <li className='text-[15px] hover:bg-slate-500 cursor-pointer bg-[#000000c9] py-[10px] px-[15px] rounded-2xl'>ABOUT</li>
          <li className='text-[15px] hover:bg-slate-500 cursor-pointer bg-[#000000c9] py-[10px] px-[15px] rounded-2xl'>CONTACT</li>
        </ul>

      </div>

     <div className='w-[17%] flex items-center justify-end gap-[20px]'>
      { !showSearch && <IoSearchCircleOutline className='w-[38px] h-[38px] text-[#000000] cursor-pointer' onClick={()=>setShowSearch(prev=>!prev)}/>}
      { showSearch && <IoSearchCircleSharp className='w-[38px] h-[38px] text-[#000000] cursor-pointer' onClick={()=>setShowSearch(prev=>!prev)}/>}

   
    {!userData &&  <FaUser className='w-[30px] h-[30px] text-[#000000] cursor-pointer' onClick={()=>setShowProfile(prev=>!prev )}/>}

    {userData && <div className='w-[30px] h-[30px] bg-[#080808] text-[white] rounded-full flex items-center justify-center cursor-pointer' onClick={()=>setShowProfile(prev=>!prev )}>{userData?.name?.slice(0,1)}</div>}
    
   
    <div className='relative cursor-pointer'> 
        <HiMiniShoppingCart className='w-[30px] h-[30px] text-[#000000] hidden md:block'/>
        
        
        <p className='absolute w-[18px] h-[18px] justify-center items-center 
                      bg-black text-white rounded-full text-[9px] 
                      top-[-8px] right-[-10px]  hidden md:flex'> 
            10
        </p>
    </div>
</div>
    
   {showSearch && <div className='w-[100%] h-[80px] bg-[#d8f6f9dd] absolute top-[100%] left-[0] right-[0] flex items-center justify-center'>

    <input type="text" className='w-[50%] h-[60%] bg-[#233533] rounded-[30px] px-[50px] placeholder:text-white text-[white] text-[18px]' placeholder='Search here.'/>
    
    </div>}

   { showProfile && <div className='absolute w-[220px] h-[150px] bg-[#000000d7] top-[110%] right-[4%] border-[1px] border-[#aaa9a9] rounded-[10px] z-10 '>

      <ul className='w-[100%] h-[100%] flex items-start justify-around flex-col text-[17px] py-[10px] text-[white] '>

        {!userData && <li className='w-[100%] hover:bg-[#2f2f2f] px-[15px] py-[10px] cursor-pointer' onClick={()=>{
          navigate("/login"); setShowProfile(false)
        }}>Login</li>}
        <li className='w-[100%] hover:bg-[#2f2f2f] px-[15px] py-[10px] cursor-pointer'>Orders</li>
        <li className='w-[100%] hover:bg-[#2f2f2f] px-[15px] py-[10px] cursor-pointer'>About</li>
        {userData && <li className='w-[100%] hover:bg-[#2f2f2f] px-[15px] py-[10px] cursor-pointer'onClick={()=>{handleLogout();setShowProfile(false) }}> Logout </li>}

      </ul>

    </div>}

    <div className='w-[100vw] h-[90px] flex items-center justify-between px-[20px] fixed bottom-[0] left-[0] bg-[#191818] md:hidden text-[12px]'>

        <button className='text-[white] flex items-center justify-center flex-col gap-[2px]'><IoHomeSharp className='w-[25px] h-[25px] text-[white] md:hidden' />
          Home
        </button>

        <button className='text-[white] flex items-center justify-center flex-col gap-[2px]'><BsCollection className='w-[25px] h-[25px] text-[white] md:hidden'/>
           Collections
        </button>

        <button className='text-[white] flex items-center justify-center flex-col gap-[2px]'><BiSolidContact className='w-[25px] h-[25px] text-[white] md:hidden'/>
           Contact
        </button>

        <button className='text-[white] flex items-center justify-center flex-col gap-[2px]'><HiMiniShoppingCart className='w-[25px] h-[25px] text-[white] md:hidden' />
           Cart
        </button> 



    </div>

    </div>
  )
}

export default Nav