"use client";
import { useParams } from "next/navigation";
import products from "@/app/data/products";
import Link from "next/link";

const DetailView = () => {
    const { id } = useParams();
    const product = products.find((item) => item.id == id);

    return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <div className="flex flex-col md:flex-row items-start gap-8">

        {/* Solda şəkil */}
        <div className="shrink-0">
          <img
            src={product.img}
            alt={product.name}
            className="w-35 h-50 object-cover rounded-lg shadow"
          />
        </div>

        {/* Sağda məlumatlar */}
        <div className="flex-1 flex flex-col justify-start">
          <h1 className="text-3xl font-extrabold mb-4">{product.name}</h1>
          <p className="text-2xl font-bold text-green-600">{product.price} ₼</p>

          <div className="mt-6 flex gap-4">
            <button className="bg-green-600 text-white px-6 py-2 rounded-full hover:bg-green-700 transition">
              Səbətə əlavə et
            </button>

            <Link
              href="/products"
              className="border border-gray-300 px-6 py-2 rounded-full hover:bg-gray-100 transition"
            >
              Geri qayıt
            </Link>
          </div>
        </div>

      </div>
    </div>
    );
  }
  
  export default DetailView;

  
  





