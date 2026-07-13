import { useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AnimatePresence } from "framer-motion";

import Loader from "./components/Loader";
import PublicLayout from "./components/PublicLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import PageTransition from "./components/PageTransition";

import Home from "./pages/Home";
import About from "./pages/About";
import Menu from "./pages/Menu";
import Gallery from "./pages/Gallery";
import Reservation from "./pages/Reservation";
import Contact from "./pages/Contact";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import NotFound from "./pages/NotFound";

import CustomerDashboard from "./pages/dashboard/CustomerDashboard";
import Profile from "./pages/dashboard/Profile";
import MyOrders from "./pages/dashboard/MyOrders";
import MyReservations from "./pages/dashboard/MyReservations";
import Wishlist from "./pages/dashboard/Wishlist";
import Addresses from "./pages/dashboard/Addresses";
import ChangePassword from "./pages/dashboard/ChangePassword";

import AdminLayout from "./pages/admin/AdminLayout";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminMenu from "./pages/admin/AdminMenu";
import AdminOrders from "./pages/admin/AdminOrders";
import AdminReservations from "./pages/admin/AdminReservations";
import AdminCustomers from "./pages/admin/AdminCustomers";
import AdminReviews from "./pages/admin/AdminReviews";
import AdminGallery from "./pages/admin/AdminGallery";
import AdminCoupons from "./pages/admin/AdminCoupons";
import AdminSettings from "./pages/admin/AdminSettings";

// Wrap a page in PageTransition
const T = ({ children }) => <PageTransition>{children}</PageTransition>;

function App() {
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#161618",
            color:      "#F5F3EE",
            border:     "1px solid rgba(212,175,55,0.3)",
            cursor:     "default",
          },
        }}
      />

      {/* Initial loader */}
      <AnimatePresence>{loading && <Loader />}</AnimatePresence>

      {/* Page-level transitions — keyed by pathname */}
      <AnimatePresence mode="wait" initial={false}>
        <Routes location={location} key={location.pathname}>
          <Route element={<PublicLayout />}>
            <Route path="/"          element={<T><Home /></T>} />
            <Route path="/about"     element={<T><About /></T>} />
            <Route path="/menu"      element={<T><Menu /></T>} />
            <Route path="/gallery"   element={<T><Gallery /></T>} />
            <Route path="/reservation" element={<T><Reservation /></T>} />
            <Route path="/contact"   element={<T><Contact /></T>} />
            <Route path="/cart"      element={<T><Cart /></T>} />
            <Route path="/checkout"  element={<T><ProtectedRoute><Checkout /></ProtectedRoute></T>} />
            <Route path="/login"     element={<T><Login /></T>} />
            <Route path="/signup"    element={<T><Signup /></T>} />
            <Route path="/forgot-password" element={<T><ForgotPassword /></T>} />
            <Route path="/reset-password/:resettoken" element={<T><ResetPassword /></T>} />

            <Route
              path="/dashboard"
              element={
                <T>
                  <ProtectedRoute>
                    <CustomerDashboard />
                  </ProtectedRoute>
                </T>
              }
            >
              <Route index         element={<Profile />} />
              <Route path="orders"       element={<MyOrders />} />
              <Route path="reservations" element={<MyReservations />} />
              <Route path="wishlist"     element={<Wishlist />} />
              <Route path="addresses"    element={<Addresses />} />
              <Route path="password"     element={<ChangePassword />} />
            </Route>
          </Route>

          <Route
            path="/admin"
            element={
              <ProtectedRoute roles={["admin", "employee"]}>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index                    element={<AdminDashboard />} />
            <Route path="menu"              element={<AdminMenu />} />
            <Route path="orders"            element={<AdminOrders />} />
            <Route path="reservations"      element={<AdminReservations />} />
            <Route path="customers"         element={<AdminCustomers />} />
            <Route path="reviews"           element={<AdminReviews />} />
            <Route path="gallery"           element={<AdminGallery />} />
            <Route path="coupons"           element={<AdminCoupons />} />
            <Route path="settings"          element={<AdminSettings />} />
          </Route>

          <Route path="*" element={<T><NotFound /></T>} />
        </Routes>
      </AnimatePresence>
    </>
  );
}

export default App;
