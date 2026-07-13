import { NavLink, Outlet } from "react-router-dom";
import { motion } from "framer-motion";
import { FiUser, FiShoppingBag, FiCalendar, FiHeart, FiMapPin, FiLock } from "react-icons/fi";
import TextReveal from "../../components/TextReveal";

const tabs = [
  { to: "/dashboard",               label: "Profile",         icon: FiUser,        end: true },
  { to: "/dashboard/orders",        label: "My Orders",       icon: FiShoppingBag            },
  { to: "/dashboard/reservations",  label: "Reservations",    icon: FiCalendar               },
  { to: "/dashboard/wishlist",      label: "Wishlist",        icon: FiHeart                  },
  { to: "/dashboard/addresses",     label: "Addresses",       icon: FiMapPin                 },
  { to: "/dashboard/password",      label: "Change Password", icon: FiLock                   },
];

const CustomerDashboard = () => {
  return (
    <div className="pt-32 pb-20 max-w-7xl mx-auto px-6">
      <TextReveal
        text="My Dashboard"
        className="font-display text-4xl text-ivory font-semibold mb-10"
        stagger={0.08}
      />

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0   }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="glass rounded-2xl p-4 h-fit space-y-1"
        >
          {tabs.map((tab, i) => (
            <motion.div
              key={tab.to}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0   }}
              transition={{ delay: 0.1 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              <NavLink
                to={tab.to}
                end={tab.end}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all duration-200 ${
                    isActive
                      ? "bg-gold text-charcoal font-semibold shadow-gold"
                      : "text-ivory/60 hover:bg-white/5 hover:text-ivory"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <motion.span
                      animate={{ scale: isActive ? 1.15 : 1 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <tab.icon size={15} />
                    </motion.span>
                    {tab.label}
                  </>
                )}
              </NavLink>
            </motion.div>
          ))}
        </motion.div>

        {/* Content area */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0   }}
          transition={{ delay: 0.2, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-3"
        >
          <Outlet />
        </motion.div>
      </div>
    </div>
  );
};

export default CustomerDashboard;
