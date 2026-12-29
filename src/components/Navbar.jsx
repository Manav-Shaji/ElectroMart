import { useState } from "react";
import { Container, Navbar, Nav, NavDropdown } from "react-bootstrap";
import { Heart, LogIn, LogOut, Moon, ShoppingCart, Sun, UserRound, Zap } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { NavLink, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { toggleTheme } from "../redux/themeSlice.js";
import { userLogout } from "../redux/userSlice.js";

function AppNavbar({ cartCount = 0 }) {
  const cartLabel = `Cart, ${cartCount} ${cartCount === 1 ? "item" : "items"}`;
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user.currentUser);
  const theme = useSelector((state) => state.theme.mode);
  const [expanded, setExpanded] = useState(false);
  const closeMenu = () => setExpanded(false);
  const dashboardPath = ["admin", "seller"].includes(user?.role)
    ? "/electromart/dashboard"
    : "/user/dashboard";
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(userLogout());
    toast.info("You have been logged out.");
    closeMenu();
    navigate("/");
  };

  return (
    <>
      <div className="announcement-bar">
        TECH FOR WORK, PLAY AND EVERYTHING IN BETWEEN
      </div>
      <Navbar expand="lg" className="store-nav" expanded={expanded} onToggle={setExpanded}>
        <Container>
          <Navbar.Brand as={NavLink} to="/" onClick={closeMenu}>
            <Zap className="brand-mark" aria-hidden="true" />
            ElectroMart
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="main-navbar" aria-label="Toggle navigation" />

          <Navbar.Collapse id="main-navbar">
            <Nav className="ms-auto">
              <Nav.Link as={NavLink} to="/" end onClick={closeMenu}>
                Discover
              </Nav.Link>
              <Nav.Link
                as={NavLink}
                to="/cart"
                onClick={closeMenu}
                aria-label={cartLabel}>
                <ShoppingCart size={19} aria-hidden="true" /> Cart
                <span className="cart-count" aria-hidden="true">
                  {cartCount}
                </span>
              </Nav.Link>
              <Nav.Link as={NavLink} to="/favorites" onClick={closeMenu}>
                <Heart size={19} aria-hidden="true" /> Favorites
              </Nav.Link>
              {user ? (
                <Nav.Link as="button" type="button" onClick={handleLogout} title="Logout" aria-label="Logout">
                  <LogOut size={22} aria-hidden="true" />
                </Nav.Link>
              ) : (
                <Nav.Link as={NavLink} to="/login" title="Login" aria-label="Login" onClick={closeMenu}>
                  <LogIn size={22} aria-hidden="true" />
                </Nav.Link>
              )}
              <button
                type="button"
                className="theme-toggle"
                onClick={() => dispatch(toggleTheme())}
                aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}>
                {theme === "light" ? <Moon size={20} aria-hidden="true" /> : <Sun size={20} aria-hidden="true" />}
              </button>
              {user && (
                <NavDropdown
                  title={user.name?.trim() ? (
                    <span className="dashboard-profile-initial">{user.name.trim().charAt(0).toUpperCase()}</span>
                  ) : <UserRound size={22} aria-hidden="true" />}
                  id="electromart-profile-menu"
                  aria-label="Profile menu"
                  align="end">
                  <NavDropdown.Item as={NavLink} to="/profile" onClick={closeMenu}>My Profile</NavDropdown.Item>
                  <NavDropdown.Item as={NavLink} to={dashboardPath} onClick={closeMenu}>Dashboard</NavDropdown.Item>
                </NavDropdown>
              )}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
}

export default AppNavbar;
