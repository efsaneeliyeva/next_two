import React from "react";
import { Facebook, Instagram, Twitter, Phone, Mail, MapPin } from "lucide-react";
import Link from "next/link";

const Footer = () => {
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
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8 mt-20">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">

        {/* Logo + About */}
        <div>
          <h1 className="text-2xl font-bold text-green-500 mb-4">
            FreshMarket 🥑
          </h1>
          <p className="text-sm leading-6">
            Ən təzə və keyfiyyətli qida məhsullarını qapınıza qədər çatdırırıq.
            Sürətli çatdırılma və sərfəli qiymətlər ilə xidmətinizdəyik.
          </p>
        </div>

        {/* Categories */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-4">
            Kateqoriyalar
          </h2>
          <ul className="space-y-2 text-sm ">
            {cateqories.map((item) => (
              <Link href={item.path} key={item.id}><li className="hover:text-green-500 cursor-pointer transition py-1">{item.name}</li></Link>
            ))}
          </ul>
        </div>

        {/* Customer Service */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-4">
            Müştəri Xidmətləri
          </h2>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-green-500 cursor-pointer transition">
              Çatdırılma
            </li>
            <li className="hover:text-green-500 cursor-pointer transition">
              Qaytarma Şərtləri
            </li>
            <li className="hover:text-green-500 cursor-pointer transition">
              FAQ
            </li>
            <li className="hover:text-green-500 cursor-pointer transition">
              Əlaqə
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-4">
            Əlaqə
          </h2>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <MapPin size={16} /> Bakı, Azərbaycan
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} /> +994 50 123 45 67
            </li>
            <li className="flex items-center gap-2">
              <Mail size={16} /> info@freshmarket.az
            </li>
          </ul>

          {/* Social Icons */}
          <div className="flex space-x-4 mt-6">
            <Facebook className="cursor-pointer hover:text-green-500 transition" />
            <Instagram className="cursor-pointer hover:text-green-500 transition" />
            <Twitter className="cursor-pointer hover:text-green-500 transition" />
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-700 mt-12 pt-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} FreshMarket. Bütün hüquqlar qorunur.
      </div>
    </footer>
  );
};

export default Footer;