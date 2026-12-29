import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { LogOut, UserRound, Zap } from "lucide-react";
import { toast } from "react-toastify";
import { userLogout } from "../../redux/userSlice.js";

function ElectromartNavbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  function handleLogout() {
    dispatch(userLogout());
    toast.info("You have been logged out.");
    navigate("/");
  }

  return (
    <header className="dashboard-topbar">
      <Link to="/" className="dashboard-brand" aria-label="ElectroMart home"><Zap size={22} aria-hidden="true" /><span>ElectroMart</span></Link>
      <nav aria-label="Account actions">
        <Link to="/profile" title="My Profile" aria-label="My Profile">
          <UserRound size={20} aria-hidden="true" /> <span>My Profile</span>
        </Link>
        <button type="button" onClick={handleLogout} title="Sign out" aria-label="Sign out">
          <LogOut size={20} aria-hidden="true" /> <span>Sign out</span>
        </button>
      </nav>
    </header>
  );
}

export default ElectromartNavbar;
