import { lazy, Suspense, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "./App.css";
import Home from "./pages/Home";
import ElectromartAdminLayout from "./Layouts/ElectromartAdminLayout.jsx";
import Protect from "./utils/Protect";
import Unauthorized from "./pages/Unauthorized";
import { favoriteToggled } from "./redux/userSlice.js";
import { loadFromStorage } from "./redux/store.js";
import { refreshStarterImage } from "./data/products.js";

const EMPTY_LIST = [];

// Load other pages only when the user opens them.
const Cart = lazy(() => import("./pages/Cart"));
const ProductDetails = lazy(() => import("./pages/ProductDetails"));
const Auth = lazy(() => import("./pages/Auth"));
const Profile = lazy(() => import("./pages/Profile"));
const Checkout = lazy(() => import("./pages/Checkout.jsx"));
const OrderSuccess = lazy(() => import("./pages/OrderSuccess.jsx"));
const UserOrders = lazy(() => import("./pages/UserOrders.jsx"));
const ElectromartDashboard = lazy(() => import("./Admin/ElectromartDashboard.jsx"));
const CustomerManagement = lazy(() => import("./Admin/CustomerManagement.jsx"));
const DeviceManagement = lazy(() => import("./Admin/DeviceManagement.jsx"));
const DeviceEditor = lazy(() => import("./Admin/DeviceEditor.jsx"));
const Favorites = lazy(() => import("./pages/Favorites"));

const CART_STORAGE_KEY = "electromart-cart";

function App() {
  const products = useSelector((state) => state.products);
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user.currentUser);
  const favoritesKey = user?.email || "guest";
  const favorites = useSelector(
    (state) => state.user.favoritesByUser[favoritesKey] || EMPTY_LIST,
  );
  const toggleFavorite = (productId) => {
    const isFavorite = favorites.includes(productId);
    dispatch(favoriteToggled(productId));
    if (isFavorite) {
      toast.info("Removed from favorites.");
    } else {
      toast.success("Added to favorites.");
    }
  };
  const [cart, setCart] = useState(() =>
    loadFromStorage(CART_STORAGE_KEY, []).map(refreshStarterImage),
  );

  // Save cart whenever its state changes, so refresh keeps the items.
  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    if (product.stock <= 0) {
      toast.error("This product is out of stock.");
      return;
    }

    const existingItem = cart.find((item) => item.id === product.id);
    if (existingItem && existingItem.quantity >= product.stock) {
      toast.error("You have reached the available stock limit.");
      return;
    }

    // A new product gets quantity 1; an existing product gains one item.
    if (existingItem) {
      const updatedCart = cart.map((item) => {
        if (item.id === product.id) {
          return { ...product, quantity: item.quantity + 1 };
        }
        return item;
      });
      setCart(updatedCart);
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
    toast.success(`${product.name} added to cart.`);
  };

  const updateQuantity = (productId, change) => {
    const updatedCart = cart.map((item) => {
      if (item.id !== productId) {
        return item;
      }

      const newQuantity = item.quantity + change;
      if (newQuantity > item.stock) {
        return item;
      }
      return { ...item, quantity: newQuantity };
    });

    // Quantity zero means the item should disappear from the cart.
    setCart(updatedCart.filter((item) => item.quantity > 0));
  };

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <BrowserRouter>
      <ToastContainer position="bottom-center" autoClose={2600} />
      <Suspense fallback={<div className="route-loading" role="status">Loading page...</div>}>
        <Routes>
          <Route
            path="/"
            element={
              <Home
                products={products}
                onAddToCart={addToCart}
                cart={cart}
                cartCount={cartCount}
                favorites={favorites}
                onToggleFavorite={toggleFavorite}
              />
            }
          />
          <Route
            path="/cart"
            element={
              <Cart
                cart={cart}
                cartCount={cartCount}
                onUpdateQuantity={updateQuantity}
              />
            }
          />
          <Route
            path="/product/:id"
            element={
              <ProductDetails
                products={products}
                onAddToCart={addToCart}
                cart={cart}
                cartCount={cartCount}
                favorites={favorites}
                onToggleFavorite={toggleFavorite}
              />
            }
          />
          <Route path="/auth" element={<Auth cartCount={cartCount} />} />
          <Route path="/login" element={<Auth cartCount={cartCount} />} />
          <Route path="/register" element={<Auth cartCount={cartCount} />} />
          <Route path="/profile" element={<Profile cartCount={cartCount} />} />
          <Route
            path="/favorites"
            element={
              <Favorites
                products={products}
                favorites={favorites}
                onToggleFavorite={toggleFavorite}
                onAddToCart={addToCart}
                cart={cart}
                cartCount={cartCount}
              />
            }
          />
          <Route
            path="/unauthorized"
            element={<Unauthorized cartCount={cartCount} />}
          />
          <Route element={<Protect allowedRoles={["user", "seller", "admin"]} />}>
            <Route
              path="/checkout"
              element={
                <Checkout cart={cart} onClearCart={() => setCart([])} />
              }
            />
            <Route
              path="/order-success/:orderId"
              element={<OrderSuccess />}
            />
            <Route element={<ElectromartAdminLayout />}>
              <Route path="/user/dashboard" element={<UserOrders dashboard />} />
              <Route path="/user/orders" element={<UserOrders />} />
              <Route path="/user/orders/:orderId" element={<UserOrders />} />
              <Route element={<Protect allowedRoles={["admin", "seller"]} />}>
                <Route
                  path="/electromart/dashboard"
                  element={
                    <ElectromartDashboard
                      devices={products}
                      deviceLabel="devices"
                    />
                  }
                />
                <Route
                  path="/devices"
                  element={<DeviceManagement />}
                />
                <Route
                  path="/devices/add"
                  element={<DeviceEditor />}
                />
                <Route
                  path="/devices/:id/edit"
                  element={<DeviceEditor />}
                />
                <Route element={<Protect allowedRoles={["admin"]} />}>
                  <Route
                    path="/admin/customers"
                    element={<CustomerManagement />}
                  />
                </Route>
                <Route
                  path="/dashboard"
                  element={<Navigate to="/electromart/dashboard" replace />}
                />
                <Route
                  path="/product/list"
                  element={<Navigate to="/devices" replace />}
                />
                <Route
                  path="/Admin/ListProducts"
                  element={<Navigate to="/devices" replace />}
                />
                <Route
                  path="/admin/products/add"
                  element={<Navigate to="/devices/add" replace />}
                />
                <Route
                  path="/admin/users"
                  element={<Navigate to="/admin/customers" replace />}
                />
                <Route
                  path="/admin"
                  element={<Navigate to="/electromart/dashboard" replace />}
                />
              </Route>
            </Route>
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
