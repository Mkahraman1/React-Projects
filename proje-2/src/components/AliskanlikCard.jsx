import React from 'react'
import { useState } from 'react'

function AliskanlikCard({aliskanliklarListesi}) {
    const [count , setCount] = useState(0);
    
    function arttir(){
        setCount(count+1);
    }
    function sifirla(){
        setCount(0);
    }

  return (
    
      <div className='mt-15 flex flex-wrap justify-center gap-4'>
        {aliskanliklarListesi.map((aliskanlik,index)=>(
            <div className='flex flex-col gap-15 justify-around items-center border-2 w-50 h-70 text-center' key={index}>
                <div>{aliskanlik.aliskanlikAd}</div>
                <div className='flex flex-wrap justify-center items-center gap-5'>
                    <button className='bg-green-400 rounded-lg p-1 font-semibold'onClick={arttir}>+1 ekle</button>
                    <div className='font-semibold'>{count}</div>
                    <button className='bg-red-400 rounded-lg p-1 font-semibold' onClick={sifirla}>Sifirla</button>
                </div>
            </div>
        ))}
      </div>
  )
}

export default AliskanlikCard