import React from 'react'
import { useState } from 'react';

function AliskanliklarInput({aliskanlikGetir}) {

  const [aliskanlikAdi ,setAliskanlikAdi] = useState("");

  function handleClick(){
    aliskanlikGetir(aliskanlikAdi);
    setAliskanlikAdi("");
  }

  return (
    <div>
      <div className='flex justify-center'>
        <div className='mt-5 border-2 border-gray-400 w-200 flex flex-col items-center h-40'>
          <input value={aliskanlikAdi} onChange={(e)=>setAliskanlikAdi(e.target.value)} placeholder='Aliskanlik Adi...' className='w-7/10 border-2 border-gray-400 rounded-lg mt-4 mb-8' type="text" />
            <button onClick={handleClick} className='bg-green-500 rounded-lg w-40 h-10 font-semibold text-center cursor-pointer'>Ekle</button>         
        </div>
      </div>
    </div>
  )
}

export default AliskanliklarInput;
