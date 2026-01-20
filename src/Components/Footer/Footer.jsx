import React from "react";

function Footer() {
  return (
    <footer className="footer-section text-white pt-5">
      <div className="container">
        {/* Top Footer Columns */}
        <div className="row gy-4">
          <div className="col-lg-3 col-md-6">
            <h4 className="mb-3">Company</h4>
            <ul className="list-unstyled">
              <li>
                <a href="#" className="footer-link">
                  <i className="ri-arrow-right-s-line"></i> About Us
                </a>
              </li>
              <li>
                <a href="#" className="footer-link">
                  <i className="ri-arrow-right-s-line"></i> News
                </a>
              </li>
              <li>
                <a href="#" className="footer-link">
                  <i className="ri-arrow-right-s-line"></i> FAQ
                </a>
              </li>
              <li>
                <a href="#" className="footer-link">
                  <i className="ri-arrow-right-s-line"></i> Contact
                </a>
              </li>
            </ul>
          </div>
          <div className="col-lg-3 col-md-6">
            <h4 className="mb-3">Explore</h4>
            <ul className="list-unstyled">
              <li>
                <a href="#" className="footer-link">
                  <i className="ri-map-pin-line"></i> Tour Listings
                </a>
              </li>
              <li>
                <a href="#" className="footer-link">
                  <i className="ri-map-pin-line"></i> Destination
                </a>
              </li>
              <li>
                <a href="#" className="footer-link">
                  <i className="ri-question-line"></i> FAQ
                </a>
              </li>
            </ul>
          </div>
          <div className="col-lg-3 col-md-6">
            <h4 className="mb-3">Quick Links</h4>
            <ul className="list-unstyled">
              <li>
                <a href="#" className="footer-link">
                  <i className="ri-home-4-line"></i> Home
                </a>
              </li>
              <li>
                <a href="#" className="footer-link">
                  <i className="ri-information-line"></i> About Us
                </a>
              </li>
              <li>
                <a href="#" className="footer-link">
                  <i className="ri-phone-line"></i> Contact Us
                </a>
              </li>
            </ul>
          </div>
          <div className="col-lg-3 col-md-6">
            <h4 className="mb-3">Contact</h4>
            <p className="small">
              <i className="ri-map-pin-line me-2"></i>Bucharest, Str. Victoriei,
              120, Romania
            </p>
            <p className="small">
              <i className="ri-phone-line me-2"></i>(+40) 756 444 219
            </p>
            <p className="small">
              <i className="ri-mail-line me-2"></i>
              travelia.guided-tours@gmail.com
            </p>
          </div>
        </div>

        {/* Middle Section with Newsletter */}
        <div className="footer-middel mt-5 px-4 py-5">
          <div className="row align-items-center">
            <div className="col-lg-8">
              <h2 className="navbar-brand text-white fs-2 text-uppercase">
                Tra<span style={{ color: "#f26f55" }}>v</span>elia
              </h2>
              <p className="small mt-2 w-50 ">
                Travel is a transformative and enriching experience that allows
                individuals to explore new destinations, cultures, and
                landscapes.
              </p>
              <div className="d-flex flex-wrap gap-3 mt-3">
                <a href="#" className="footer-link">
                  Terms of Use
                </a>
                <a href="#" className="footer-link">
                  Privacy & Cookies
                </a>
                <a href="#" className="footer-link">
                  How the Site Works
                </a>
              </div>
            </div>
            <div className="col-lg-4 mt-4 mt-lg-0">
              <h5 className="fw-bold mb-3">Subscribe to Our Newsletter</h5>
              <form className="position-relative">
                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter your email"
                />
                <button
                  type="submit"
                  className="btn position-absolute top-0 end-0 mt-1 me-2"
                >
                  <i className="ri-send-plane-line"></i>
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="footer-bottom text-center mt-4 border-top pt-3 pb-3">
          <div className="row">
            <div className="col-md-6 text-start">
              <h6 className="mb-0 small">
                © 2025 iniTheme. All rights reserved
              </h6>
            </div>
            <div className="col-md-6 text-end">
              <h6 className="mb-0 small">Powered by @traveliainfocom</h6>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
