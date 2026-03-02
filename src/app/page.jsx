"use client";
import Link from "next/link";
import React from "react";

const products = [
  {
    id: 1,
    name: "Təzə Alma",
    price: "2.50 ₼",
    img: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce",
  },
  {
    id: 2,
    name: "Pomidor",
    price: "3.20 ₼",
    img: "https://images.unsplash.com/photo-1582284540020-8acbe03f4924",
  },
  {
    id: 3,
    name: "Süd",
    price: "1.80 ₼",
    img: "https://images.unsplash.com/photo-1580910051074-3eb694886505",
  },
  {
    id: 4,
    name: "Mal Əti",
    price: "12.00 ₼",
    img: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f",
  },
];

const cateqories=[
  {
    id: 1,
    name: "Meyvələr",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpzHvVcjX1iR7RCvRE1ORnmfEGzaD1cS-sWA&s",
    path : "fruits"
  },
  {
    id: 2,
    name: "Tərəvəzlər",
    img: "https://bazarstore.az/cdn/shop/files/e37ee66fb305443487801e5279ab420f_533x.png?v=1757395521",
    path : "vegetables"
  },
  {
    id: 3,
    name: "Süd məhsulları",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKNfDfDUH9PBCbTsML9smgb6oH0vBromzpUw&s",
    path : "milks"
  },
  {
    id: 4,
    name: "Ət məhsulları",
    img: "https://img.freepik.com/free-vector/raw-pork-leg-sticker-white-background_1308-64489.jpg?semt=ais_rp_progressive&w=740&q=80",
    path : "meats"
  },
]

const Home = () => {
  return (
    <div className="bg-gray-50">

      {/* HERO SECTION */}
      <section className="bg-linear-to-r from-green-500 to-emerald-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6">
            Təzə və Keyfiyyətli Qida Məhsulları
          </h1>
          <p className="text-lg mb-8">
            Sürətli çatdırılma və sərfəli qiymətlərlə alış-veriş edin.
          </p>
          <button className="bg-white text-green-600 px-8 py-3 rounded-full font-semibold hover:scale-110 transition duration-300 shadow-lg">
            İndi Alış-veriş Et
          </button>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold mb-10 text-center">
          Kateqoriyalar
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {cateqories.map((item) => (
            <Link
              href={item.path}
              key={item.id}
              className="bg-white rounded-2xl shadow hover:shadow-2xl transition duration-300 overflow-hidden"
            >
              <img
                src={item.img}
                alt={item.name}
                className="h-48 w-full object-cover"
              />
              <div className="p-5 text-center">
                <h3 className="font-semibold text-lg mb-2">
                  {item.name}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

     

      {/* DISCOUNT SECTION */}
      <section className="bg-green-600 text-white py-14 text-center">
        <h2 className="text-3xl font-bold mb-4">
          Bu Həftənin Endirimi 🎉
        </h2>
        <p className="mb-6">
          Seçilmiş məhsullarda 30%-ə qədər endirim!
        </p>
        <button type="submit" className="bg-white text-green-600 px-8 py-3 rounded-full font-semibold hover:scale-110 transition">
          Endirimləri Gör
        </button>
      </section>

    </div>
  );
};

export default Home;
