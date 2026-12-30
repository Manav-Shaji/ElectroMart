import { useState } from "react";
import { Formik } from "formik";
import * as Yup from "yup";
import {
  Button,
  Col,
  Container,
  Form,
  Row,
} from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { orderPlaced } from "../redux/ordersSlice.js";
import { stockPurchased } from "../redux/productsSlice.js";
import { calculateCartTotals } from "../utils/checkout.js";

const checkoutSchema = Yup.object({
  fullName: Yup.string().trim().required("Full name is required"),
  phone: Yup.string()
    .trim()
    .matches(/^(?=.*\d)[0-9+\s-]{7,15}$/, "Enter a valid phone number")
    .required("Phone number is required"),
  address: Yup.string().trim().required("Street address is required"),
  city: Yup.string().trim().required("City is required"),
  state: Yup.string().trim().required("State is required"),
  postalCode: Yup.string()
    .trim()
    .matches(/^[A-Za-z0-9][A-Za-z0-9 -]{3,9}$/, "Enter a valid postal code")
    .required("Postal code is required"),
  paymentMethod: Yup.string().required("Select a payment method"),
});

// All delivery fields read their values and validation messages from Formik.
function DeliveryField({ form, id, name, label, type, as, rows }) {
  return (
    <Form.Group controlId={id}>
      <Form.Label>{label}</Form.Label>
      <Form.Control
        name={name}
        type={type}
        as={as}
        rows={rows}
        value={form.values[name]}
        onChange={form.handleChange}
        onBlur={form.handleBlur}
        isInvalid={form.touched[name] && Boolean(form.errors[name])}
      />
      <Form.Control.Feedback type="invalid">
        {form.errors[name]}
      </Form.Control.Feedback>
    </Form.Group>
  );
}

