import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { ArrowRight, LayoutDashboard, LogOut, Mail, MapPin, Pencil, Phone, ShoppingBag, UserRound, Wallet } from "lucide-react";

import { Badge, Card } from "react-bootstrap";
import AppNavbar from "../components/Navbar";

import { updateUserProfile, userLogout } from "../redux/userSlice.js";


const EMPTY_LIST = [];

function Profile({ cartCount }) {
  const user = useSelector((state) => state.user.currentUser);
  const users = useSelector((state) => state.user.users);
  const orders = useSelector((state) => state.orders || EMPTY_LIST);
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [profileError, setProfileError] = useState("");
  const navigate = useNavigate();

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name")).trim();

    if (!name) {
      setProfileError("Please enter a name that is not only whitespace.");
      setIsEditing(true);
      return;
    }

    setProfileError("");
    const email = String(formData.get("email")).trim().toLowerCase();
    const emailIsUsed = users.some(
      (account) => account.email !== user.email && account.email === email,
    );
    if (emailIsUsed) {
      setProfileError("An account already exists with this email.");
      setIsEditing(true);
      return;
    }

    dispatch(updateUserProfile({
      oldEmail: user.email,
      profile: {
      name,
      email,
      phone: String(formData.get("phone")).trim(),
      location: String(formData.get("location")).trim(),
      },
    }));
    setIsEditing(false);
    toast.success("Profile updated successfully.");
  };

  const handleLogout = () => {
    dispatch(userLogout());
    toast.info("You have been logged out.");
    navigate("/auth");
  };

  const handleCancel = () => {
    setProfileError("");
    setIsEditing(false);
  };

  const userOrders = orders
    .filter((order) => order.userEmail === user?.email)
    .sort((a, b) => new Date(b.date) - new Date(a.date));
  const totalOrders = userOrders.length;
  const totalSpent = userOrders.reduce(
    (total, order) => total + Number(order.totalAmount || 0),
    0,
  );
  const recentOrders = userOrders.slice(0, 3);

  const firstName = user.name.split(" ")[0];
  const roleLabel = user.role === "admin" ? "Admin" : user.role === "seller" ? "Seller" : "Member";
  const dashboardPath = ["admin", "seller"].includes(user.role) ? "/electromart/dashboard" : "/user/dashboard";
  const initials = user.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <>
      <AppNavbar cartCount={cartCount} />
      <main className="profile-page">
        <header className="tech-profile-hero">
          <div className="profile-avatar" aria-hidden="true">{initials}</div>
          <div className="tech-profile-hero-copy">
            <span className="tech-profile-kicker">MY ELECTROMART</span>
            <h1>Good to see you, {firstName}.</h1>
            <p>{user.email}</p>
          </div>
          <Badge className="tech-profile-badge">{roleLabel}</Badge>
        </header>

        <section className="profile-layout tech-profile-layout" aria-label="Profile">
          <aside className="profile-summary tech-profile-menu">
            <h2>Account menu</h2>
            <Link to={dashboardPath} className="tech-profile-nav"><LayoutDashboard size={19} aria-hidden="true" /> My dashboard <ArrowRight size={15} className="ms-auto" aria-hidden="true" /></Link>
            <Link to="/user/orders" className="tech-profile-nav"><ShoppingBag size={19} aria-hidden="true" /> My orders <ArrowRight size={15} className="ms-auto" aria-hidden="true" /></Link>
            <button type="button" className="profile-logout" onClick={handleLogout}><LogOut aria-hidden="true" /> Logout</button>
          </aside>

          <div className="tech-profile-content">
            <div className="tech-profile-stats">
              <Card className="tech-profile-stat"><Card.Body><span className="tech-profile-stat-icon"><ShoppingBag size={20} aria-hidden="true" /></span><div><span>Orders placed</span><strong>{totalOrders}</strong></div></Card.Body></Card>
              <Card className="tech-profile-stat"><Card.Body><span className="tech-profile-stat-icon"><Wallet size={20} aria-hidden="true" /></span><div><span>Total spent</span><strong>₹{totalSpent.toLocaleString("en-IN")}</strong></div></Card.Body></Card>
            </div>
          <div className="profile-details">
            <div className="profile-details__header">
              <div>
                <span>Personal information</span>
                <h2>Profile details</h2>
              </div>
              {!isEditing && (
                <button type="button" className="profile-edit" onClick={() => setIsEditing(true)}>
                  <Pencil size={16} aria-hidden="true" /> Edit profile
                </button>
              )}
            </div>

            {isEditing ? (
              <form className="profile-form" onSubmit={handleSubmit}>
                {profileError && (
                  <p className="profile-error" role="alert">{profileError}</p>
                )}
                <div className="profile-field">
                  <label htmlFor="profile-name">Full name</label>
                  <input id="profile-name" name="name" defaultValue={user.name} required />
                </div>
                <div className="profile-field">
                  <label htmlFor="profile-email">Email address</label>
                  <input id="profile-email" name="email" type="email" defaultValue={user.email} required />
                </div>
                <div className="profile-field">
                  <label htmlFor="profile-phone">Phone</label>
                  <input id="profile-phone" name="phone" type="tel" defaultValue={user.phone} placeholder="Add phone number" />
                </div>
                <div className="profile-field">
                  <label htmlFor="profile-location">Location</label>
                  <input id="profile-location" name="location" defaultValue={user.location} placeholder="City, Country" />
                </div>
                <div className="profile-form__actions">
                  <button type="button" className="profile-cancel" onClick={handleCancel}>Cancel</button>
                  <button type="submit" className="button-primary">Save changes</button>
                </div>
              </form>
            ) : (
              <dl className="profile-data">
                <div>
                  <dt><UserRound size={17} aria-hidden="true" /> Full name</dt>
                  <dd>{user.name}</dd>
                </div>
                <div>
                  <dt><Mail size={17} aria-hidden="true" /> Email address</dt>
                  <dd>{user.email}</dd>
                </div>
                <div>
                  <dt><Phone size={17} aria-hidden="true" /> Phone</dt>
                  <dd>{user.phone || "Not added"}</dd>
                </div>
                <div>
                  <dt><MapPin size={17} aria-hidden="true" /> Location</dt>
                  <dd>{user.location || "Not added"}</dd>
                </div>
              </dl>
            )}
          </div>
          </div>
        </section>

        {recentOrders.length > 0 && (
          <section className="profile-orders" aria-labelledby="recent-orders">
            <div className="profile-orders__header">
              <div>
                <span>My account</span>
                <h2 id="recent-orders">Recent orders</h2>
              </div>
              <button
                type="button"
                className="profile-edit"
                onClick={() => navigate("/")}>
                Continue shopping
              </button>
            </div>
            <div className="profile-order-list">
              {recentOrders.map((order) => (
                <div className="profile-order-row" key={order.id}>
                  <div>
                    <Link to={`/user/orders/${encodeURIComponent(order.id)}`} className="tech-profile-order-link">{order.id} <ArrowRight size={15} aria-hidden="true" /></Link>
                    <span>{new Date(order.date).toLocaleString("en-IN")}</span>
                  </div>
                  <div>
                    <strong>{order.totalItems} items</strong>
                    <span>
                      ₹{order.totalAmount.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
      <footer className="store-footer">ElectroMart — tech for everyday life.</footer>
    </>
  );
}

export default Profile;
