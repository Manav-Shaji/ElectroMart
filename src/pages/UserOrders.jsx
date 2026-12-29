import { Badge, Button, Col, Container, Row, Table } from "react-bootstrap";
import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { getItemStatus, getOrderStatus, getUserOrders } from "../utils/orders.js";

function UserOrders({ dashboard = false }) {
  const user = useSelector((state) => state.user.currentUser);
  const orders = useSelector((state) => state.orders);
  const { orderId } = useParams();
  const myOrders = getUserOrders(orders, user);
  const selected = myOrders.find((order) => order.id === orderId);
  const shownOrders = dashboard ? myOrders.slice(0, 3) : myOrders;
  const metrics = [
    { label: "Orders placed", value: myOrders.length },
    { label: "Cancelled orders", value: myOrders.filter((order) => getOrderStatus(order) === "CANCELLED").length },
    { label: "Items ordered", value: myOrders.reduce((sum, order) => sum + order.totalItems, 0) },
    { label: "Total order value", value: "₹" + myOrders.reduce((sum, order) => sum + order.totalAmount, 0).toLocaleString("en-IN") },
  ];
  return (
      <main className="admin-page">
        <Container>
          <header className="account-page-heading mb-4">
            <p className="section-eyebrow">My account</p>
            <h1>{dashboard ? `Welcome back, ${user.name}` : orderId ? "Order details" : "My orders"}</h1>
          </header>
          {dashboard && (
            <Row className="g-3 mb-4">
              {metrics.map(({ label, value }) => (
                <Col xs={12} sm={6} lg={3} key={label}>
                  <div className="admin-table-panel p-3 h-100">
                    <p className="mb-1">{label}</p><strong className="fs-3">{value}</strong>
                  </div>
                </Col>
              ))}
            </Row>
          )}
          {orderId ? (
            selected ? (
              <section className="admin-table-panel p-3">
                <h2>{selected.id}</h2>
                <p>{new Date(selected.date).toLocaleString("en-IN")} · <Badge>{getOrderStatus(selected)}</Badge></p>
                <p>Payment: {selected.paymentMethod || "Not recorded"}</p>
                <p>Delivery: {[selected.shippingDetails?.fullName, selected.shippingDetails?.address, selected.shippingDetails?.city, selected.shippingDetails?.state, selected.shippingDetails?.postalCode].filter(Boolean).join(", ") || "Not recorded"}</p>
                <div className="table-responsive">
                  <Table className="admin-table align-middle">
                    <thead><tr><th>Device</th><th>Quantity</th><th>Price</th><th>Subtotal</th><th>Status</th></tr></thead>
                    <tbody>{(selected.items || []).map((item) => (
                      <tr key={item.id}><td>{item.name}</td><td>{item.quantity}</td><td>₹{item.price.toLocaleString("en-IN")}</td><td>₹{(item.price * item.quantity).toLocaleString("en-IN")}</td><td>{getItemStatus(item, selected)}</td></tr>
                    ))}</tbody>
                  </Table>
                </div>
                <p className="fw-bold mb-0">Total: ₹{selected.totalAmount.toLocaleString("en-IN")}</p>
              </section>
            ) : <div className="admin-table-panel p-4"><h2>Order not found</h2><p>Only orders from your account can be viewed here.</p></div>
          ) : (
            <section className="admin-table-panel p-3">
              <h2>{dashboard ? "Recent orders" : "Order history"}</h2>
              {shownOrders.length === 0 ? (
                <div className="py-3"><p>No orders yet.</p><Button as={Link} to="/">Explore devices</Button></div>
              ) : (
                <div className="table-responsive">
                  <Table hover className="admin-table align-middle mb-0">
                    <thead><tr><th>Order</th><th>Date</th><th>Items</th><th>Status</th><th>Total</th><th>Details</th></tr></thead>
                    <tbody>{shownOrders.map((order) => (
                      <tr key={order.id}><td>{order.id}</td><td>{new Date(order.date).toLocaleString("en-IN")}</td><td>{order.totalItems}</td><td><Badge>{getOrderStatus(order)}</Badge></td><td>₹{order.totalAmount.toLocaleString("en-IN")}</td><td><Link to={`/user/orders/${encodeURIComponent(order.id)}`}>View order</Link></td></tr>
                    ))}</tbody>
                  </Table>
                </div>
              )}
              {dashboard && <Link className="d-inline-block mt-3" to="/user/orders">View all orders</Link>}
            </section>
          )}
        </Container>
      </main>
  );
}

export default UserOrders;
