import React from "react";

const sudProducts = [
  { id: 1, name: "Süd", price: 1.8, img:"https://www.foodinfo.az/uploads/photos/original/2024/3/190940533066054a519a16e.jpg"  },
  { id: 2, name: "Pendirlər", price: 4.5, img: "https://imageproxy.wolt.com/menu/menu-images/645b4c34a3b96109282b3bab/c9ea4d9a-ef11-11ed-8bc2-668575e409bd_24.jpg" },
  { id: 3, name: "Kəsmik", price: 3.0, img: "https://arazmarket.az/_next/image?url=https%3A%2F%2Fb7x9kq.arazmarket.az%2Fstorage%2Fproducts%2F1000014064.png&w=3840&q=75"  },
  { id: 4, name: "Yağ", price: 5.0, img: "https://sonxeber.az/uploads/yag-kere-liderxeber.jpg" },
];

const SudMehsullari = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      <section className="bg-green-600 text-white py-16 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold">Süd Məhsulları</h1>
        <p className="mt-2 text-lg">Təzə və keyfiyyətli süd məhsulları</p>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
          {sudProducts.map((item) => (
            <div  key={item.id} className="bg-white rounded-2xl shadow hover:shadow-2xl transition overflow-hidden relative">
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

export default SudMehsullari;