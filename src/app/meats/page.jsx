import React from "react";

const etProducts = [
  { id: 1, name: "Mal Əti", price: 12.0, img: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f" },
  { id: 2, name: "Toyuq Əti", price: 8.0, img: "https://metbuat.az/images/metbuat/images_p/1435334.jpg" },
  { id: 3, name: "Donuz Əti", price: 10.0, img: "https://analizmarketi.com.tr/image/catalog/gida-genel/svinina-pri-grudnom-vskarmlivanii.jpg" },
  { id: 4, name: "Balıq Əti", price: 15.0, img: "https://www.bakupost.az/uploads/images/2023-04-27-10-54-39IJs2edh77FYQdYvp6mzh_file.jpg" },
];

const EtMehsullari = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      <section className="bg-green-600 text-white py-16 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold">Ət Məhsulları</h1>
        <p className="mt-2 text-lg">Təzə və keyfiyyətli ət məhsulları</p>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
          {etProducts.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl shadow hover:shadow-2xl transition overflow-hidden relative">
              <img src={item.img} alt={item.name} className="h-48 w-full object-cover" />
              <div className="p-5 text-center">
                <h3 className="font-semibold text-lg mb-2">{item.name}</h3>
                <p className="text-green-600 font-bold">{item.price} ₼</p>
                <button className="bg-green-600 text-white px-5 py-2 rounded-full mt-3 hover:bg-green-700 transition">
                  Səbətə əlavə et 
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default EtMehsullari;