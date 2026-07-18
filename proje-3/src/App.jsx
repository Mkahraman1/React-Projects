import { useState } from "react";
import UrunForm from "./components/UrunForm";
import UrunCard from "./components/UrunCard";

function App() {

 const [urunler ,setUrunler] = useState([]);

 function urunEkle(urunAdi,adet){
   const urun = {
     urunAdi : urunAdi,
     adet : adet,
     alindiMi : false,
   }
    setUrunler(oncekiUrunler => [...oncekiUrunler, urun]);
 }

 function urunleriSil(silinecekIndex){
    const filtrelenmisDizi = urunler.filter((urun,index)=> index!==  silinecekIndex);
    setUrunler(filtrelenmisDizi);
 }

 return(
    <div className="flex flex-col ">
          <UrunForm urunEkle = {urunEkle}/>
          <UrunCard urunSil={urunleriSil} urunler = {urunler} />
    </div>
 )

}

export default App;