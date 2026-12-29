import { useState } from "react";
import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";
import { ChevronLeft, ChevronRight, Home, LayoutDashboard, Package, ShoppingBag, UsersRound } from "lucide-react";

function ElectromartSideNavbar() {
  const [isExpanded, setIsExpanded] = useState(() => window.matchMedia("(min-width: 992px)").matches);
  const currentUser = useSelector((state) => state.user.currentUser);
  const isStaff = ["admin", "seller"].includes(currentUser?.role);
  const links = [];
  if (isStaff) {
    links.push(
      { to: "/electromart/dashboard", label: "Dashboard", icon: LayoutDashboard },
      { to: "/devices", label: "Device catalog", icon: Package },
    );
    if (currentUser.role === "admin") {
      links.push({ to: "/admin/customers", label: "Customers", icon: UsersRound });
    }
  } else {
    links.push({ to: "/user/dashboard", label: "My Dashboard", icon: LayoutDashboard });
  }
  links.push(
    { to: "/user/orders", label: "My Orders", icon: ShoppingBag },
    { to: "/", label: "Back to store", icon: Home },
  );

  return (
    <aside className={`dashboard-sidebar ${isExpanded ? "dashboard-sidebar-expanded" : ""}`}>
      <button type="button" className="dashboard-sidebar-toggle"
        aria-expanded={isExpanded} aria-controls="dashboard-navigation"
        title={isExpanded ? "Collapse sidebar" : "Expand sidebar"}
        aria-label={isExpanded ? "Collapse sidebar" : "Expand sidebar"}
        onClick={() => setIsExpanded(!isExpanded)}>
        {isExpanded ? <ChevronLeft size={20} aria-hidden="true" /> : <ChevronRight size={20} aria-hidden="true" />}
      </button>
      <nav id="dashboard-navigation" aria-label="Dashboard navigation">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} end={to === "/"}
            aria-label={label} title={label}
            className={({ isActive }) => `dashboard-sidebar-link${isActive ? " active" : ""}`}>
            <Icon size={20} aria-hidden="true" />
            {isExpanded && <span>{label}</span>}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default ElectromartSideNavbar;
