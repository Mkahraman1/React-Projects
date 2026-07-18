import React from "react";

function UrunCard({ urunler,urunSil }) {

  return (
    <div className="mt-10 flex flex-wrap justify-center gap-6">
      {urunler.map((urun, index) => (
        <div
          key={index}
          className="w-72 rounded-2xl bg-white shadow-lg border border-gray-200 p-5 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
        >
          <div className="mb-4">
            <h2 className="text-2xl font-bold text-gray-800">
              {urun.urunAdi}
            </h2>
            <p className="mt-2 text-gray-600">
              Adet: <span className="font-semibold">{urun.adet}</span>
            </p>
          </div>

          <div className="flex items-center justify-between border-t pt-4">
            <span className="text-sm font-medium text-gray-700">
              {urun.alindiMi ? "✅ Alindi" : "🛒 Alınmadı"}
            </span>

            <div className="flex gap-2">
              <button className="rounded-lg bg-green-500 px-3 py-2 text-sm font-medium text-white hover:bg-green-600 transition">
                Alındı
              </button>

              <button onClick={()=> urunSil(index)} className="rounded-lg bg-red-500 px-3 py-2 text-sm font-medium text-white hover:bg-red-600 transition">
                Sil
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default UrunCard;