import React from "react";

const saleProducts = [
  {
    id: 1,
    name: "Təzə Alma",
    oldPrice: 3.50,
    newPrice: 2.50,
    discount: 30,
    img: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce",
  },
  {
    id: 2,
    name: "Pomidor",
    oldPrice: 4.00,
    newPrice: 3.20,
    discount: 20,
    img: "https://images.unsplash.com/photo-1582284540020-8acbe03f4924",
  },
  {
    id: 3,
    name: "Süd",
    oldPrice: 2.20,
    newPrice: 1.80,
    discount: 18,
    img: "https://images.unsplash.com/photo-1580910051074-3eb694886505",
  },
  {
    id: 4,
    name: "Mal Əti",
    oldPrice: 15.00,
    newPrice: 12.00,
    discount: 20,
    img: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f",
  },
];

const Sale = () => {
  return (
    <div className="bg-gray-50 min-h-screen">

      {/* HERO */}
      <section className="bg-linear-to-r from-red-500 to-orange-500 text-white py-20 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6">
          Böyük Endirimlər 🎉
        </h1>
        <p className="text-lg">
          Seçilmiş məhsullarda 30%-ə qədər endirim!
        </p>
      </section>

      {/* PRODUCTS */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
          {saleProducts.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl shadow hover:shadow-2xl transition duration-300 overflow-hidden relative"
            >
              {/* Discount Badge */}
              <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                -{item.discount}%
              </span>

              <img
                src={item.img}
                alt={item.name}
                className="h-48 w-full object-cover"
              />

              <div className="p-5 text-center">
                <h3 className="font-semibold text-lg mb-2">
                  {item.name}
                </h3>

                <div className="mb-4">
                  <span className="text-gray-400 line-through mr-2">
                    {item.oldPrice} ₼
                  </span>
                  <span className="text-green-600 font-bold text-lg">
                    {item.newPrice} ₼
                  </span>
                </div>

                <button className="bg-green-600 text-white px-5 py-2 rounded-full hover:bg-green-700 transition">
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

export default Sale;