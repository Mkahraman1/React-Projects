import { useState } from "react";
import Notlar from "./components/Notlar";
import NotlarCard from "./components/NotlarCard";

function App() {
  const [notlarListesi, setNotlarListesi] = useState([]);

  function notlariSilme(index) {
    const yeniListe = notlarListesi.filter((not, i) => {
      return i !== index;
    })
    setNotlarListesi(yeniListe);
  }

  function bilgileriGetir(baslikBilgi, yaziBilgi) {
    const yeniNot = {
      baslik: baslikBilgi,
      yazi: yaziBilgi,
    };

    setNotlarListesi((oncekiNotlar) => [
      ...oncekiNotlar,
      yeniNot,
    ]);
  }

  return (
    <div>
      <Notlar notlar={bilgileriGetir} />
      <NotlarCard notlariSilme={notlariSilme} notlarListesi={notlarListesi} />
    </div>
  );
}

export default App;