import React from 'react'
import Back1 from '../assets/Back1.png'
import Back2 from '../assets/Back2.png'
import Back3 from '../assets/Back3.png'
import Back4 from '../assets/Back4.png'

function Background({heroCount}) {
  
    if(heroCount===0){
        return <img src={Back1} alt="" className='w-[100%] h-[100%] float-left overflow-auto object-cover' />
    }else if(heroCount===1) {
        return <img src={Back2} alt="" className='w-[100%] h-[100%] float-left overflow-auto object-cover' />
    }else if(heroCount===2) {
        return <img src={Back3} alt="" className='w-[100%] h-[100%] float-left overflow-auto object-cover' />
    }else if(heroCount===3) {
        return <img src={Back4} alt="" className='w-[100%] h-[100%] float-left overflow-auto object-cover' />
    }

}

export default Background