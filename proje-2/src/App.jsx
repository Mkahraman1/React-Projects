import Title from "./components/Title";
import AliskanliklarInput from "./components/AliskanliklarInput";
import AliskanlikCard from "./components/AliskanlikCard";
import { useState } from "react";

function App() {


   const [aliskanliklarListesi, setAliskanliklarListesi] = useState([]);
   

   function aliskanlikGetir(aliskanlikAd) {
      const yeniAliskanlik = {
         aliskanlikAd: aliskanlikAd
      }
      setAliskanliklarListesi([...aliskanliklarListesi, yeniAliskanlik]);
   }



   return (
      <div>
         <Title />
         <AliskanliklarInput aliskanlikGetir={aliskanlikGetir} />
         <AliskanlikCard aliskanliklarListesi={aliskanliklarListesi}/>
      </div>
   )

}

export default App;