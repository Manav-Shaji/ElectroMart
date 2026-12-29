export const ORDER_STATUSES = ["PLACED", "CONFIRMED", "SHIPPED", "DELIVERED", "CANCELLED"];

export function getItemStatus(item, order) {
  return item.status || order.orderStatus || "PLACED";
}

export function getOrderStatus(order) {
  const statuses = (order.items || []).map((item) => getItemStatus(item, order));
  if (!statuses.length) return order.orderStatus || "PLACED";
  return statuses.every((status) => status === statuses[0]) ? statuses[0] : "MIXED";
}

export function getReceivedOrders(orders, user) {
  if (!user) return [];
  if (user.role === "admin") return orders;
  if (user.role !== "seller") return [];

  // A seller sees only their own items, not items sold by another seller.
  const receivedOrders = [];
  for (const order of orders) {
    const sellerItems = (order.items || []).filter(
      (item) => item.sellerEmail === user.email,
    );
    if (sellerItems.length > 0) {
      receivedOrders.push({ ...order, items: sellerItems });
    }
  }
  return receivedOrders;
}

export function getUserOrders(orders, user) {
  if (!user) return [];
  return orders.filter((order) => order.userEmail === user.email)
    .sort((a, b) => new Date(b.date) - new Date(a.date));
}
