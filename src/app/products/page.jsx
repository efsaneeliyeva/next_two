import Link from "next/link";
import products  from "@/app/data/products";


const Products = () => {
    return (
         <div className="max-w-7xl mx-auto px-6 py-16">
            <h1 className="text-3xl font-bold mb-10">Bütün Məhsullar</h1>

      <div className="grid md:grid-cols-4 gap-8">
        {products.map((item) => (
          <Link key={item.id} href={`/products/${item.id}`}>
            <div className="bg-white p-5 rounded-2xl shadow hover:shadow-xl transition cursor-pointer">
              <img
                src={item.img}
                alt={item.name}
                className="h-48 w-full object-cover rounded-xl"
              />
              <h3 className="mt-4 font-semibold text-lg">{item.name}</h3>
              <p className="text-green-600 font-bold">{item.price} ₼</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
    );
};

export default Products;