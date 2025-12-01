import React, { useEffect, useState } from "react";
import { Link } from "react-router";

function Nav() {
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);

  const updateCounts = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    const totalCartItems = cart.reduce(
      (acc, item) => acc + (item.quantity || 1),
      0
    );

    setCartCount(totalCartItems);
    setWishlistCount(wishlist.length);
  };

  useEffect(() => {
    updateCounts();

    const handlerCartUpdate = () => updateCounts();
    const handleWishlistUpdate = () => updateCounts();

    window.addEventListener("cartUpdated", handlerCartUpdate);
    window.addEventListener("wishlistUpdated", handleWishlistUpdate);

    const onStorageChange = (e) => {
      if (e.key === "cart" || e.key === "wishlist") {
        updateCounts();
      }
    };

    window.addEventListener("storage", onStorageChange);

    return () => {
      window.removeEventListener("cartUpdated", handlerCartUpdate);
      window.removeEventListener("wishlistUpdated", handleWishlistUpdate);
      window.removeEventListener("storage", onStorageChange);
    };
  }, []);


  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white fixed-top shadow-sm py-3 nav-wrapper">

        {/* Mobile Logo */}
        <Link to="/" className="navbar-brand d-lg-none fw-bold m-0">
          GLOW HEAVEN
        </Link>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler border-0 shadow-none"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Right Icons (Mobile) */}
        <ul className="d-lg-none d-flex align-items-center gap-3 m-0">
          <li>
            <a href="#">
              <i className="bi bi-search fs-5 text-dark"></i>
            </a>
          </li>

          <li>
            <a href="#" data-bs-toggle="modal" data-bs-target="#signupModal">
              <i className="bi bi-person fs-5 text-dark"></i>
            </a>
          </li>

          <li className="position-relative">
            <Link to="/wishlist">
              <i className="bi bi-heart fs-5 text-dark"></i>
              <span className="cart-count">{wishlistCount}</span>
            </Link>
          </li>

          <li className="position-relative">
            <Link to="/cart">
              <i className="bi bi-bag fs-5 text-dark"></i>
              <span className="cart-count">{cartCount}</span>
            </Link>
          </li>
        </ul>

        {/* MENU */}
        <div
          className="collapse navbar-collapse justify-content-between"
          id="navbarNav"
        >
          <ul className="navbar-nav nav-menu gap-4 mt-3 mt-lg-0">
            <li className="nav-item">
              <Link to="/" className="nav-link">Home</Link>
            </li>

            <li className="nav-item">
              <Link to="/about" className="nav-link">About</Link>
            </li>

            <li className="nav-item">
              <Link to="/shop" className="nav-link">Shop</Link>
            </li>

            <li className="nav-item">
              <Link to="/store" className="nav-link">Store</Link>
            </li>

            <li className="nav-item">
              <Link to="/blog" className="nav-link">Blog</Link>
            </li>

            <li className="nav-item">
              <Link to="/contact" className="nav-link">Contact</Link>
            </li>
          </ul>

          {/* Desktop Logo */}
          <Link to="/" className="navbar-brand fw-bold d-none d-lg-block mx-auto">
            GLOW HEAVEN
          </Link>

          {/* Desktop Icons */}
          <ul className="navbar-nav d-none d-lg-flex align-items-center gap-4 m-0">
            <li>
              <a href="#">
                <i className="bi bi-search fs-5 text-dark"></i>
              </a>
            </li>

            <li>
              <a href="#" data-bs-toggle="modal" data-bs-target="#signupModal">
                <i className="bi bi-person fs-5 text-dark"></i>
              </a>
            </li>

            <li className="position-relative">
              <Link to="/wishlist">
                <i className="bi bi-heart fs-5 text-dark"></i>
                <span className="cart-count">{wishlistCount}</span>
              </Link>
            </li>

            <li className="position-relative">
              <Link to="/cart">
                <i className="bi bi-bag fs-5 text-dark"></i>
                <span className="cart-count">{cartCount}</span>
              </Link>
            </li>
          </ul>
        </div>
      </nav>

      {/* Modal */}
      <div className="modal fade" id="signupModal" tabIndex="-1" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content p-4 rounded-4 border-0">

            <div className="modal-header border-0">
              <h5 className="modal-title fw-bold">Create Account</h5>
              <button className="btn-close shadow-none" data-bs-dismiss="modal"></button>
            </div>

            <div className="modal-body">
              <form>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Name</label>
                  <input type="text" className="form-control custom-input" />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Email</label>
                  <input type="email" className="form-control custom-input" />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Password</label>
                  <input type="password" className="form-control custom-input" />
                </div>

                <button className="btn custom-btn w-100">Sign Up</button>
              </form>

              <div className="text-center mt-3">
                Already have an account?{" "}
                <a href="#" className="text-success fw-bold">Sign in</a>
              </div>

            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Nav;
