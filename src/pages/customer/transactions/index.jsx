import { useEffect, useState } from "react";
import { getTransactions } from "../../../_services/transactions";
import { getBooks } from "../../../_services/books";
import { bookImageStorage } from "../../../_api";
import { Link } from "react-router-dom";

export default function CustomerTransactions() {
  const [transactions, setTransactions] = useState([]);
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [transactionsData, booksData] = await Promise.all([
          getTransactions(),
          getBooks(),
        ]);
        
        const userInfo = JSON.parse(localStorage.getItem("userInfo"));
        const myTransactions = transactionsData.data?.filter(
          (transaction) => transaction.customer_id === userInfo?.id
        ) || [];
        
        setTransactions(myTransactions);
        setBooks(booksData.data || []);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const getBookById = (id) => {
    return books.find((book) => book.id === id);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("id-ID", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-gray-500 dark:text-gray-400">Loading...</div>
      </div>
    );
  }


  return(
    <section className="bg-gray-50 py-8 antialiased dark:bg-gray-900 md:py-12">
      <div className="mx-auto max-w-screen-xl px-4 2xl:px-0">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Riwayat Transaksi Saya
          </h2>
          <span className="text-sm text-gray-500 dark:text-gray-400">
            Total: {transactions.length} transaksi
          </span>
        </div>

        {transactions.length === 0 ? (
          <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-lg">
            <p className="text-gray-500 dark:text-gray-400">
              Belum ada transaksi. Yuk beli buku dulu!
            </p>
            <Link
              to="/books"
              className="inline-block mt-4 text-indigo-600 hover:text-indigo-800 dark:text-indigo-400"
            >
              Lihat Koleksi Buku →
            </Link>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 md:mb-8 lg:grid-cols-3 xl:grid-cols-4">
            {transactions.map((transaction) => {
              const book = getBookById(transaction.book_id);
              return (
                <div
                  key={transaction.id}
                  className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800"
                >
                  <div className="h-56 w-full">
                    <img
                      className="mx-auto h-full object-contain"
                      src={`${bookImageStorage}/${book?.cover_photo}`}
                      alt={book?.title}
                    />
                  </div>
                  <div className="pt-6">
                    <Link
                      to={`/books/show/${transaction.book_id}`}
                      className="text-lg font-semibold leading-tight text-gray-900 hover:underline dark:text-white"
                    >
                      {book?.title || "Buku tidak ditemukan"}
                    </Link>

                    <ul className="mt-2 flex items-center gap-4">
                      <li className="flex items-center gap-2">
                        <svg
                          className="h-4 w-4 text-gray-500 dark:text-gray-400"
                          aria-hidden="true"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <path
                            stroke="currentColor"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M13 7h6l2 4m-8-4v8m0-8V6a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v9h2m8 0H9m4 0h2m4 0h2v-4m0 0h-5m3.5 5.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Zm-10 0a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z"
                          />
                        </svg>
                        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                          {transaction.quantity || 1} Buku
                        </p>
                      </li>

                      <li className="flex items-center gap-2">
                        <svg
                          className="h-4 w-4 text-gray-500 dark:text-gray-400"
                          aria-hidden="true"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <path
                            stroke="currentColor"
                            strokeLinecap="round"
                            strokeWidth="2"
                            d="M8 7V6c0-.6.4-1 1-1h11c.6 0 1 .4 1 1v7c0 .6-.4 1-1 1h-1M3 18v-7c0-.6.4-1 1-1h11c.6 0 1 .4 1 1v7c0 .6-.4 1-1 1H4a1 1 0 0 1-1-1Zm8-3.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z"
                          />
                        </svg>
                        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                          {formatDate(transaction.created_at)}
                        </p>
                      </li>
                    </ul>

                    <div className="mt-4 flex items-center justify-between gap-4">
                      <div>
                        <p className="text-2xl font-extrabold leading-tight text-gray-900 dark:text-white">
                          {formatPrice(transaction.total_amount)}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          Order: {transaction.order_number}
                        </p>
                      </div>

                      <span className="inline-flex items-center rounded-lg bg-green-100 px-3 py-1 text-sm font-medium text-green-800 dark:bg-green-800 dark:text-green-100">
                        Berhasil
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  )

}