function Checkout({ cart, onClearCart }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const products = useSelector((state) => state.products);
  const user = useSelector((state) => state.user.currentUser);
  const [submissionStarted, setSubmissionStarted] = useState(false);
  // Use the latest catalog prices and stock when checking out.
  const detailedCart = cart.map((item) => {
    const product = products.find((device) => device.id === item.id);
    return {
      ...item,
      product,
      currentItem: product || item,
    };
  });
  const pricedCart = detailedCart.map((item) => ({
    ...item,
    price: item.currentItem.price,
  }));
  const totals = calculateCartTotals(pricedCart);

  const handleSubmit = (values, { setSubmitting }) => {
    if (submissionStarted) {
      return;
    }
    setSubmissionStarted(true);
    // Recheck stock before creating an order so unavailable items cannot be purchased.
    const unavailableItem = detailedCart.find(
      (item) => !item.product || item.quantity > item.product.stock,
    );
    if (unavailableItem) {
      toast.error(
        `${unavailableItem.name} is no longer available in that quantity.`,
      );
      setSubmissionStarted(false);
      setSubmitting(false);
      return;
    }

    const items = detailedCart.map(({ product, quantity }) => ({
      id: product.id,
      name: product.name,
      brand: product.brand,
      image: product.image,
      price: product.price,
      quantity,
      sellerEmail: product.sellerEmail || null,
      status: "PLACED",
    }));
    const order = {
      id: `EM-${Date.now()}`,
      userEmail: user.email,
      date: new Date().toISOString(),
      items,
      totalItems: totals.totalItems,
      totalAmount: totals.subtotal,
      orderStatus: "PLACED",
      shippingDetails: {
        fullName: values.fullName.trim(),
        phone: values.phone.trim(),
        address: values.address.trim(),
        city: values.city.trim(),
        state: values.state.trim(),
        postalCode: values.postalCode.trim(),
      },
      paymentMethod: values.paymentMethod,
    };

    dispatch(stockPurchased(items));
    dispatch(orderPlaced(order));
    onClearCart();
    navigate(`/order-success/${encodeURIComponent(order.id)}`);
    setSubmitting(false);
  };

  if (cart.length === 0) {
    return (
      <main className="checkout-page">
        <Container>
          <section className="checkout-empty">
            <h1>Your cart is empty</h1>
            <p>Add a device before checking out.</p>
            <Button as={Link} to="/" variant="primary">
              Explore devices
            </Button>
          </section>
        </Container>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <Container>
        <header className="account-page-heading">
          <p className="eyebrow">Final review</p>
          <h1>Checkout</h1>
        </header>
        <Formik
          initialValues={{
            fullName: user.fullName || user.name || "",
            phone: user.phone || "",
            address: user.location || "",
            city: "",
            state: "",
            postalCode: "",
            paymentMethod: "Cash on Delivery",
          }}
          validationSchema={checkoutSchema}
          onSubmit={handleSubmit}>
          {(form) => (
            <Form noValidate onSubmit={form.handleSubmit}>
              <Row className="g-4">
                <Col lg={7}>
                  <section className="checkout-panel">
                    <h2>Delivery details</h2>
                    <Row className="g-3">
                      <Col sm={6}>
                        <DeliveryField form={form} id="electromart-full-name" name="fullName" label="Full name" />
                      </Col>
                      <Col sm={6}>
                        <DeliveryField form={form} id="electromart-phone" name="phone" label="Phone number" type="tel" />
                      </Col>
                      <Col xs={12}>
                        <DeliveryField form={form} id="electromart-address" name="address" label="Street address" as="textarea" rows={2} />
                      </Col>
                      <Col sm={4}>
                        <DeliveryField form={form} id="electromart-city" name="city" label="City" />
                      </Col>
                      <Col sm={4}>
                        <DeliveryField form={form} id="electromart-state" name="state" label="State" />
                      </Col>
                      <Col sm={4}>
                        <DeliveryField form={form} id="electromart-postal-code" name="postalCode" label="Postal code" />
                      </Col>
                    </Row>
                    <fieldset className="checkout-payment">
                      <legend>Payment method</legend>
                      <Form.Check
                        type="radio"
                        id="electromart-cash-on-delivery"
                        name="paymentMethod"
                        label="Cash on Delivery"
                        value="Cash on Delivery"
                        checked={
                          form.values.paymentMethod === "Cash on Delivery"
                        }
                        onChange={form.handleChange}
                      />
                      <p className="text-muted mb-0">
                        This demo does not process online payments.
                      </p>
                    </fieldset>
                  </section>
                </Col>
                <Col lg={5}>
                  <aside className="checkout-panel checkout-summary">
                    <h2>Order summary</h2>
                    {detailedCart.map(({ id, quantity, currentItem }) => (
                      <div className="checkout-item" key={id}>
                        <img src={currentItem.image} alt={currentItem.name}  loading="lazy" decoding="async" />
                        <div>
                          <strong>{currentItem.name}</strong>
                          <span>
                            {quantity} × ₹
                            {currentItem.price.toLocaleString("en-IN")}
                          </span>
                        </div>
                        <strong>
                          ₹
                          {(currentItem.price * quantity).toLocaleString(
                            "en-IN",
                          )}
                        </strong>
                      </div>
                    ))}
                    <div className="checkout-totals">
                      <div>
                        <span>Items</span>
                        <strong>{totals.totalItems}</strong>
                      </div>
                      <div className="checkout-total">
                        <span>Total</span>
                        <strong>
                          ₹{totals.subtotal.toLocaleString("en-IN")}
                        </strong>
                      </div>
                    </div>
                    <Button
                      type="submit"
                      className="w-100"
                      disabled={form.isSubmitting || submissionStarted}>
                      Place order
                    </Button>
                    <Button
                      as={Link}
                      to="/cart"
                      variant="outline-primary"
                      className="w-100 mt-2">
                      Back to cart
                    </Button>
                  </aside>
                </Col>
              </Row>
            </Form>
          )}
        </Formik>
      </Container>
    </main>
  );
}

export default Checkout;
