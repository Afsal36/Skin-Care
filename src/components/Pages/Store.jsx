import React from "react";

import store1 from "../../assets/store-01.webp";
import store2 from "../../assets/store-02.webp";

import { Link } from "react-router";

function Store() {
  return (
    <>
      <ol className="section-banner py-3 position-relative">
        <li className="position-relative">
          <Link to="/">Home</Link>
        </li>
        <li className="position-relative active">
          <span className="ps-5">Store</span>
        </li>
      </ol>

      {/* {Store} */}
      <div className="container store-wrap my-5 py-5">
        <div className="row">
          <div className="section-title mb-5 store-title text-center">
            <h2 className="fw-semibold fs-1 ">Find a Store</h2>
            <p>
              We are talking about clean beauty gift sets, of cource <br /> and
              we have got a bouquet of beauties for yourself or someone you
              love.{" "}
            </p>
          </div>
        </div>

        <div className="row align-items-center g-5 ">
          <div className="col-lg-6 mb-4 mb-lg-0">
            <img src={store1} alt="store" className="img-fluid" />
          </div>

          <div className="col-lg-6">
            <h2 className="mb-4">New York Store</h2>

            <div className="row">
              <div className="col-md-6 mb-4">
                <h5 className="subtitle fw-semibold mb-4">Address</h5>
                <p className="text-muted mb-0">3242 Campus Neon</p>
                <p className="text-muted">PH Venice, CA 123</p>
                <a href="#" className="underline-link text-black">
                  Get Direction
                </a>
              </div>

              <div className="col-md-6 mb-4">
                <h5 className="subtitle fw-semibold mb-4">Hour of operation</h5>
                <div className="d-flex gap-5 text-muted">
                  <span>Mon - Fri:</span>
                  <span>08:30 - 20:00</span>
                </div>
                <div className="d-flex gap-5 text-muted">
                  <span>Sat - Sun:</span>
                  <span>09:30 - 21:30</span>
                </div>
              </div>
            </div>

            <div className="row">
              <div className="col-md-6 mb-4">
                <h5 className="subtitle fw-semibold mb-4">Contact</h5>
                <p className="text-muted mb-0">
                  Mobile: <strong className="text-dark">829 6376 673</strong>
                </p>
                <p className="text-muted mb-0">
                  Mobile: <strong className="text-dark">1900 897 667</strong>
                </p>
                <p className="text-muted">E-mail: Glow@email.com</p>
              </div>

              <div className="col-md-6 mb-4">
                <h5 className="fw-semibold">Social media</h5>
                <div className="store-icons d-flex gap-3 mt-4">
                  <i className="bi bi-instagram"></i>
                  <i className="bi bi-twitter-x"></i>
                  <i className="bi bi-facebook"></i>
                  <i className="bi bi-youtube"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container store-wrap my-5 py-5">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <h2 className="section-title mb-4">California Store</h2>

            <div className="row">
              <div className="col-md-6 mb-4">
                <h5 className="subtitle fw-semibold mb-4">Address</h5>
                <p className="text-muted mb-0">4533 Abbot kinney BLVO</p>
                <p className="text-muted mb-0">PH Venice , CA 1234</p>
                <a href="#" className="underline-link text-black">
                  Got Direction
                </a>
              </div>

              <div className="col-md-6 mb-4">
                <h5 className="subtitle fw-semibold mb-4">Hour of operation</h5>
                <div className="d-flex gap-5 text-muted">
                  <span>Mon - Fri:</span>
                  <span>08:30 - 20:00</span>
                </div>
                <div className="d-flex gap-5 text-muted">
                  <span>Sat - Sun:</span>
                  <span>09:30 - 21:30</span>
                </div>
              </div>
            </div>

            <div className="row">
                <div className="col-md-6 mb-4">
                <h5 className="subtitle fw-semibold mb-4">Contact</h5>
                <p className="text-muted mb-0">
                  Mobile: <strong className="text-dark">829 6376 673</strong>
                </p>
                <p className="text-muted mb-0">
                  Mobile: <strong className="text-dark">1900 897 667</strong>
                </p>
                <p className="text-muted">E-mail: Glow@email.com</p>
              </div>
              
               <div className="col-md-6 mb-4">
                <h5 className="fw-semibold">Social media</h5>
                <div className="store-icons d-flex gap-3 mt-4">
                  <i className="bi bi-instagram"></i>
                  <i className="bi bi-twitter-x"></i>
                  <i className="bi bi-facebook"></i>
                  <i className="bi bi-youtube"></i>
                </div>
              </div>
            </div>
          </div>

           <div className="col-lg-6 mb-4 mb-lg-0">
            <img src={store2} alt="store" className="img-fluid" />
          </div>
        </div>
      </div>
    </>
  );
}

export default Store;
