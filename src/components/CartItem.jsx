import { Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

function CartItem({ item, onUpdateQuantity }) {
  return (
    <Card as="article" className="cart-item">
      <Card.Body className="compact-cart-row">
        <Link to={`/product/${item.id}`} className="cart-image-wrap" aria-label={`View ${item.name}`}>
          <Card.Img src={item.image} alt="" className="cart-image" loading="lazy" decoding="async" />
        </Link>
        <div className="compact-cart-product">
          <h2><Link to={`/product/${item.id}`}>{item.name}</Link></h2>
          <p className="cart-item__brand">{item.brand}</p>
          <strong>₹{item.price.toLocaleString("en-IN")}</strong>
        </div>
        <div className="quantity-controls" role="group" aria-label={`Quantity: ${item.quantity}`}>
          <Button variant="outline-secondary" aria-label={`Remove one ${item.name} from cart`} onClick={() => onUpdateQuantity(item.id, -1)}>−</Button>
          <span className="quantity-value" aria-live="polite">{item.quantity}</span>
          <Button variant="outline-secondary" disabled={item.quantity >= item.stock} aria-label={`Add one ${item.name} to cart`} onClick={() => onUpdateQuantity(item.id, 1)}>+</Button>
        </div>
        <div className="compact-cart-total">
          <small>Item total</small>
          <strong className="cart-line-total">₹{(item.price * item.quantity).toLocaleString("en-IN")}</strong>
        </div>
      </Card.Body>
    </Card>
  );
}

export default CartItem;
