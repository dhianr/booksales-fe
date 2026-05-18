import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/public";
import PublicLayout from "./layouts/public";
import Books from "./pages/public/books";
import Login from "./pages/auth/login";
import Register from "./pages/auth/register";
import AdminLayout from "./layouts/admin";
import Dashboard from "./pages/admin";
import AdminBooks from "./pages/admin/books";
import BookCreate from "./pages/admin/books/create";
import AdminGenres from "./pages/admin/genres";
import GenreCreate from "./pages/admin/genres/create";
import AuthorCreate from "./pages/admin/author/create";
import AdminAuthors from "./pages/admin/author";
import BookEdit from "./pages/admin/books/edit";
import ShowBook from "./pages/public/books/show";
import AuthorEdit from "./pages/admin/author/edit";
import GenreEdit from "./pages/admin/genres/edit";
import AdminTransactions from "./pages/admin/transactions";
import PublicTransactions from "./pages/public/transactions";
import AdminUsers from "./pages/admin/users";
import AboutUs from "./pages/public/about";
import Contact from "./pages/public/contact";
import AdminContacts from "./pages/admin/contacts";
import Cart from "./pages/public/carts";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          {/* Public */}
          <Route element={<PublicLayout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<AboutUs />} />
            <Route path="contact" element={<Contact />} />
            <Route path="books">
              <Route index element={<Books />} />
              <Route path="show/:id" element={<ShowBook />} />
            </Route>
            <Route path="transactions" element={<PublicTransactions />} />
            <Route path="cart" element={<Cart />} />
          </Route>

          {/* Auth */}
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />

          {/* Admin */}
          <Route path="admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />

            <Route path="users">
              <Route index element={<AdminUsers />} />
            </Route>
            <Route path="books">
              <Route index element={<AdminBooks />} />
              <Route path="create" element={<BookCreate />} />
              <Route path="edit/:id" element={<BookEdit />} />
            </Route>

            <Route path="genres">
              <Route index element={<AdminGenres />} />
              <Route path="create" element={<GenreCreate />} />
              <Route path="edit/:id" element={<GenreEdit />} />
            </Route>

            <Route path="authors">
              <Route index element={<AdminAuthors />} />
              <Route path="create" element={<AuthorCreate />} />
              <Route path="edit/:id" element={<AuthorEdit />} />
            </Route>

            <Route path="transactions">
              <Route index element={<AdminTransactions />} />
            </Route>

            <Route path="contacts">
              <Route index element={<AdminContacts />} />
            </Route>

            
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
