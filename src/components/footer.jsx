import { Link } from "react-router-dom";

export default function Footer() {

  return (
    <footer className="border-t-2 bg-white md:p-8 lg:p-10 dark:bg-gray-800">
      <div className="mx-auto max-w-screen-xl text-center">

        <ul className="flex flex-wrap justify-center items-center mb-6 text-gray-900 dark:text-white gap-4">
          <li>
            <Link to={"/books"} className="hover:text-indigo-600 transition-colors">
              Koleksi Buku
            </Link>
          </li>
          <li>
            <Link to={"/login"} className="hover:text-indigo-600 transition-colors">
            Login
            </Link>
          </li>
          <li>
            <Link to={"/"} className="hover:text-indigo-600 transition-colors">
              Tentang Kami
            </Link>
          </li>
          <li>
            <Link to={"/"} className="hover:text-indigo-600 transition-colors">
              FAQ
            </Link>
          </li>
          <li>
            <Link to={"/"} className="hover:text-indigo-600 transition-colors">
              Kontak
            </Link>
          </li>
        </ul>

        <div className="flex justify-center gap-4 mb-6">
          <a href="#" className="text-gray-500 hover:text-indigo-600 transition-colors dark:text-gray-400">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/>
            </svg>
          </a>
          <a href="#" className="text-gray-500 hover:text-indigo-600 transition-colors dark:text-gray-400">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M21.8 5a6.5 6.5 0 0 1-1.8.5 3.2 3.2 0 0 0 1.4-1.8 6.3 6.3 0 0 1-2 .8 3.1 3.1 0 0 0-5.4 2.8 8.8 8.8 0 0 1-6.4-3.3 3.2 3.2 0 0 0 1 4.2 3.2 3.2 0 0 1-1.4-.4v.1a3.2 3.2 0 0 0 2.5 3.1 3.1 3.1 0 0 1-1.4.1 3.2 3.2 0 0 0 3 2.2 6.4 6.4 0 0 1-4.7 1.3 9 9 0 0 0 13.7-8 6.5 6.5 0 0 0 1.6-2.2z"/>
            </svg>
          </a>
          <a href="#" className="text-gray-500 hover:text-indigo-600 transition-colors dark:text-gray-400">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.2c-5.4 0-9.8 4.4-9.8 9.8 0 4.3 2.8 8 6.7 9.3.5.1.7-.2.7-.5v-1.8c-2.7.6-3.3-1.3-3.3-1.3-.4-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.3-4.5-1.1-4.5-4.9 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.7 1 .8-.2 1.6-.3 2.4-.3.8 0 1.6.1 2.4.3 1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.8-2.3 4.6-4.5 4.9.4.3.7.9.7 1.8v2.7c0 .3.2.6.7.5 3.9-1.3 6.7-5 6.7-9.3 0-5.4-4.4-9.8-9.8-9.8z"/>
            </svg>
          </a>
          <a href="#" className="text-gray-500 hover:text-indigo-600 transition-colors dark:text-gray-400">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0z"/>
              <path d="M12 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8z"/>
              <circle cx="18.406" cy="5.594" r="1.44"/>
            </svg>
          </a>
        </div>

        <span className="text-sm text-gray-500 sm:text-center dark:text-gray-400">
          © {new Date().getFullYear()} BookSales. All Rights Reserved.
        </span>
      </div>
    </footer>
  );
}
