import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login, register, useDecodeToken } from "../../_services/auth";

export default function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("accessToken");
  const decodedData = useDecodeToken(token);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const registerResponse = await register(formData);

      if (registerResponse.success) {
        const loginResponse = await login({
          email: formData.email,
          password: formData.password,
        });

        localStorage.setItem("accessToken", loginResponse.token);
        localStorage.setItem("userInfo", JSON.stringify(loginResponse.user));

        navigate("/");
      } else {
        setError(registerResponse.message);
      }
    } catch (error) {
      setError(error.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token && decodedData && decodedData.success) {
      if (decodedData.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/");
      }
    }
  }, [token, decodedData, navigate]);

  return (
    <>
      <section className="bg-gray-50 dark:bg-gray-900 min-h-screen flex items-center justify-center">
      <div className="container mx-auto px-4 py-6 md:py-8">
        <div className="flex flex-col md:flex-row items-stretch justify-center">
          
          <div className="hidden md:block">
            <img 
              src="/bg2.jpg" 
              alt="" 
              className="h-full w-auto rounded-l-lg object-cover" 
              style={{ maxHeight: "660px" }}
            />
          </div>

          {/* Form Register */}
          <div className="bg-white rounded-lg md:rounded-l-none md:rounded-r-lg shadow dark:border dark:bg-gray-800 dark:border-gray-700 w-full md:w-[420px]">
            <div className="flex justify-center pt-6 md:pt-8">
              <img
                src="/logo2.svg"
                alt="Logo"
                className="w-16 h-16 md:w-20 md:h-20 lg:w-28 lg:h-28 object-contain"
              />
            </div>
            <div className="p-4 space-y-4 md:p-6 md:space-y-6 sm:p-8">
              <h1 className="text-lg md:text-xl lg:text-2xl font-bold leading-tight tracking-tight text-gray-900 dark:text-white text-center">
                Buat Akun Baru
              </h1>

              {error && <div className="text-red-500 text-sm text-center">{error}</div>}

              <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
                <div>
                  <label htmlFor="name" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    name="name"
                    id="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-indigo-600 focus:border-indigo-600 block w-full p-2.5 dark:bg-gray-700 dark:border-yellow-300 dark:placeholder-gray-400 dark:text-white"
                    placeholder="Nama lengkap"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                    Email Kamu
                  </label>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-indigo-600 focus:border-indigo-600 block w-full p-2.5 dark:bg-gray-700 dark:border-yellow-300 dark:placeholder-gray-400 dark:text-white"
                    placeholder="name@company.com"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="password" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                    Kata Sandi
                  </label>
                  <input
                    type="password"
                    name="password"
                    id="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="••••••••"
                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-indigo-600 focus:border-indigo-600 block w-full p-2.5 dark:bg-gray-700 dark:border-yellow-300 dark:placeholder-gray-400 dark:text-white"
                    required
                  />
                </div>

                <div className="flex items-start">
                  <div className="flex items-center h-5">
                    <input
                      id="terms"
                      aria-describedby="terms"
                      type="checkbox"
                      className="w-4 h-4 border border-gray-300 rounded bg-gray-50 focus:ring-3 focus:ring-indigo-300 dark:bg-gray-700 dark:border-gray-600"
                      required
                    />
                  </div>
                  <div className="ml-3 text-sm">
                    <label htmlFor="terms" className="font-light text-gray-500 dark:text-gray-300">
                      Saya menerima{" "}
                      <Link className="font-medium text-indigo-600 hover:underline dark:text-yellow-500" to={""}>
                        Syarat & Ketentuan
                      </Link>
                    </label>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full text-gray-900 bg-indigo-600 hover:bg-indigo-700 focus:ring-4 focus:outline-none focus:ring-indigo-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-yellow-500 dark:hover:bg-indigo-700"
                >
                  {loading ? "Memproses..." : "Daftar"}
                </button>

                <p className="text-sm font-light text-gray-500 dark:text-gray-400 text-center">
                  Sudah punya akun?{" "}
                  <Link to="/login" className="font-medium text-indigo-600 hover:underline dark:text-yellow-300">
                    Masuk di sini
                  </Link>
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
