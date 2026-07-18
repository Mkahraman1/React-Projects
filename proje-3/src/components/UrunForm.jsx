import React from 'react'
import { useState } from 'react'

function UrunForm({urunEkle}) {
    const [urunAdi, setUrunAdi] = useState("");
    const [adet, setAdet] = useState("");

    function handleClick(){
      if(urunAdi == "" && adet == ""){
        alert("deger giriniz");
      }
      else{
      urunEkle(urunAdi,adet);
      setUrunAdi("");
      setAdet("");
      }
    }

    return (
       <div className='flex justify-center'>
         <div className='m-2 p-4 border-2 border-black w-150 h-50 flex flex-col  items-center gap-8'>
            <div>
                <div className='font-bold text-lg'>Yeni Urun Ekle</div>
            </div>
            <div className='flex flex-row gap-5'>
                <input className='border-2 rounded-md' placeholder='Urun Adi giriniz...' value={urunAdi} onChange={(e) => setUrunAdi(e.target.value)} type="text" />
                <input className='border-2 rounded-md' placeholder='Fiyat giriniz...' value={adet} onChange={(e) => setAdet(e.target.value)} type="text" />
            </div>
            <div>
                <button onClick={handleClick} className='bg-green-300 w-30 h-10 rounded-lg text-lg font-semibold'>Ekle</button>
            </div>
        </div>
       </div>
    )
}

export default UrunForm
