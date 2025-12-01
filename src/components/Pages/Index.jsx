import React, { useEffect, useState } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";

// Data
import Products from "./../../Product.json";

import subBanner1 from "../../assets/banner-1.webp";
import subBanner2 from "../../assets/banner-2.webp";

import serviceImg1 from "../../assets/service-icon-1.svg";
import serviceImg2 from "../../assets/service-icon-2.svg";
import serviceImg3 from "../../assets/service-icon-3.svg";
import serviceImg4 from "../../assets/service-icon-4.svg";

import femalebanner from "../../assets/banner-female.webp";

import discover1 from '../../assets/discover-1.webp'
import discover2 from '../../assets/discover-2.webp'

import socialImage1 from '../../assets/social-image-1.jpg'
import socialImage2 from '../../assets/social-image-2.jpg'
import socialImage3 from '../../assets/social-image-3.jpg'
import socialImage4 from '../../assets/social-image-4.jpg'
import socialImage5 from '../../assets/social-image-5.jpg'


import { Link, useNavigate } from "react-router-dom"; // FIXED

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Index() {
  // const [wishlistItems, setWishlistItems] = useState([]);
  // const [cartItems, setCartItems] = useState([]);

  const [filterSortOption, setFilterSortOption] = useState("all");

  const navigate = useNavigate();

  const addToWishlist = (product) => {
    const existing = JSON.parse(localStorage.getItem("wishlist")) || [];
    if (!existing.some((p) => p.id === product.id)) {
      const updated = [...existing, product];
      localStorage.setItem("wishlist", JSON.stringify(updated));
     window.dispatchEvent(new Event("wishlistUpdated"));
      toast.success(`${product.ProductName} added to your wishlist`);
    } else {
      toast.info(`${product.ProductName} is already in your wishlist`);
    }
  };

  const addToCart = (product) => {
    const existing = JSON.parse(localStorage.getItem("cart")) || [];
    const alreadyInCart = existing.find((p) => p.id === product.id);

    if (!alreadyInCart) {
      const updatedProduct = { ...product, quantity: 1 };
      const updatedCart = [...existing, updatedProduct];
      localStorage.setItem("cart", JSON.stringify(updatedCart));
      window.dispatchEvent(new Event("cartUpdated"));
      toast.info(`${product.ProductName} added to Cart`);
    } else {
      toast.info(`${product.ProductName} is already in your cart`);
    }
  };

  return (
    <>
      {/* Hero */}
      <div className="hero">
        <Swiper
          slidesPerView={1}
          spaceBetween={0}
          modules={[Autoplay, EffectFade, ]}
          effect="fade"
          loop={true}
          speed={1000}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
        >
         
          <SwiperSlide>
            <div className="hero-wrap hero-wrap1">
              <div className="hero-content">
                <h5>_ ESSENTIAL ITEMS</h5>
                <h1>
                  Beauty Inspires <br /> by Real Life
                </h1>
                <p className="my-3">
                  Made using clean, non-toxic ingredients, our products are
                  designed for everyone.
                </p>
                <button className="btn hero-btn mt-3">Shop Now</button>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="hero-wrap hero-wrap2">
              <div className="hero-content">
                <h5>NEW COLLECTIONS</h5>
                <h1>Get the Perfectly Hydrated Skin</h1>
                <p className="my-3">
                  Made using clean, non-toxic ingredients, our products are
                  designed for everyone.
                </p>
                <a href="#" className="btn hero-btn mt-3">
                  Shop Now
                </a>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="hero-wrap hero-wrap3">
              <div className="hero-content">
                <h5>GET THE GLOW</h5>
                <h1>
                  Be Your Kind <br /> of Beauty
                </h1>
                <p className="my-3">
                  Made using clean, non-toxic ingredients, our products are
                  designed for everyone.
                </p>
                <a href="#" className="btn hero-btn mt-3">
                  Shop Now
                </a>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>

      {/* Products */}
      <div className="product-container py-5 my-5">
        <div className="container position-relative">
          <div className="row">
            <div className="section-title mb-5 product-title text-center">
              <h2 className="fw-semibold fs-1">Our Featured Products</h2>
              <p className="text-muted">Get the Skin you want to feel</p>
            </div>
          </div>

        <Swiper
  slidesPerView={4}
  spaceBetween={20}
  modules={[Navigation]}
  navigation={{
    nextEl: ".product-swiper-next",
    prevEl: ".product-swiper-prev",
  }}
  breakpoints={{
    1399: { slidesPerView: 4 },
    1199: { slidesPerView: 3 },
    991: { slidesPerView: 2 },
    767: { slidesPerView: 1.5 },
    0: { slidesPerView: 1 },
  }}
  className="mt-4 swiper position-relative"
>
  {Products.filter(
    (product) => product.id >= 5 && product.id <= 10
  ).map((product) => (
    <SwiperSlide key={product.id}>
      <div className="product-item text-center position-relative">
        <div className="product-image w-100 position-relative overflow-hidden">
          <img src={product.image} className="img-fluid" alt="" />
          <img src={product.secondImage} className="img-fluid" alt="" />

          <div className="product-icons gap-3">
            <div className="product-icon" title="Add to Wishlist"
              onClick={() => addToWishlist(product)}>
              <i className="bi bi-heart fs-5"></i>
            </div>

            <div className="product-icon" title="Add to Cart"
              onClick={() => addToCart(product)}>
              <i className="bi bi-cart3 fs-5"></i>
            </div>
          </div>

          <span className={`tag-badge text-white ${
            product.tag === "New" ? "bg-danger" : "bg-success"
          }`}>
            {product.tag}
          </span>
        </div>

        <Link to={`/product/${product.id}`}
          className="text-decorate-none text-black">
          <div className="product-content pt-3">
            <span className="price">{product.price}</span>
            <h3 className="title pt-1">{product.ProductName}</h3>
          </div>
        </Link>
      </div>
    </SwiperSlide>
  ))}
</Swiper>

{/* ADD THIS JUST BELOW SWIPER */}
<div className="product-swiper-prev">‹</div>
<div className="product-swiper-next">›</div>

        </div>
      </div>



      {/* Favourite Beauty */}
      <div className="favourite-beauty py-5 my-5">
        <div className="container">
          <div className="row">
            <div className="section-title mb-5 favourite-beauty-title text-center">
              <h2 className="fw-semibold fs-1">
                Customer favourite beauty essentials
              </h2>
              <p>
                Made using clean, non-toxic ingredients. Our products are
                designed for everyone
              </p>
            </div>

          </div>

          <div className="row">
            <div className="col-lg-5">
  <div className="product-card-banner">
    <img src={femalebanner} className="img-fluid" alt="" />
    <div className="product-card-banner-content">
      <h3>Empower Yourself</h3>
      <p>Get the skin you want to feel</p>
      <button className="btn-add">Explore More</button>
    </div>
  </div>
</div>


            <div className="col-lg-7">
              <div className="row">
                {Products.filter(
                  (product) => product.id >= 5 && product.id <= 10
                ).map((product) => (
                  <div
                    className="col-md-6 mb-4"
                    key={product.id}
                  >
                    <div className="product-item text-center position-relative">
                      <div className="product-image w-100 position-relative overflow-hidden">
                        <img src={product.image} className="img-fluid" alt="" />
                        <img
                          src={product.secondImage}
                          className="img-fluid"
                          alt=""
                        />

                        <div className="product-icons gap-3">
                          <div
                            className="product-icon"
                            title="Add to Wishlist"
                            onClick={() => addToWishlist(product)}
                          >
                            <i className="bi bi-heart fs-5"></i>
                          </div>

                          <div
                            className="product-icon"
                            title="Add to Cart"
                            onClick={() => addToCart(product)}
                          >
                            <i className="bi bi-cart3 fs-5"></i>
                          </div>
                        </div>

                        <span
                          className={`tag-badge text-white ${
                            product.tag === "New" ? "bg-danger" : "bg-success"
                          }`}
                        >
                          {product.tag}
                        </span>
                      </div>

                      <Link
                        to={`/product/${product.id}`}
                        className="text-decorate-none text-black"
                      >
                        <div className="product-content pt-3">
                          <span className="price">{product.price}</span>
                          <h3 className="title pt-1">
                            {product.ProductName}
                          </h3>
                        </div>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Discover */}
      <div className="discover container py-5">
  <div className="section-title mb-5 favourite-beauty-title text-center">
    <h2 className="fw-semibold fs-1">More to Discover</h2>
    <p className="text-center">
      Our bundles were designed to conveniently package <br />
      your tanning essentials while saving you money
    </p>
  </div>

  <div className="row g-4">
    <div className="col-md-6 discover-card text-center">
      <div className="discover-img section-image rounded">
        <img src={discover1} alt="Summer Collection" className="img-fluid rounded" />
      </div>
      <div className="discover-info mt-3">
        <div>Summer Collection</div>
        <Link to="/shop" className="btn hero-btn">
  Shop Now
</Link>

      </div>
    </div>

    <div className="col-md-6 discover-card text-center">
      <div className="discover-img section-image rounded">
        <img src={discover2} alt="From Our Blog" className="img-fluid rounded" />
      </div>
      <div className="discover-info mt-3">
        <div>From Our Blog</div>
        <button className="btn mt-2">
          Read More <i className="bi bi-arrow-right ms-2"></i>
        </button>
      </div>
    </div>
  </div>
</div>



{/* Social Imagge */}

<div className="social-image-container py-5 px-5 mx-auto">
  <div className="row g-4">
    <div className="col-lg-2 col-md-4">
      <div className="social-wrapper position-relative overflow-hidden">
        <img src={socialImage1} className="img-fluid" alt="" />
        <i className="bi bi-instagram"></i>
      </div>
    </div>
     <div className="col-lg-2 col-md-4">
      <div className="social-wrapper position-relative overflow-hidden">
        <img src={socialImage2} className="img-fluid" alt="" />
        <i className="bi bi-instagram"></i>
      </div>
    </div>
     <div className="col-lg-2 col-md-4">
      <div className="social-wrapper position-relative overflow-hidden">
        <img src={socialImage3} className="img-fluid" alt="" />
        <i className="bi bi-instagram"></i>
      </div>
    </div>
     <div className="col-lg-2 col-md-4">
      <div className="social-wrapper position-relative overflow-hidden">
        <img src={socialImage4} className="img-fluid" alt="" />
        <i className="bi bi-instagram"></i>
      </div>
    </div>
     <div className="col-lg-2 col-md-4">
      <div className="social-wrapper position-relative overflow-hidden">
        <img src={socialImage5} className="img-fluid" alt="" />
        <i className="bi bi-instagram"></i>
      </div>
    </div>
     <div className="col-lg-2 col-md-4">
      <div className="social-wrapper position-relative overflow-hidden">
        <img src={socialImage1} className="img-fluid" alt="" />
        <i className="bi bi-instagram"></i>
      </div>
    </div>
  </div>
</div>



      
            <ToastContainer
                    position="top-right"
                    autoClose={700}
                    hideProgressBar={false}
                    newestOnTop={false}
                    closeOnClick
                    pauseOnFocusLoss
                    draggable
                    rtl={false}
                    pauseOnHover
                  />
    </>
  );
}

export default Index;
