import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { useLocation } from "react-router";


function Checkout() {
  const [deliveryOption, setDeliveryOption] = useState("ship");
  const [cartItems, setCartItems] = useState([]);

  const location = useLocation();


useEffect(() => {
  const buyNowProduct = location.state?.product;
  const isBuyNow = location.state?.buyNow;

  if (isBuyNow && buyNowProduct) {
    setCartItems([{ ...buyNowProduct, quantity: 1 }]);
  } else {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(savedCart);
  }
}, [location.state]);


  const handlePlaceOrder = () => {
    toast.success("Order Placed Successfully");
  };

  const totalPrice = cartItems.reduce((acc, item) => {
    const price = parseFloat(item.price.replace("$", ""));
    return acc + price;
  }, 0);

  const estimatedTax = (totalPrice * 0.1).toFixed(2);

  return (
    <>
      <div className="container my-5 checkout-wrapper">
        <div className="row g-4">
          <div className="col-lg-7">
            <h5>Contact</h5>

            <div className="mb-3">
              <input
                type="text"
                className="form-control checkout-input"
                placeholder="Email or Mobile phone number"
              />
            </div>

            <div className="form-check mb-4">
              <input
                type="checkbox"
                className="form-check-input"
                id="newsCheck"
              />
              <label htmlFor="newsCheck" className="form-check-label">
                Email me with news and offer
              </label>
            </div>

            <h5>Delivery</h5>

            <div className="mb-3">
              <div className="btn-group btn-form w-100" role="group">
                <input
                  type="radio"
                  className="btn-check"
                  name="deliveryOption"
                  id="ship"
                  checked={deliveryOption === "ship"}
                  onChange={() => setDeliveryOption("ship")}
                />
                <label htmlFor="ship" className="btn ship-btn">
                  Ship
                </label>

                <input
                  type="radio"
                  className="btn-check"
                  name="deliveryOption"
                  id="pickUp"
                  checked={deliveryOption === "pickup"}
                  onChange={() => setDeliveryOption("pickup")}
                />
                <label htmlFor="pickUp" className="btn pickup-btn">
                  Pickup in Store
                </label>
              </div>
            </div>

            {deliveryOption === "ship" && (
              <div className="row mb-3">
                <div className="mb-3">
                  <select className="form-select checkout-input">
                    <option>Vietnam</option>
                    <option>France</option>
                    <option>United States</option>
                  </select>
                </div>

                <div className="col">
                  <input
                    type="text"
                    className="form-control checkout-input"
                    placeholder="First Name"
                  />
                </div>

                <div className="col">
                  <input
                    type="text"
                    className="form-control checkout-input"
                    placeholder="Last Name"
                  />
                </div>
              </div>
            )}

            {deliveryOption === "pickup" && (
              <div className="container my-3">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <h6 className="fw-semibold mb-0">Location</h6>
                  <a href="#" className="small">
                    Change location
                  </a>
                </div>

                <div
                  className="alert alert-danger d-flex flex-column rounded-3"
                  role="alert"
                  style={{
                    color: "#7b1c1c",
                    backgroundColor: "#fef6f6",
                    border: "1px solid rgba(145, 137, 137, 0.59)",
                  }}
                >
                  <div className="d-flex align-items-center mb-1">
                    <i className="bi bi-exclamation-circle-fill me-2"></i>
                    <strong>No Stores Available with your items</strong>
                  </div>

                  <a
                    href="#"
                    className="text-decoration-underline"
                    style={{ color: "#7b1c1c" }}
                  >
                    Ship to address
                  </a>
                </div>
              </div>
            )}

            <div className="mb-3">
              <input
                type="text"
                className="form-control checkout-input"
                placeholder="Address"
              />
            </div>

            <div className="mb-3">
              <input
                type="text"
                className="form-control checkout-input"
                placeholder="Apartment, suite (optional)"
              />
            </div>

            <div className="row mb-3">
              <div className="col">
                <input
                  type="text"
                  className="form-control checkout-input"
                  placeholder="City"
                />
              </div>
              <div className="col">
                <input
                  type="text"
                  className="form-control checkout-input"
                  placeholder="Postal Code"
                />
              </div>
            </div>

            <div className="form-check mb-4">
              <input
                type="checkbox"
                className="form-check-input"
                id="saveInfo"
              />
              <label htmlFor="saveInfo" className="form-check-label">
                Save this information for next time
              </label>
            </div>

            <h6>Shipping method</h6>

            <div
              className="rounded p-3 d-flex justify-content-between align-items-center"
              style={{
                border: "1px solid darkblue",
                backgroundColor: "#f0f5ff",
              }}
            >
              <span>Standard</span>
              <span className="text-success">FREE</span>
            </div>

            <div className="container my-3">
              <h4 className="fw-semibold">Payment</h4>
              <p className="text-muted mb-3">
                All transactions are secure and encrypted.
              </p>

              <div className="border-rounded">
                <div className="bg-light border-bottom p-2 fw-semibold">
                  Credit Card
                </div>

                <div className="p-3 bg-light">
                  <input
                    type="text"
                    className="form-control checkout-input mb-3"
                    placeholder="Card number"
                  />

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <input
                        type="text"
                        className="form-control checkout-input"
                        placeholder="Expiration (MM / YY)"
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <input
                        type="text"
                        className="form-control checkout-input"
                        placeholder="Security code"
                      />
                    </div>
                  </div>

                  <input
                    type="text"
                    className="form-control checkout-input mb-3"
                    placeholder="Name on card"
                  />

                  <div className="form-check mb-3">
                    <input
                      type="checkbox"
                      className="form-check-input"
                      id="billingCheck"
                      defaultChecked
                    />
                    <label htmlFor="billingCheck" className="form-check-label">
                      Use shipping address as billing address
                    </label>
                  </div>
                </div>
              </div>

              <button className="btn-pay w-100 mt-4 py-2 fw-semibold">
                Pay now
              </button>

              <div className="mt-5 border-top pt-3">
                <a
                  href="#"
                  className="text-decoration-none small text-decoration-underline"
                >
                  Privacy policy
                </a>
              </div>
            </div>
          </div>
          <div className="col-lg-5">
            <div className="card border-0 shadow-sm rounded-4 p-4">
              <h5 className="fw-bold mb-3 ">
                <i className="ri-shopping-cart-2-line me-2 text-info"></i> Order
                Summary
              </h5>
              {cartItems.length === 0 ? (
                <p className="text-muted ">Your cart is Empty!</p>
              ) : (
                cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="d-flex align-items-center mb-3 border-bottom pb-2"
                  >
                    <img
                      src={item.image}
                      className="rounded"
                      width="60"
                      height="60"
                      style={{ objectFit: "cover", marginRight: "10px" }}
                      alt=""
                    />
                    <div className="flex-grow-1">
                      <h6 className="mb-1">{item.ProductName}</h6>
                      <small className="text-muted">
                        Qty : {item.quantity}
                      </small>
                    </div>
                    <div className="fw-semibold">
                      $
                      {(
                        parseFloat(item.price.replace("$", "")) * item.quantity
                      ).toFixed(2)}
                    </div>
                  </div>
                ))
              )}
              <hr />
              <div className="d-flex justify-content-between small mb-1">
                <span>Shipping</span>
                <span>$0.00</span>
              </div>

              <div className="d-flex justify-content-between small mb-1">
                <span>Estimated Tax</span>
                <span>${estimatedTax}</span>
              </div>

              <div className="d-flex justify-content-between small mb-1">
                <span>Total</span>
                <span>
                  ${(totalPrice + parseFloat(estimatedTax)).toFixed(2)}
                </span>
              </div>

              <button className="btn w-100 mt-3" onClick={handlePlaceOrder}>
                <i className="ri-secure-payment-line me-2"></i> Place Order
              </button>

              <Link to="/cart" className="btn mt-2 text-decoration-none">
                <i className="ri-arrow-left-line me-1"></i> Back To Cart
              </Link>
            </div>
          </div>
        </div>
      </div>

      <ToastContainer />
    </>
  );
}

export default Checkout;
