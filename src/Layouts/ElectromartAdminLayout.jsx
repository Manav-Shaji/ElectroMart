import { useSelector } from "react-redux";
import { Outlet } from "react-router-dom";
import ElectromartNavbar from "../Admin/components/ElectromartNavbar.jsx";
import ElectromartSideNavbar from "../Admin/components/ElectromartSideNavbar.jsx";

function ElectromartAdminLayout() {
  const theme = useSelector(state => state.theme.mode);
  return (
    <div className="dashboard-layout" data-bs-theme={theme}>
      <ElectromartSideNavbar />
      <div className="dashboard-main">
        <ElectromartNavbar />
        <Outlet />
      </div>
    </div>
  );
}

export default ElectromartAdminLayout;
