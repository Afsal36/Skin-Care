import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FaShoppingCart, FaTrash } from "react-icons/fa";

function Wishlist() {
  const [wishlist, setWishList] = useState([]);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const storedWishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setWishList(storedWishlist);
    setCart(storedCart);
  }, []);

  const removeFromWishlist = (productId) => {
    const updatedWishlist = wishlist.filter((item) => item.id !== productId);
    setWishList(updatedWishlist);
    localStorage.setItem("wishlist", JSON.stringify(updatedWishlist));
    window.dispatchEvent(new Event("wishlistUpdated"));

    toast.error("Item removed from wishlist!");
  };

  const addToCart = (product) => {
    const existingProduct = cart.find((item) => item.id === product.id);
    let updatedCart;

    if (existingProduct) {
      updatedCart = cart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    } else {
      updatedCart = [...cart, { ...product, quantity: 1 }];
    }

    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    window.dispatchEvent(new Event("cartUpdated"));

    toast.success(`${product.ProductName} added to cart!`);
  };

  return (
    <>
      <ol className="section-banner py-3 position-relative">
        <li>
          <Link to="/">Home</Link>
        </li>
        <li className="active">
          <Link to="/wishlist">Wishlist</Link>
        </li>
      </ol>

      <div className="container my-5">
        <h2 className="text-center fw-bold mb-4">❤️ Your Wishlist</h2>

        {wishlist.length === 0 ? (
          <div className="text-center">
            <p className="lead text-muted">Your Wishlist is Empty.</p>
            <Link to="/shop" className="btn ">
              <i className="ri-shopping-bag-line me-2"></i> Browse Products
            </Link>
          </div>
        ) : (
          <div className="row row-cols-1 row-cols-sm-2 row-cols-md-4 g-4">
            {wishlist.map((product) => {
              return (
                <div className="col" key={product.id}>
                  <div className="card h-100 shadow-sm border-0 position-relative">
                    <div
                      className="position-relative overflow-hidden"
                      style={{ height: "250px", backgroundColor: "#f8f9fa" }}
                    >
                      <img
                        src={product.image}
                        className="card-img-top h-100 object-fit-cover"
                        alt={product.ProductName || "product"}
                        style={{ objectFit: "cover" }}
                      />
                      {product.tag && (
                        <span
                          className={`badge position-absolute top-0 end-0 m-2 ${
                            product.tag === "New" ? "bg-danger" : "bg-success"
                          }`}
                        >
                          {product.tag}
                        </span>
                      )}
                    </div>

                    <div className="card-body d-flex flex-column text-center">
                      <p className="card-text fs-5 fw-semibold text-dark">
                        {product.price}
                      </p>
                      <h5 className="card-title">{product.ProductName}</h5>
                      <div className="mt-auto d-flex justify-content-between gap-2">
                       <button
  className="btn w-100 d-flex align-items-center justify-content-center gap-2"
  onClick={() => addToCart(product)}
>
  <FaShoppingCart />
  Add To Cart
</button>

<button
  className="btn w-100 d-flex align-items-center justify-content-center gap-2 mt-2"
  onClick={() => removeFromWishlist(product.id)}
>
  <FaTrash />
  Remove
</button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* required for toast */}
      <ToastContainer
      autoClose={700}
      />
    </>
  );
}

export default Wishlist;
