import { useNavigate } from "react-router-dom";

export default function Hero() {
  const navigate = useNavigate();
  const accessToken = localStorage.getItem("accessToken");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!accessToken) {
      navigate("/login");
      return;
    }
  };
  return (
    <section className="bg-white dark:bg-gray-900">
      <div className="py-8 px-4 mx-auto max-w-screen-xl text-center lg:py-16 lg:px-12">
        <h1 className="mb-6 text-5xl font-extrabold tracking-tight leading-none text-gray-900 md:text-6xl lg:text-7xl dark:text-white text-center">
          HOT TRENDING
          <span className="block text-3xl md:text-4xl lg:text-5xl text-indigo-600 dark:text-indigo-400 mt-2">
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
            class="text-white mt-4 sm:mt-0 bg-indigo-700 hover:bg-indigo-800 focus:ring-4 focus:ring-indigo-300 font-medium rounded-lg text-sm px-5 py-2.5 dark:bg-indigo-600 dark:hover:bg-indigo-700 focus:outline-none dark:focus:ring-indigo-800 flex items-center justify-center"
          >
            Baca Selengkapnya
          </button>
        </form>
      </div>
    </section>
  );
}
