import React from "react";

const terevezlerProducts = [
  { id: 1, name: "Pomidor", price: 3.2, img: "https://images.unsplash.com/photo-1582284540020-8acbe03f4924" },
  { id: 2, name: "Kələm", price: 2.0, img: "https://www.ussatnews.com/storage/posts/41/original-15f7f4f514a41e.jpeg" },
  { id: 3, name: "Biber", price: 2.5, img: "https://www.zengardentr.com/shop/ir/87/myassets/products/427/sivri-biber-tohumu-1.jpg?revision=1752490541" },
  { id: 4, name: "Kök", price: 4.0, img: "https://lent.az/storage/news/2024/march/09/big/65eca9a67e71e65eca9a67e71f171000874265eca9a67e71c65eca9a67e71d.jpg" },
];

const Terevezler = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      <section className="bg-green-600 text-white py-16 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold">Tərəvəzlər</h1>
        <p className="mt-2 text-lg">Təzə və keyfiyyətli tərəvəzlər</p>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
          {terevezlerProducts.map((item) => (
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

export default Terevezler;