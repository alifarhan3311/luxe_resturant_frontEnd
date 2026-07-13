import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  FiGrid, FiBook, FiShoppingBag, FiCalendar, FiUsers, FiStar,
  FiImage, FiTag, FiSettings, FiLogOut, FiMenu,
} from "react-icons/fi";
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";

const links = [
  { to: "/admin", label: "Dashboard", icon: FiGrid, end: true },
  { to: "/admin/menu", label: "Menu Management", icon: FiBook },
  { to: "/admin/orders", label: "Orders", icon: FiShoppingBag },
  { to: "/admin/reservations", label: "Reservations", icon: FiCalendar },
  { to: "/admin/customers", label: "Customers", icon: FiUsers },
  { to: "/admin/reviews", label: "Reviews", icon: FiStar },
  { to: "/admin/gallery", label: "Gallery", icon: FiImage },
  { to: "/admin/coupons", label: "Coupons", icon: FiTag },
  { to: "/admin/settings", label: "Settings", icon: FiSettings },
];

const AdminLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen flex bg-charcoal">
      <aside
        className={`${
          sidebarOpen ? "w-64" : "w-0 lg:w-20"
        } transition-all duration-300 bg-charcoal-light border-r border-white/5 overflow-hidden shrink-0`}
      >
        <div className="p-6 flex items-center justify-between">
          {sidebarOpen && <span className="font-display text-2xl text-gold tracking-widest">LUXE</span>}
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-ivory/60 hover:text-gold">
            <FiMenu />
          </button>
        </div>
        <nav className="px-3 space-y-1">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-colors ${
                  isActive ? "bg-gold text-charcoal font-semibold" : "text-ivory/60 hover:bg-white/5"
                }`
              }
            >
              <link.icon size={18} />
              {sidebarOpen && link.label}
            </NavLink>
          ))}
          <button
            onClick={() => { logout(); navigate("/"); }}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-red-400 hover:bg-white/5 w-full mt-4"
          >
            <FiLogOut size={18} />
            {sidebarOpen && "Logout"}
          </button>
        </nav>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 border-b border-white/5 flex items-center justify-between px-6 bg-charcoal-light/50">
          <h1 className="text-ivory/80 text-sm">Welcome back, <span className="text-gold">{user?.name}</span></h1>
        </header>
        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
