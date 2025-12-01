import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";


// Data
import products from "./../../Product.json";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import { Link, useParams } from "react-router";

function ProductDetails() {
  const { id } = useParams();
  const product = products.find((p) => p.id == id);

  const [mainImage, setMainImage] = useState("");
  const [images, setImages] = useState([]);
  const [quantity, setQuantity] = useState(1);

const navigate = useNavigate();


const handleAddToCart = () => {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const existing = cart.find(item => item.id === product.id);

  if (existing) {
    existing.quantity = (existing.quantity || 1) + quantity;
  } else {
    cart.push({ ...product, quantity });
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  // VERY IMPORTANT
  window.dispatchEvent(new Event("cartUpdated"));

  toast.success("Product added to cart!");
};



  useEffect(() => {
    if (product) {
      setMainImage(product.image);
      setImages([product.image, product.secondImage].filter(Boolean));
      setQuantity(1);
    }
  }, [product]);

  const colors = ["#000000", "#7B3F00", "#9BBEC8"];

  return (
    <>
      <ol className="section-banner py-3 position-relative">
        <li className="position-relative">
          <Link to="/">Home</Link>
        </li>
        <li className="position-relative active">
          <a href="#" className="ps-5">
            Beauty & Cosmetics
          </a>
        </li>
        <li className="position-relative active">
          <span className="ps-5"></span>
          {product.ProductName}
        </li>
      </ol>
      <div className="container py-5">
        <div className="row">
          <div className="col-xl-6">
            <div className="d-flex flex-column-reverse flex-md-row mb-4">
              {/* Small images */}
              <div className="d-flex flex-column me-3 thumbnail-images">
                {Array.isArray(images) &&
                  images.map((img, idx) => (
                    <img
                      key={idx}
                      src={img}
                      alt=""
                      onClick={() => setMainImage(img)}
                      className={`img-thumbnail ${
                        mainImage === img ? "border-dark" : ""
                      }`}
                      style={{
                        width: 60,
                        height: 80,
                        objectFit: "cover",
                        cursor: "pointer",
                      }}
                    />
                  ))}
              </div>

              {/* Main Image */}
              <img src={mainImage} className="img-fluid" alt="" />
            </div>
          </div>

          {/* Right Side */}
          <div className="col-xl-6">
            <h5 className="fw-bold">{product.price}</h5>
            <h5 className="fw-semibold mb-4">{product.ProductName}</h5>

            <p className="mb-1 fw-semibold">Color:</p>

            {/* Color Buttons */}
            <div className="d-flex gap-2 mb-4">
              {colors.map((color, idx) => (
                <div
                  key={idx}
                  style={{
                    backgroundColor: color,
                    width: 25,
                    height: 25,
                    borderRadius: "50%",
                    border: "1px solid #ccc",
                    cursor: "pointer",
                  }}
                ></div>
              ))}
            </div>

            {/* Quantity */}
            <p className="fw-semibold mb-1">Quantity</p>

            <div className="d-flex align-items-center gap-3 mb-4 quantity-wrapper">
              <div className="quantity-box d-flex align-items-center">
                <button
                  className="qty-btn"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                >
                  -
                </button>

                <input
                  type="text"
                  className="qty-input"
                  value={quantity}
                  readOnly
                />

                <button
                  className="qty-btn"
                  onClick={() => setQuantity((q) => q + 1)}
                >
                  +
                </button>
              </div>

              <button
  className="btn-add-cart w-100"
  onClick={handleAddToCart}
>
  Add to cart
</button>

            </div>

            <button
  className="btn-buy-now w-100"
  onClick={() => {
    navigate("/checkout", { state: { product } });
  }}
>
  Buy it now
</button>


            <hr />

            <p>
              <strong>Vendor:</strong> Vendor 4
            </p>
            <p>
              <strong>Collections:</strong> Beauty & Cosmetics, Bestseller,
              Featured, New Arrival, Skincare, under $40
            </p>
            <p>
              <strong>Sku:</strong> 501
            </p>
          </div>
        </div>

        <div className="container my-5">
          <ul
            className="nav nav-tabs border-0 justify-content-center mb-4"
            id="productTab"
            role="tablist"
          >
            <li className="nav-item" role="presentation">
              <button
                className="nav-link active border-0 fw-bold fs-4 text-capitalize"
                id="description-tab"
                data-bs-toggle="tab"
                data-bs-target="#description"
                type="button"
              >
                Description
              </button>
            </li>

            <li className="nav-item" role="presentation">
              <button
                className="nav-link border-0 fw-bold fs-4 text-capitalize"
                id="shipping-tab"
                data-bs-toggle="tab"
                data-bs-target="#shipping"
                type="button"
              >
                Shipping and Return
              </button>
            </li>
          </ul>

          <div className="tab-content" id="productTabContent">
            <div
              className="tab-pane fade show active"
              id="description"
              role="tabpanel"
            >
              <p>
                <strong>For Normal, Oily, Combination Skin Types</strong>
              </p>
              <p>
                Complexion-perfecting natural foundation enriched with
                anti-oxidant packed super Fruits, vitamins, and other
                skin-nourishing nutrients....
              </p>
              <h5 className="mt-4">Benefits</h5>
              <ul className="Benefits-list p-0">
                <li className="position-relative">
                  Buildable medium-to-full coverage
                </li>
                <li className="position-relative">
                  Weightless, airy feel-no caking!
                </li>
                <li className="position-relative">Long-wearing</li>
                <li className="position-relative">Evens skin tone</li>
                <li className="position-relative">
                  Available in 07 shades (all exclusive to makeaholic!)
                </li>
              </ul>
            </div>

            <div className="tab-pane fade" id="shipping" role="tabpanel">
              <p>
                We ship orders within 1–2 business days and delivery takes 3–7
                days depending on your location. All items are securely packed
                using eco-friendly materials. If you're not satisfied with your
                purchase, you can request a return within 7 days of delivery.
                Refunds are processed within 3–5 business days after we receive
                the returned item.
              </p>
            </div>
          </div>
        </div>
      </div>
      <ToastContainer autoClose={700} />
    </>
  );
}

export default ProductDetails;
