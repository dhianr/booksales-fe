import { useEffect, useState } from "react";
import { deleteTransaction, getTransactions } from "../../../_services/transactions";
import { getBooks } from "../../../_services/books";

export default function AdminTransactions() {
  const [transactions, setTransactions] = useState([]);
  const [books, setBooks] = useState([]);
  const [openDropdownId, setOpenDropdownId] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [transactionsData, booksData] = await Promise.all([
          getTransactions(),
          getBooks(),
        ]);
        setTransactions(transactionsData.data || []);
        setBooks(booksData.data || []);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const getBookTitle = (id) => {
    const book = books.find((book) => book.id === id);
    return book ? book.title : "Unknown Book";
  };

  const toggleDropdown = (id) => {
    setOpenDropdownId(openDropdownId === id ? null : id);
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this transaction?");
    if (confirmDelete) {
      await deleteTransaction(id);
      setTransactions(transactions.filter((transaction) => transaction.id !== id));
    }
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
      hour: "2-digit",
      minute: "2-digit",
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
    <section className="bg-gray-50 dark:bg-gray-900 p-3 sm:p-5">
      <div className="bg-white dark:bg-gray-800 relative shadow-md sm:rounded-lg overflow-hidden">
        <div className="flex flex-col md:flex-row items-center justify-between space-y-3 md:space-y-0 md:space-x-4 p-4">
          <div className="w-full md:w-1/2">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              Semua Transaksi
            </h2>
          </div>
          <div className="w-full md:w-auto">
            <span className="text-sm text-gray-500 dark:text-gray-400">
              Total: {transactions.length} transaksi
            </span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
              <tr>
                <th scope="col" className="px-4 py-3">Order Number</th>
                <th scope="col" className="px-4 py-3">Customer ID</th>
                <th scope="col" className="px-4 py-3">Book</th>
                <th scope="col" className="px-4 py-3">Book ID</th>
                <th scope="col" className="px-4 py-3">Total Amount</th>
                <th scope="col" className="px-4 py-3">Created At</th>
                <th scope="col" className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {transactions.length > 0 ? 
                transactions.map((transaction) => (
                  <tr key={transaction.id} className="border-b dark:border-gray-700">
                    <td className="px-4 py-3 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                      {transaction.order_number}
                    </td>
                    <td className="px-4 py-3">{transaction.customer_id}</td>
                    <td className="px-4 py-3">{getBookTitle(transaction.book_id)}</td>
                    <td className="px-4 py-3">{transaction.book_id}</td>
                    <td className="px-4 py-3">{formatPrice(transaction.total_amount)}</td>
                    <td className="px-4 py-3">{formatDate(transaction.created_at)}</td>
                    <td className="px-4 py-3 relative">
                      <button
                        onClick={() => toggleDropdown(transaction.id)}
                        className="text-gray-500 hover:text-gray-800 dark:text-gray-400"
                      >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zM12 10a2 2 0 11-4 0 2 2 0 014 0zM16 12a2 2 0 100-4 2 2 0 000 4z" />
                        </svg>
                      </button>
                      {openDropdownId === transaction.id && (
                        <div className="absolute right-0 mt-2 z-10 w-44 bg-white rounded shadow-lg dark:bg-gray-700">
                          <button
                            onClick={() => handleDelete(transaction.id)}
                            className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100 dark:hover:bg-gray-600"
                          >
                            Delete
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))
              : (
                <tr className="border-b dark:border-gray-700">
                  <td colSpan={7} className="px-4 py-3 text-center">
                    No transactions found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}