import { NavLink, Outlet } from "react-router-dom";
import { FiUser, FiShoppingBag, FiCalendar, FiHeart, FiMapPin, FiLock } from "react-icons/fi";

const tabs = [
  { to: "/dashboard", label: "Profile", icon: FiUser, end: true },
  { to: "/dashboard/orders", label: "My Orders", icon: FiShoppingBag },
  { to: "/dashboard/reservations", label: "Reservations", icon: FiCalendar },
  { to: "/dashboard/wishlist", label: "Wishlist", icon: FiHeart },
  { to: "/dashboard/addresses", label: "Addresses", icon: FiMapPin },
  { to: "/dashboard/password", label: "Change Password", icon: FiLock },
];

const CustomerDashboard = () => {
  return (
    <div className="pt-32 pb-20 max-w-7xl mx-auto px-6">
      <h1 className="font-display text-4xl text-ivory font-semibold mb-10">
        My <span className="text-gold italic">Dashboard</span>
      </h1>
      <div className="grid lg:grid-cols-4 gap-8">
        <div className="glass rounded-2xl p-4 h-fit space-y-1">
          {tabs.map((tab) => (
            <NavLink
              key={tab.to}
              to={tab.to}
              end={tab.end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-colors ${
                  isActive ? "bg-gold text-charcoal font-semibold" : "text-ivory/60 hover:bg-white/5"
                }`
              }
            >
              <tab.icon size={16} /> {tab.label}
            </NavLink>
          ))}
        </div>
        <div className="lg:col-span-3">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default CustomerDashboard;
