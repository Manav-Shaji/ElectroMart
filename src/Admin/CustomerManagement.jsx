import { useState } from "react";
import { Badge, Container, Form, Table } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { changeUserRole, changeUserStatus, DEMO_ADMIN_EMAIL } from "../redux/userSlice.js";

function CustomerManagement() {
  const dispatch = useDispatch();
  const users = useSelector((state) => state.user.users);
  const [statusFilter, setStatusFilter] = useState("All");
  const isActive = (user) => String(user.status).toLowerCase() !== "inactive";
  const activeCount = users.filter(isActive).length;
  let visibleUsers = users;
  if (statusFilter === "Active") {
    visibleUsers = users.filter(isActive);
  } else if (statusFilter !== "All") {
    visibleUsers = users.filter((user) => !isActive(user));
  }

  function handleStatusChange(user) {
    const status = isActive(user) ? "Inactive" : "Active";
    dispatch(changeUserStatus({ email: user.email, status }));
    toast.success(`${user.name || user.email} is now ${status.toLowerCase()}.`);
  }

  function handleRoleChange(email, role) {
    dispatch(changeUserRole({ email, role }));
    toast.success("User role updated.");
  }

  return (
    <main className="admin-page">
      <Container>
        <header className="account-page-heading">
          <p className="section-eyebrow">Administration</p>
          <h1>Customers</h1>
          <p>Manage account roles and access for registered customers.</p>
        </header>
        <div className="customer-status-toolbar">
          <div className="d-flex flex-wrap gap-2">
            <Badge bg="success">Active: {activeCount}</Badge>
            <Badge bg="secondary">Inactive: {users.length - activeCount}</Badge>
          </div>
          <Form.Group controlId="customer-status-filter">
            <Form.Label>Status</Form.Label>
            <Form.Select value={statusFilter} onChange={event => setStatusFilter(event.target.value)}>
              <option value="All">All statuses</option><option>Active</option><option>Inactive</option>
            </Form.Select>
          </Form.Group>
        </div>
        <div className="admin-table-panel">
          <div className="table-responsive">
            <Table bordered hover className="admin-table mb-0">
              <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Status</th></tr></thead>
              <tbody>
                {visibleUsers.length === 0 ? (
                  <tr><td colSpan={4} className="text-center">No matching users found.</td></tr>
                ) : visibleUsers.map((user) => {
                  const isProtectedAdmin = user.role === "admin" || user.email === DEMO_ADMIN_EMAIL;
                  const userIsActive = isActive(user);
                  return (
                  <tr key={user.email}>
                    <td>{user.name || user.fullName || "N/A"}</td>
                    <td>{user.email}</td>
                    <td>
                      <Form.Select aria-label={`Role for ${user.email}`} value={user.role || "user"}
                        disabled={isProtectedAdmin}
                        onChange={(event) => handleRoleChange(user.email, event.target.value)}>
                        <option value="user">User</option>
                        <option value="seller">Seller</option>
                        <option value="admin">Admin</option>
                      </Form.Select>
                    </td>
                    <td>
                      <Form.Check type="switch" className="customer-status-switch"
                        id={`customer-status-${user.email}`} label={userIsActive ? "Active" : "Inactive"}
                        checked={userIsActive} disabled={isProtectedAdmin}
                        aria-label={`Status for ${user.email}`} onChange={() => handleStatusChange(user)} />
                    </td>
                  </tr>
                  );
                })}
              </tbody>
            </Table>
          </div>
        </div>
      </Container>
    </main>
  );
}

export default CustomerManagement;
