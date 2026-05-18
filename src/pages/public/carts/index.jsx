import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { checkout, getCart, removeCartItem, updateCartItem } from "../../../_services/cart";
import { bookImageStorage } from "../../../_api";

export default function Cart() {
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [modalMessage, setModalMessage] = useState("");
  const [modalSuccess, setModalSuccess] = useState(false);
  const [deleteItemId, setDeleteItemId] = useState(null);
  const [deleteItemTitle, setDeleteItemTitle] = useState("");
  const navigate = useNavigate();
  const accessToken = localStorage.getItem("accessToken"); 

  useEffect(() => {
    if (!accessToken) {
      navigate("/login");
      return;
    }

    const fetchCart = async () => {
      try {
        const data = await getCart();
        setCart(data.data);
      } catch (error) {
        console.log(error);
        if (error.response?.status === 401) {
          navigate("/login");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchCart();
  }, [accessToken, navigate]);

  const handleUpdateQuantity = async (itemId, newQuantity) => {
    if (newQuantity < 1) return;
    setUpdating(true);
    try {
      await updateCartItem(itemId, newQuantity);
      const data = await getCart();
      setCart(data.data);
    } catch (error) {
      console.log(error);
    } finally {
      setUpdating(false);
    }
  };

  const openDeleteModal = (itemId, itemTitle) => {
    setDeleteItemId(itemId);
    setDeleteItemTitle(itemTitle);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (!deleteItemId) return;
    
    setUpdating(true);
    setShowDeleteModal(false);
    
    try {
      await removeCartItem(deleteItemId);
      const data = await getCart();
      setCart(data.data);
      setModalMessage("Item berhasil dihapus dari keranjang!");
      setModalSuccess(true);
      setShowModal(true);
    } catch (error) {
      console.log(error);
      setModalMessage("Gagal menghapus item. Silakan coba lagi.");
      setModalSuccess(false);
      setShowModal(true);
    } finally {
      setUpdating(false);
      setDeleteItemId(null);
      setDeleteItemTitle("");
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const handleCheckout = async () => {
    setIsCheckingOut(true);
    try {
      await checkout();
      setModalMessage("Checkout berhasil! Terima kasih telah berbelanja.");
      setModalSuccess(true);
      setShowModal(true);
    } catch (error) {
      console.log(error);
      setModalMessage(error.response?.data?.message || "Checkout gagal. Silakan coba lagi.");
      setModalSuccess(false);
      setShowModal(true);
    } finally {
      setIsCheckingOut(false);
    }
  };

  const handleGoToTransactions = () => {
    setShowModal(false);
    navigate("/transactions");
  };

  const handleCloseModal = () => {
    setShowModal(false);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  if (cart.items.length === 0) {
    return (
      <section className="bg-white dark:bg-gray-900 py-16">
        <div className="max-w-screen-xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Keranjang Belanja Kosong
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mb-6">
            Yuk, mulai belanja buku favoritmu!
          </p>
          <Link
            to="/books"
            className="inline-flex items-center px-5 py-2.5 text-sm font-medium text-white bg-indigo-700 rounded-lg hover:bg-indigo-800"
          >
            Mulai Belanja
          </Link>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="bg-white dark:bg-gray-900 py-8 antialiased md:py-16">
        <div className="max-w-screen-xl mx-auto px-4 2xl:px-0">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Keranjang Belanja
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                Review item sebelum checkout
              </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-3 p-6">
              <div className="lg:col-span-2">
                {cart.items.map((item) => (
                  <div key={item.id} className="flex flex-wrap items-center gap-4 py-4 border-b border-gray-200 dark:border-gray-700 last:border-0">
                    <div className="w-24 h-24">
                      <img
                        src={`${bookImageStorage}/${item.book.cover_photo}`}
                        alt={item.book.title}
                        className="w-full h-full object-contain"
                      />
                    </div>

                    <div className="flex-1">
                      <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                        {item.book.title}
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {formatPrice(item.price)}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                        disabled={updating}
                        className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 dark:bg-gray-300 dark:hover:bg-gray-600 disabled:opacity-50"
                      >
                        -
                      </button>
                      <span className="w-10 text-center text-gray-900 dark:text-white">{item.quantity}</span>
                      <button
                        onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                        disabled={updating}
                        className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 dark:bg-gray-300 dark:hover:bg-gray-600 disabled:opacity-50"
                      >
                        +
                      </button>
                    </div>

                    <div className="text-right min-w-[100px]">
                      <p className="text-base font-semibold text-gray-900 dark:text-white">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                      <button
                        onClick={() => openDeleteModal(item.id, item.book.title)}
                        disabled={updating}
                        className="text-sm text-red-600 hover:text-red-800 dark:text-red-400"
                      >
                        Hapus
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="lg:col-span-1">
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-6 sticky top-24">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    Ringkasan Belanja
                  </h3>

                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between text-gray-600 dark:text-gray-300">
                      <span>Total Item</span>
                      <span className="font-semibold">{cart.items.reduce((sum, item) => sum + item.quantity, 0)}</span>
                    </div>
                    <div className="flex justify-between text-lg font-bold text-gray-900 dark:text-white pt-3 border-t border-gray-200 dark:border-gray-600">
                      <span>Total Harga</span>
                      <span className="text-indigo-600 dark:text-yellow-400">{formatPrice(cart.total)}</span>
                    </div>
                  </div>

                  <button
                    onClick={handleCheckout}
                    disabled={updating || isCheckingOut}
                    className="w-full py-3 bg-yellow-700 font-bold text-white rounded-lg hover:bg-indigo-800 disabled:opacity-50 transition-colors duration-200"
                  >
                    {isCheckingOut ? "Memproses..." : "Lanjut ke Checkout"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modal Konfirmasi Hapus */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4 dark:bg-gray-800">
            <div className="p-6 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-100 dark:bg-red-900">
                <svg className="h-6 w-6 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </div>
              
              <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">
                Hapus Item?
              </h3>
              
              <p className="mb-6 text-sm text-gray-500 dark:text-gray-400">
                Apakah Anda yakin ingin menghapus "{deleteItemTitle}" dari keranjang belanja?
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <button
                  onClick={() => setShowDeleteModal(false)}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
                >
                  Batal
                </button>
                <button
                  onClick={confirmDelete}
                  className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 dark:bg-red-600 dark:hover:bg-red-700"
                >
                  Ya, Hapus
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal Hasil Hapus / Checkout */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4 dark:bg-gray-800">
            <div className="p-6 text-center">
              <div className={`mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full ${modalSuccess ? 'bg-green-300 dark:bg-green-500' : 'bg-red-100 dark:bg-red-800'}`}>
                {modalSuccess ? (
                  <svg className="h-7 w-7 text-green-600 dark:text-green-100" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <svg className="h-6 w-6 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                )}
              </div>
              
              <h3 className={`mb-2 text-lg font-semibold ${modalSuccess ? 'text-gray-900 dark:text-white' : 'text-red-600 dark:text-red-400'}`}>
                {modalSuccess ? (modalMessage.includes("Checkout") ? "Checkout Berhasil!" : "Berhasil!") : "Gagal!"}
              </h3>
              
              <p className="mb-6 text-sm text-gray-500 dark:text-gray-400">
                {modalMessage}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                {modalSuccess && modalMessage.includes("Checkout") ? (
                  <>
                    <button
                      onClick={() => {
                        setShowModal(false);
                        navigate("/books");
                      }}
                      className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
                    >
                      Lanjutkan Belanja
                    </button>
                    <button
                      onClick={handleGoToTransactions}
                      className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 dark:bg-indigo-600 dark:hover:bg-indigo-700"
                    >
                      Lihat Riwayat Transaksi
                    </button>
                  </>
                ) : modalSuccess ? (
                  <button
                    onClick={handleCloseModal}
                    className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 dark:bg-indigo-600 dark:hover:bg-indigo-700"
                  >
                    OK
                  </button>
                ) : (
                  <button
                    onClick={handleCloseModal}
                    className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 dark:bg-indigo-600 dark:hover:bg-indigo-700"
                  >
                    Coba Lagi
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}