import { useState } from "react"

function Notlar({ notlar }) {
    const [baslik, setBaslik] = useState("");
    const [yazi, setYazi] = useState("");

    function handleChange() {
        notlar(baslik, yazi);
        setBaslik("");
        setYazi("");
    }

    return (
        <div>
            <input placeholder="Baslik gir" onChange={(e) => setBaslik(e.target.value)} value={baslik} type="text" />
            <input placeholder="yazi gir" onChange={(e) => setYazi(e.target.value)} value={yazi} type="text" />
            <button onClick={handleChange}>Ekle</button>
        </div>
    )
}

export default Notlar
