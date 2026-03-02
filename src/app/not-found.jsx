import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-linear-to-br from-green-50 to-emerald-100 px-6 text-center">
      
      {/* 404 Title */}
      <h1 className="text-7xl md:text-9xl font-extrabold text-green-600 drop-shadow-lg">
        404
      </h1>

      {/* Emoji */}
      <div className="text-6xl mt-4 animate-bounce">
        🛒
      </div>

      {/* Text */}
      <h2 className="text-2xl md:text-3xl font-bold mt-6 text-gray-800">
        Axtardığınız səhifə tapılmadı
      </h2>

      <p className="mt-4 text-gray-600 max-w-md">
        Görünür, məhsul səbətdən çıxıb 😅 
        və ya səhifə mövcud deyil.
      </p>

      {/* Buttons */}
      <div className="flex gap-4 mt-8">
        <Link
          href="/"
          className="bg-green-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-green-700 hover:scale-105 transition duration-300 shadow-lg"
        >
          Ana səhifəyə qayıt
        </Link>

        <Link
          href="/sale"
          className="bg-white text-green-600 border border-green-600 px-6 py-3 rounded-full font-semibold hover:bg-green-100 transition duration-300"
        >
          Endirimlərə bax
        </Link>
      </div>

    </div>
  );
}