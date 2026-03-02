import React from "react";

const meyvelerProducts = [
  {
    id: 1,
    name: "Alma",
    price: 2.5,
    img: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce",
  },
  {
    id: 2,
    name: "Armud",
    price: 3.0,
    img:"https://baku.ws/storage/photos/uploads/thumbs/large/1706853499_holiday-pearblog-hero.webp" ,
  },
  {
    id: 3,
    name: "Banan",
    price: 1.8,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS40r33ZCp7zZ40gZ7s07lX-7xmYSA18x9g8A&s" ,
  },
  {
    id: 4,
    name: "Nar",
    price: 4.2,
    img: "https://image.cnnturk.com/i/cnnturk/75/740x416/6115a50f2af107250007120c.jpg",
  },
];

const Meyveler = () => {
  return (
    <div className="bg-gray-50 min-h-screen">

      {/* HERO */}
      <section className="bg-green-600 text-white py-16 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold">Meyvələr</h1>
        <p className="mt-2 text-lg">Təzə və keyfiyyətli meyvələr</p>
      </section>

      {/* PRODUCTS GRID */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
          {meyvelerProducts.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl shadow hover:shadow-2xl transition duration-300 overflow-hidden relative"
            >
              <img
                src={item.img}
                alt={item.name}
                className="h-48 w-full object-cover"
              />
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

export default Meyveler;
