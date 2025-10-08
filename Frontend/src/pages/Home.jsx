import Background from '../component/Background'
import Hero from '../component/Hero'
import React, { useEffect, useState } from 'react'

function Home() {

  let heroData=[
    {text1:"Discover the Best of Bold Fashion",text2:"Limited Time Only!"},
    {text1: "30% OFF Limited Offer", text2: "Style that"},
    {text1:"Explore our Best Collection",text2:"Shop Now!"},
    {text1:"Choose you Perfect Fashion Fit",text2:"Now on Sale!"}
  ]

   const [heroCount,setHeroCount] = useState(0)

   useEffect(()=>{
    const interval = setInterval(()=>{
      setHeroCount(prevCount => (prevCount === 3 ? 0 : prevCount + 1))
    },3000)
    return ()=> clearInterval(interval) 
   }, [])

  return (
    <div className='overflow-x-hidden relative top-[70px]'>
      <div className= 'w-screen h-[calc(100vh-70px)] bg-gradient-to-l from-[#141414] to-[#0c2025]'>
       <Background heroCount={heroCount}/>
       <Hero
       heroCount={heroCount} 
       setHeroCount={setHeroCount}
       heroData={heroData[heroCount ]}/>

      </div>
    </div>
  )
}

export default Home