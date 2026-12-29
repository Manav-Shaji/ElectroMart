import { Badge, Card, Col, Container, Form, Row, Table } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { Boxes, PackageCheck, ShoppingBag, TriangleAlert } from "lucide-react";
import { Link } from "react-router-dom";
import { updateOrderItemStatus } from "../redux/ordersSlice.js";
import { getItemStatus, getReceivedOrders, ORDER_STATUSES } from "../utils/orders.js";

function ElectromartDashboard({ devices = [], deviceLabel = "devices" }) {
  const currentUser = useSelector((state) => state.user.currentUser);
  const users = useSelector((state) => state.user.users);
  const orders = useSelector((state) => state.orders);
  const dispatch = useDispatch();
  const isAdmin = currentUser?.role === "admin";
  const visibleDevices = isAdmin
    ? devices
    : devices.filter((device) => device.sellerEmail === currentUser?.email);
  const receivedOrders = getReceivedOrders(orders, currentUser)
    .slice().sort((a, b) => new Date(b.date) - new Date(a.date));
  const lowStock = visibleDevices.filter((device) => device.stock <= 5);
  const metrics = [
    { label: "Devices listed", value: visibleDevices.length, icon: Boxes },
    { label: "Units in stock", value: visibleDevices.reduce((total, device) => total + Number(device.stock || 0), 0), icon: PackageCheck },
    { label: "Low-stock devices", value: lowStock.length, icon: TriangleAlert },
    { label: "Received orders", value: receivedOrders.length, icon: ShoppingBag },
  ];

  function handleStatusChange(orderId, itemId, status) {
    dispatch(updateOrderItemStatus({ orderId, itemId, status, user: currentUser }));
  }

  return (
    <main className="admin-page">
      <Container>
        <header className="account-page-heading mb-4">
          <p className="section-eyebrow">Store operations</p>
          <h1>{isAdmin ? "Admin dashboard" : "Seller dashboard"}</h1>
          <p>{isAdmin ? "All store activity and inventory." : "Your catalog and received order items only."}</p>
          <Link to="/devices" className="btn btn-outline-primary">Manage {deviceLabel}</Link>
        </header>
        <Row className="g-3 mb-4">
          {metrics.map(({ label, value, icon: Icon }) => (
            <Col xs={12} sm={6} lg={3} key={label}>
              <div className="admin-table-panel p-3 h-100">
                <Icon size={24} aria-hidden="true" />
                <p className="mb-1 mt-2">{label}</p>
                <strong className="fs-3">{value}</strong>
              </div>
            </Col>
          ))}
        </Row>
        <section className="admin-table-panel mb-4" aria-labelledby="received-orders-heading">
          <div className="p-3">
            <h2 id="received-orders-heading" className="h4">Received orders</h2>
            <p className="mb-0">Update each device's fulfilment status separately.</p>
          </div>
          {receivedOrders.length === 0 ? (
            <p className="p-3 mb-0">No received orders yet.</p>
          ) : (
            <div className="table-responsive">
              <Table hover className="admin-table mb-0 align-middle">
                <thead><tr><th>Order</th><th>Customer</th><th>Device</th><th>Quantity</th><th>Subtotal</th><th>Status</th></tr></thead>
                <tbody>
                  {receivedOrders.map((order) => order.items.map((item) => (
                    <tr key={order.id + "-" + item.id}>
                      <td>{order.id}<small className="d-block">{new Date(order.date).toLocaleString("en-IN")}</small></td>
                      <td>{order.shippingDetails?.fullName || "Customer"}<small className="d-block">{order.userEmail}</small></td>
                      <td>{item.name}</td>
                      <td>{item.quantity}</td>
                      <td>₹{(item.price * item.quantity).toLocaleString("en-IN")}</td>
                      <td>
                        <Form.Select size="sm" aria-label={`Status for ${item.name} in ${order.id}`}
                          value={getItemStatus(item, order)}
                          onChange={(event) => handleStatusChange(order.id, item.id, event.target.value)}>
                          {ORDER_STATUSES.map((status) => <option key={status}>{status}</option>)}
                        </Form.Select>
                      </td>
                    </tr>
                  )))}
                </tbody>
              </Table>
            </div>
          )}
        </section>
        {isAdmin && (
          <section className="mb-4" aria-labelledby="accounts-heading">
            <h2 id="accounts-heading" className="h4">Accounts by role</h2>
            <Row className="g-3">
              {["user", "seller", "admin"].map((role) => (
                <Col xs={12} sm={4} key={role}>
                  <div className="admin-table-panel p-3">
                    <p className="text-capitalize mb-1">{role}s</p>
                    <strong className="fs-3">{users.filter((account) => account.role === role).length}</strong>
                  </div>
                </Col>
              ))}
            </Row>
          </section>
        )}
        <Card className="admin-table-panel">
          <Card.Header className="d-flex justify-content-between align-items-center gap-2">
            <h2 className="h5 mb-0">Low-stock devices</h2>
            <Badge bg={lowStock.length ? "warning" : "success"}>{lowStock.length}</Badge>
          </Card.Header>
          {lowStock.length === 0 ? <p className="p-3 mb-0">No devices have five or fewer units.</p> : (
            <div className="table-responsive">
              <Table className="admin-table mb-0">
                <thead><tr><th>Device</th><th>Brand</th><th>Remaining</th></tr></thead>
                <tbody>{lowStock.map((device) => <tr key={device.id}><td>{device.name}</td><td>{device.brand}</td><td>{device.stock}</td></tr>)}</tbody>
              </Table>
            </div>
          )}
        </Card>
      </Container>
    </main>
  );
}

export default ElectromartDashboard;
