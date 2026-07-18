function NotlarCard({ notlarListesi ,notlariSilme }) {
    return (
        <div>
            {notlarListesi.map((not, index) => (
                <div key={index}>
                    <h3>{not.baslik}</h3>
                    <p>{not.yazi}</p>
                    <button onClick={()=> notlariSilme(index)} className="bg-red-600 p-2 text-black text-sm">Sil</button>
                </div>
            ))}
        </div>
    )
}

export default NotlarCard
