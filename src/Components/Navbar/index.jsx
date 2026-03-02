"use client";
import React, { useState } from "react";
import { ShoppingCart, Search, Menu, X, User } from "lucide-react";
import Link from "next/link";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [cartCount] = useState(3);

  const menuItems = [
  { id: 1, title: "Ana səhifə", href: "/" },
  { id: 2, title: "Məhsullar", href: "products" },
];

const categories = [
  { id: 1, title: "🍎 Meyvələr", href: "fruits" },
  { id: 2, title: "🥦 Tərəvəzlər", href: "vegetables" },
  { id: 3, title: "🥛 Süd məhsulları", href: "milks" },
  { id: 4, title: "🥩 Ət məhsulları", href: "meats" },
]



  return (
    <nav className="bg-white shadow-xl sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <h1 className="text-2xl font-extrabold text-green-600 tracking-wide cursor-pointer">
          FreshMarket 🥑
        </h1>

        {/* Search Bar */}
        <div className="hidden md:flex items-center bg-gray-100 px-4 py-2 rounded-full w-1/3 focus-within:ring-2 focus-within:ring-green-500 transition">
          <Search className="text-gray-500" size={18} />
          <input
            type="text"
            placeholder="Məhsul axtar..."
            className="bg-transparent outline-none px-2 w-full text-sm"
          />
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center space-x-8 font-medium text-gray-700">
            
            {/* Digər menyular */}
            {menuItems.map(({ id, title, href }) => (
              <li key={id}>
                <Link href={href} className="hover:text-green-600 transition cursor-pointer">
                  {title}
                </Link>
              </li>
            ))}

            {/* Kateqoriyalar ayrı */}
             <li className="relative group cursor-pointer">
              <span>Kateqoriyalar</span>

              <div className="absolute left-0 mt-0 hidden group-hover:block bg-white shadow-lg rounded-xl p-4 w-52 z-50">
                {
                  categories.map(({ id, title, href }) => (
                    <Link key={id} href={href} className="block text-gray-700 hover:text-green-600 transition cursor-pointer">
                      {title}
                    </Link>
                  ))
                }
              </div>
            </li>
            

          </ul>
        {/* Right Side */}
        <div className="hidden md:flex items-center space-x-6">
          <User className="cursor-pointer hover:text-green-600 transition" />
          
          <div className="relative cursor-pointer">
            <ShoppingCart className="hover:text-green-600 transition" />
            <span className="absolute -top-2 -right-2 bg-green-600 text-white text-xs px-2 py-0.5 rounded-full">
              {cartCount}
            </span>
          </div>
        </div>

        {/* Mobile Icon */}
        <div className="md:hidden cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white px-6 pb-6 space-y-4 shadow-lg">
          <input
            type="text"
            placeholder="Məhsul axtar..."
            className="w-full border rounded-full px-4 py-2 outline-none focus:ring-2 focus:ring-green-500"
          />
          <p className="hover:text-green-600 cursor-pointer">Ana səhifə</p>
          <p className="hover:text-green-600 cursor-pointer">Meyvələr</p>
          <p className="hover:text-green-600 cursor-pointer">Tərəvəzlər</p>
          <p className="hover:text-green-600 cursor-pointer">Ət Məhsulları</p>
          <p className="hover:text-green-600 cursor-pointer">Süd Məhsulları</p>
          <p className="hover:text-green-600 cursor-pointer">Endirimlər</p>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
