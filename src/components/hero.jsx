import { useNavigate } from "react-router-dom";

export default function Hero() {
  const navigate = useNavigate();
  const accessToken = localStorage.getItem("accessToken");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!accessToken) {
      navigate("/login");
    } else {
      navigate("/books");
    }
  };
  return (
    <section className="bg-white dark:bg-gray-900">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 opacity-40">
          <div className="absolute inset-0 bg-center bg-no-repeat min-h-screen" style={{
            backgroundImage: `url("/bg1.jpg")`

          }}></div>
        </div>

        {/* Hero Content */}
        <div className="relative max-w-screen-xl mx-auto px-4 py-24 lg:py-32 lg:px-12">
          <div className="text-center">
            <div className="inline-flex items-center bg-white/20 backdrop-blur-sm rounded-full px-4 py-1.5 mb-6">
              <span className="text-sm text-white font-semibold">📚 10,000+ Buku Tersedia</span>
            </div>

            {/* Title */}
            <h1 className="mb-6 text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white">
              Temukan Dunia
              <span className="block text-yellow-300">
                Melalui Buku
              </span>
            </h1>

            {/* Description */}
            <p className="max-w-2xl mx-auto mb-10 text-lg md:text-xl text-white/90">
              Dari novel terlaris hingga buku pelajaran, temukan koleksi lengkap untuk memperkaya wawasan dan imajinasimu!
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-indigo-700 hover:bg-yellow-300 focus:ring-4 focus:ring-gray-300 inline-flex items-center justify-center px-6 py-3 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M19 20c0 1.11-.89 2-2 2a2 2 0 0 1-2-2c0-1.11.89-2 2-2a2 2 0 0 1 2 2M7 18c-1.11 0-2 .89-2 2a2 2 0 0 0 2 2c1.11 0 2-.89 2-2s-.89-2-2-2m.2-3.37l-.03.12c0 .14.11.25.25.25H19v2H7a2 2 0 0 1-2-2c0-.35.09-.68.24-.96l1.36-2.45L3 4H1V2h3.27l.94 2H20c.55 0 1 .45 1 1c0 .17-.05.34-.12.5l-3.58 6.47c-.34.61-1 1.03-1.75 1.03H8.1zM8.5 11H10V9H7.56zM11 9v2h3V9zm3-1V6h-3v2zm3.11 1H15v2h1zm1.67-3H15v2h2.67zM6.14 6l.94 2H10V6z"/>
                </svg>
                Belanja Sekarang
              </button>
              <button className="bg-white hover:bg-indigo-800 focus:ring-4 focus:ring-indigo-300 inline-flex items-center justify-center px-6 py-3 backdrop-blur-sm border border-white/20 font-semibold rounded-lg hover:bg-white/20 transition-all duration-200">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
                Lihat Koleksi
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="py-8 px-4 mx-auto max-w-screen-xl text-center lg:py-16 lg:px-12">
        <div className="text-center mb-10">
          <span className="inline-block px-3 py-1 text-xs font-semibold text-indigo-600 bg-indigo-100 rounded-full dark:bg-indigo-900 dark:text-indigo-300">
            Pilihan Editor
          </span>
        </div>

        <h1 className="mb-6 text-5xl font-extrabold tracking-tight leading-none text-gray-900 md:text-6xl lg:text-7xl dark:text-white text-center">
          HOT TRENDING
          <span className="block text-3xl md:text-4xl lg:text-5xl text-yellow-300 dark:text-yellow-300 mt-2">
            Best Seller Minggu Ini
          </span>
        </h1>
        <div className="flex flex-wrap items-center justify-center gap-8 mt-8">
          <div className="flex-1 min-w-[280px] max-w-2xl">
            <h3 className="mb-4 text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white text-left">
              Keajaiban Toko Kelontong Namiya
            </h3>
            <p className="text-lg font-normal text-justify text-gray-500 lg:text-xl dark:text-gray-400">
              Tiga pencuri bersembunyi di toko kelontong tak berpenghuni setelah
              melakukan pencurian, sepucuk surat misterius mendadak diselipkan
              ke dalam toko melalui lubang surat. Surat yang berisi permintaan
              saran. Namun, surat aneh itu ternyata membawa mereka dalam
              petualangan melintasi waktu, menggantikan peran kakek pemilik toko
              kelontong yang menghabiskan tahun-tahun terakhirnya memberikan
              nasihat tulus kepada orang-orang yang meminta bantuan. Hanya untuk
              satu malam. Dan saat fajar menjelang, hidup ketiga sahabat itu
              tidak akan pernah sama lagi...
            </p>
          </div>

          <div className="flex-1 min-w-[280px] max-w-md">
            <img
              className="w-full h-auto rounded-lg shadow-lg"
              src="https://i.pinimg.com/1200x/f6/ff/bd/f6ffbdc554136f1694b45f16d980dee6.jpg"
              alt="Keajaiban Toko Kelontong Namiya"
            />
          </div>
        </div>
        <form onSubmit={handleSubmit} className="mt-2 space-y-4">
          <button
            type="submit"
            class="text-gray-900 mt-4 sm:mt-0 bg-indigo-700 hover:bg-indigo-800 focus:ring-4 focus:ring-indigo-300 font-medium rounded-lg text-sm px-5 py-2.5 dark:bg-yellow-500 dark:hover:bg-indigo-700 focus:outline-none dark:focus:ring-indigo-800 flex items-center justify-center"
          >
            Baca Selengkapnya
          </button>
        </form>
      </div>
    </section>
  );
}
