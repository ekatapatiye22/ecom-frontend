import React from 'react'
import Logo from '../assets/logo.png'
import { useNavigate } from 'react-router-dom'
import google from '../assets/google.png'
import { IoEyeOutline } from "react-icons/io5";
import { useState } from 'react';
import { IoEyeOffOutline } from "react-icons/io5";
import axios from 'axios';
import { useContext } from 'react';
import { authDataContext } from '../context/AuthContext';
import { confirmPasswordReset, signInWithPopup } from 'firebase/auth';
import { auth, provider } from '../../utils/Firebase.js';
import { userDataContext } from '../context/UserContext.jsx';


function Registration() {

  let [show, setShow] = React.useState(false);

  let {serverUrl, login} = useContext(authDataContext);
  let [name,setName] = useState("");
  let [email,setEmail] = useState("");
  let [password,setPassword] = useState(""); 
  let [error, setError] = useState("");
  let { setUserData } = useContext(userDataContext)


  let navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();  
    try{
      // Note: withCredentials should be { withCredentials: true }
      const result = await axios.post(`${serverUrl}/api/auth/registration`,{
        name,
        email,
        password,
      }, {withCredentials: true}); // Corrected withCredentials syntax
      setUserData(result.data);
      login(); // Call login to set auth state
      navigate("/")

      console.log(result.data);
      
    } 
    // FIX 1: Corrected console.log typo (error instead of err or)
    catch (error){
      setError(error.response.data.message);
    }
  // FIX 2: Closing brace for the handleSignup function
  };


  const googleSignup = async() => {
    try {
      const response = await signInWithPopup(auth, provider);
      let user = response.user 
      let name = user.displayName
      let email = user.email
      
      const result = await axios.post(`${serverUrl}/api/auth/googleregister`,{name,email}, {withCredentials: true}); 
      setUserData(result.data);
      login(); // Call login to set auth state
      navigate("/")
    }
    catch (error) {
      console.log("Google signup failed", error);
    }
  }


  return (
    <div className='w-[100vw] h-[100vh] bg-gradient-to-l from-[#141414] to-[#0c2025] text-[white] flex flex-col items-center justify-start'>
    <div className='w-[100%] h-[80px] flex items-center justify-start px-[30px] gap-[10px] cursor-pointer' onClick={() => navigate('/')}>
    <img className='w-[80px]' src={Logo} alt=''/>   
    <h1 className='text-[22px] font-sans'>
        BuzzleBee
      </h1>  
       </div>
    <div className='w-[100%] h-[100px] flex items-center justify-center flex-col gap-[10px]'>
      <span className='text-[25px] font- font-semibold '>
        Registration Page
      </span>
      <span className='text-[16px]' >
        Welcome to BuzzleBee, please register to continue 
      </span>
    </div>
    <div className='max-w-[600px] w-[90%] h-[500px] bg-[#00000025] border-[1px] border-[#96969635] backdrop-blur-2xl rounded-lg shadow-lg flex items-center justify-center'>
    <form action='' onSubmit={handleSignup} className='w-[90%] h-[90%] flex flex-col items-center justify-start  gap-[20px]'>
      <div className='w-[90%] h-[50px] bg-[#42656cae] rounded-lg flex items-center justify-center gap-[10px] py-[20px] cursor-pointer' onClick={googleSignup}>
      <img className='w-[20px] rounded-full' src={google} alt=""/> Registration with Google
      </div>
      <div className='w-[100%] h-[20px] flex items-center justify-center gap-[10px]'>
        <div className='w-[40%] h-[1px] bg-[#96969635]'></div> OR 
        <div className='w-[40%] h-[1px] bg-[#96969635]'></div>
        </div>
        <div className='w-[90%] h-[400px] flex flex-col items-center justify-centre gap-[15px] relative'>
          <input type='text' className='w-[100%] h-[50px] border-[2px] border-[#96969635] backdrop:blur-sm rounded-lg shadow-lg bg-transparent placeholder-[#ffffffc7] px-[20px] font-semibold'placeholder='Username'required onChange={(e)=>{setName(e.target.value); setError("");}} value={name} ></input>

          <input type='text' className='w-[100%] h-[50px] border-[2px] border-[#96969635] backdrop:blur-sm rounded-lg shadow-lg bg-transparent placeholder-[#ffffffc7] px-[20px] font-semibold'placeholder='Email'required onChange={(e)=>{setEmail(e.target.value); setError("");}} value={email}></input>

          <input type={show?"text":"password"} className='w-[100%] h-[50px] border-[2px] border-[#96969635] backdrop:blur-sm rounded-lg shadow-lg bg-transparent placeholder-[#ffffffc7] px-[20px] font-semibold' placeholder='Password'required onChange={(e)=>{setPassword(e.target.value); setError("");}} value={password }></input>

          <IoEyeOutline className='w-[20px] h-[20px] cursor-pointer absolute right-[5%] top-[145px]' onClick={() => setShow(prev => !prev)} />          {show && <IoEyeOffOutline className='w-[20px] h-[20px] cursor-pointer absolute right-[5%] top-[145px]'onClick={() => setShow(prev => !prev)}/>}



          {error && <p className='text-red-500'>{error}</p>}
          <button type='submit' className='w-[100%] h-[50px] bg-[#6060f5] rounded-lg flex items-center justify-center mt-[20px] text-[17px] font-semibold hover:bg-[#5050e4] duration-300 cursor-pointer'>
          Create Account 
          </button>

          <p className='flex gap-[10px]'> You have an account ?
            <span className='text-[#5555f6cf] text-[17px] font-semibold cursor-pointer hover:underline' onClick={() => navigate('/login')}>
              Login
            </span>
          </p>

        </div>

    </form>
    </div>
    </div>
  )
}


export default Registration