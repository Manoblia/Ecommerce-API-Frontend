import { BrowserRouter, Routes, Route } from "react-router-dom";

// Layouts
import UserLayout from "./layouts/UserLayout";
import AdminLayout from "./layouts/AdminLayout";

// USER
import Home from "./pages/user/Home";
import Products from "./pages/user/Products";
import ProductDetail from "./pages/user/ProductDetail";
import Cart from "./pages/user/Cart";
import Favorites from "./pages/user/Favorites";
import Checkout from "./pages/user/Checkout";
import OrderSuccess from "./pages/user/OrderSuccess";
import Login from "./pages/user/Login";
import Register from "./pages/user/Register";
import Profile from "./pages/user/Profile";

// ADMIN
import AdminLogin from "./pages/admin/AdminLogin";
import Dashboard from "./pages/admin/Dashboard";
import ProductsAdmin from "./pages/admin/ProductsAdmin";
import CreateProduct from "./pages/admin/CreateProduct";
import EditProduct from "./pages/admin/EditProduct";
import OrdersAdmin from "./pages/admin/OrdersAdmin";
import ClientsAdmin from "./pages/admin/ClientsAdmin";
import PaymentsAdmin from "./pages/admin/PaymentsAdmin";
import SettingsAdmin from "./pages/admin/SettingsAdmin";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* LOGIN ADMIN */}
        <Route
          path="/admin-login"
          element={<AdminLogin />}
        />

        {/* PANEL ADMIN */}
        <Route
          path="/admin"
          element={<AdminLayout />}
        >
          <Route
            index
            element={<Dashboard />}
          />

          <Route
            path="products"
            element={<ProductsAdmin />}
          />

          <Route
            path="products/create"
            element={<CreateProduct />}
          />

          <Route
            path="products/edit/:id"
            element={<EditProduct />}
          />

          <Route
            path="orders"
            element={<OrdersAdmin />}
          />

          <Route
            path="clients"
            element={<ClientsAdmin />}
          />

          <Route
            path="payments"
            element={<PaymentsAdmin />}
          />

          <Route
            path="settings"
            element={<SettingsAdmin />}
          />
        </Route>

        {/* USUARIO */}
        <Route element={<UserLayout />}>
          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/products"
            element={<Products />}
          />

          <Route
            path="/product/:id"
            element={<ProductDetail />}
          />

          <Route
            path="/cart"
            element={<Cart />}
          />

          <Route
            path="/favorites"
            element={<Favorites />}
          />

          <Route
            path="/checkout"
            element={<Checkout />}
          />

          <Route
            path="/order-success"
            element={<OrderSuccess />}
          />

          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/register"
            element={<Register />}
          />

          <Route
            path="/profile"
            element={<Profile />}
          />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;