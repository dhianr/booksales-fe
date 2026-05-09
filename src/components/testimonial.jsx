export default function Testimonial() {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Dewi",
      role: "Mahasiswa",
      quote: "Koleksi bukunya lengkap banget! Aku suka dengan fitur rekomendasi bukunya yang sesuai dengan minatku. Pengiriman juga cepat dan packing rapi.",
      rating: 5,
      avatar: "https://randomuser.me/api/portraits/women/1.jpg"
    },
    {
      id: 2,
      name: "Budi Santoso",
      role: "Guru",
      quote: "Platform yang sangat membantu saya mencari buku pelajaran untuk murid-murid. Harganya terjangkau dan diskonnya banyak!",
      rating: 5,
      avatar: "https://randomuser.me/api/portraits/men/2.jpg"
    },
    {
      id: 3,
      name: "Anita Wijaya",
      role: "Book Blogger",
      quote: "Pengalaman belanja buku online yang nyaman. Desktop maupun mobile friendly. Recommended banget buat para book lovers!",
      rating: 4,
      avatar: "https://randomuser.me/api/portraits/women/3.jpg"
    }
  ];

  return (
    <section className="bg-gray-50 dark:bg-gray-800">
      <div className="max-w-screen-xl px-4 py-12 mx-auto lg:py-20 lg:px-6">
        <div className="mx-auto text-center mb-10 lg:mb-14">
          <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white lg:text-4xl">
            Apa Kata Pembaca?
          </h2>
          <p className="text-lg font-normal text-gray-500 dark:text-gray-400 lg:text-xl">
            Lebih dari 5.000+ pelanggan telah membaca bersama kami
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="p-6 bg-white border border-gray-100 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 dark:bg-gray-900 dark:border-gray-700"
            >
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className={`w-5 h-5 ${
                      i < item.rating
                        ? "text-yellow-400"
                        : "text-gray-300 dark:text-gray-600"
                    }`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <p className="mb-6 text-base text-gray-600 dark:text-gray-300 italic leading-relaxed">
                "{item.quote}"
              </p>

              <div className="flex items-center gap-3 pt-4 border-t border-gray-100 dark:border-gray-700">
                <img
                  className="w-10 h-10 rounded-full object-cover"
                  src={item.avatar}
                  alt={item.name}
                />
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    {item.name}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {item.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <div className="inline-flex items-center gap-6 text-gray-500 dark:text-gray-400">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                5.000+
              </div>
              <div className="text-sm">Pembaca Aktif</div>
            </div>
            <div className="w-px h-8 bg-gray-300 dark:bg-gray-600"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                4.8
              </div>
              <div className="text-sm">Rating Rata-rata</div>
            </div>
            <div className="w-px h-8 bg-gray-300 dark:bg-gray-600"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                1.000+
              </div>
              <div className="text-sm">Testimonial</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}