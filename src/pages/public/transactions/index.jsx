import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getTransactions } from "../../../_services/transactions";
import { getBooks } from "../../../_services/books";
import { bookImageStorage } from "../../../_api";

export default function PublicTransactions() {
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
        const myTransactions =
          transactionsData.data?.filter(
            (transaction) => transaction.customer_id === userInfo?.id,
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

  return (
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

                    <div className="mt-2 flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                      <span>
                        {Math.round(transaction.total_amount / book.price)} Buku
                      </span>
                      <span>{formatDate(transaction.created_at)}</span>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <p className="text-xl font-bold text-indigo-600 dark:text-indigo-400">
                        {formatPrice(transaction.total_amount)}
                      </p>
                      <span className="text-xs text-gray-400 dark:text-gray-500">
                        {transaction.order_number}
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
  );
}
