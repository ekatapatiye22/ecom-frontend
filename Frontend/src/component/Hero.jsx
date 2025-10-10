import React from 'react';
import { FaCircle } from "react-icons/fa";
import { motion } from 'framer-motion';

const textVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

function Hero({heroData, heroCount, setHeroCount}) {
  return (
    <div className='w-full h-full absolute top-0 left-0'>
        <motion.div 
          key={heroData.text1} 
          className='absolute top-1/4 left-24 w-1/3 text-[#88d9ee] text-4xl md:text-5xl lg:text-6xl font-extrabold'
          variants={textVariants}
          initial="hidden"
          animate="visible"
        >
            <p>{heroData.text1}</p>
            <p className="text-gray-400 mt-2">{heroData.text2}</p>
        </motion.div>
      
        <div className='absolute bottom-1/4 left-24 flex items-center gap-[10px]'>
            <FaCircle className={`w-[14px] ${heroCount===0 ? "fill-orange-400": "fill-white"}`} onClick={()=>setHeroCount(0)}/>
            <FaCircle className={`w-[14px] ${heroCount===1 ? "fill-orange-400": "fill-white"}`} onClick={()=>setHeroCount(1)} />
            <FaCircle className={`w-[14px] ${heroCount===2 ? "fill-orange-400": "fill-white"}`} onClick={()=>setHeroCount(2)} />
            <FaCircle className={`w-[14px] ${heroCount===3 ? "fill-orange-400": "fill-white"}`} onClick={()=>setHeroCount(3)} />
        </div>
    </div>
  )
}

export default Hero