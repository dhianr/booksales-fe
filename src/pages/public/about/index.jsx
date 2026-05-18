import { Link } from "react-router-dom";

export default function AboutUs() {
  return (
    <section className="bg-white dark:bg-gray-900">
      <div className="py-12 px-4 mx-auto max-w-screen-xl lg:py-16 lg:px-6">
        
        {/* Hero Section */}
        <div className="mx-auto max-w-screen-md text-center mb-12">
          <h1 className="mb-4 text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white md:text-4xl lg:text-5xl">
            Tentang <span className="text-yellow-300 dark:text-yellow-300">LenteraSpace</span>
          </h1>
        </div>

        {/* Penjelasan Perusahaan */}
        <div className="max-w-3xl mx-auto mb-16">
          <p className="text-lg text-white dark:text-gray-200 mb-6 leading-relaxed text-justify">
            Selamat datang di <span className="font-semibold text-yellow-300 dark:text-yellow-300">LenteraSpace</span> <br /> Sebuah platform jual beli buku online yang dirancang untuk memudahkan kamu dalam menemukan dan membeli buku berkualitas.
          </p>
          <p className="text-lg text-white dark:text-gray-200 mb-6 leading-relaxed text-justify">
            Nama <span className="font-semibold text-yellow-400">LenteraSpace</span> kami pilih karena kami ingin menjadi ruang yang terang bagi para pecinta buku. Tempat di mana kamu bisa dengan mudah mencari, membandingkan, dan membeli ribuan judul buku dari berbagai genre mulai dari fiksi, non-fiksi, pendidikan, hingga pengembangan diri, semua tersedia dalam satu platform.
          </p>
          <p className="text-lg text-white dark:text-gray-200 mb-6 leading-relaxed text-justify">
            Kami percaya bahwa buku adalah jendela dunia. Oleh karena itu, <span className="font-semibold text-yellow-400">LenteraSpace</span> hadir untuk memastikan setiap orang memiliki akses mudah ke buku-buku yang dapat memperkaya wawasan, menginspirasi, dan membuka peluang baru.
          </p>
          <p className="text-lg text-white dark:text-gray-200 leading-relaxed text-justify">
            Sejak berdiri pada tahun 2026, <span className="font-semibold text-yellow-400">LenteraSpace</span> telah melayani ribuan pelanggan di seluruh Indonesia dengan koleksi buku yang terus bertambah setiap harinya. Kami berkomitmen untuk terus berkembang dan menghadirkan layanan terbaik bagi seluruh komunitas pecinta buku di tanah air.
          </p>
        </div>

        {/* Visi & Misi */}
        <div className="grid gap-8 md:grid-cols-2 mb-12">
          <div className="p-8 bg-gray-50 rounded-lg dark:bg-gray-800">
            <div className="flex justify-center mb-4">
              <svg className="w-12 h-12 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="mb-4 text-2xl font-bold text-center text-gray-900 dark:text-white">Visi</h3>
            <p className="text-center text-gray-600 dark:text-gray-200">
              Menjadi platform jual beli buku online terpercaya dan pilihan utama masyarakat Indonesia dalam memenuhi kebutuhan literasi.
            </p>
          </div>
          <div className="p-8 bg-gray-50 rounded-lg dark:bg-gray-800">
            <div className="flex justify-center mb-4">
              <svg className="w-12 h-12 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h3 className="mb-4 text-2xl font-bold text-center text-gray-900 dark:text-white">Misi</h3>
            <ul className="space-y-3 text-gray-600 dark:text-gray-200">
              <li className="flex items-start gap-2">
                <span className="text-yellow-600">•</span>
                <span>Menyediakan koleksi buku yang lengkap dan berkualitas</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-yellow-600">•</span>
                <span>Memberikan pengalaman berbelanja yang mudah, aman, dan nyaman</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-yellow-600">•</span>
                <span>Mendukung penulis dan penerbit lokal Indonesia</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-yellow-600">•</span>
                <span>Mendorong minat baca masyarakat melalui harga yang terjangkau</span>
              </li>
            </ul>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link
            to="/books"
            className="inline-flex items-center px-6 py-3 text-base font-medium text-white bg-indigo-700 rounded-lg hover:bg-yellow-500"
          >
            Mulai Belanja
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}