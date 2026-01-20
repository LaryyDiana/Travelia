import React, { useEffect, useState, useContext } from "react";
import { CartContext } from "../../context/CartContext";
import { Link } from "react-router-dom";

// Bootstrap CSS și JS
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

// Stiluri proprii
import "../../index.css";

import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import bgvideo from "../../assets/travel1.mp4";
import user1 from "../../assets/user-1.jpeg";
import user2 from "../../assets/user-2.png";
import user3 from "../../assets/user-3.png";
import user4 from "../../assets/user-4.jpeg";

import hand from "../../assets/hand.png";

import destination1 from "../../assets/destination-1.jpg";
import destination2 from "../../assets/destination-2.png";
import destination3 from "../../assets/destination-3.jpeg";
import destination4 from "../../assets/destination-4.png";
import destination5 from "../../assets/destination-5.png";
import destination6 from "../../assets/destination-6.png";
import destination7 from "../../assets/destination-7.png";

import Explore1 from "../../assets/explore-1.svg";
import Explore2 from "../../assets/explore-2.svg";
import Explore3 from "../../assets/explore-3.svg";
import Explore4 from "../../assets/explore-4.svg";
import Explore5 from "../../assets/explore-5.svg";

import exploreImg1 from "../../assets/explore-img1.png";
import exploreImg2 from "../../assets/explore-img2.png";
import exploreImg3 from "../../assets/explore-img3.png";
import exploreImg4 from "../../assets/explore-img4.png";
import exploreImg5 from "../../assets/explore-img5.png";

import aboutbanner from "../../assets/about-banner-three.png";

import tst from "../../assets/testimonial-1.jpeg";
import tstbanner from "../../assets/testimonial-banner.png";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

import brand1 from "../../assets/brand-1.jpeg";
import brand2 from "../../assets/brand-2.jpeg";
import brand3 from "../../assets/brand-3.jpeg";
import brand4 from "../../assets/brand-4.png";
import brand5 from "../../assets/brand-5.png";

import news4 from "../../assets/news-4.png";
import news5 from "../../assets/news-5.png";
import news6 from "../../assets/news-6.png";

import tourData from "../../../src/Data/Tours.json";

//Denumim aceasta componenta React "Index"
function Index() {
  //Cream un state numit tours si ii punem o functie numita setTours care modifica lista. Initial lista de tururi este un array gol
  const [tours, setTours] = useState([]);
  const [visibleCount, setVisibleCount] = useState(6); //State-ul care controleaza cate tururi sunt afisate. Initial sunt 6
  //Folosim Context API. CartItems sunt produsele din cos, addTocart- functia care adauga produsele in cos, iar datele vin din CartContext
  const { cartItems, addToCart } = useContext(CartContext);

  //Facem ca useEffect sa ruleze o singura data, la incarcarea componentei. Vom copia datele din tourData in state-ul tours
  useEffect(() => {
    setTours(tourData);
  }, []);

  const handleBookNow = (tour) => {
    //Functie apelata cand utilizatorul apasa "Book now" iar fct priemste ca parametru turul selectat
    const alreadyInCart = cartItems.find((item) => item.id === tour.id); //cu find verificam sa vedem daca turul exista deja in cos

    if (alreadyInCart) {
      toast.error("Item already in cart");
    } else {
      addToCart({ ...tour, quantity: 1 });
      toast.success("Tour added to cart!");
    }
  };

  const [activeIndex, setActiveIndex] = useState(0);

  const tabs = [
    { title: "Visiting & Exploring", img: Explore1, exploreImg: exploreImg1 },
    { title: "Boating & Kayaking", img: Explore2, exploreImg: exploreImg2 },
    { title: "Trailers & Sports", img: Explore3, exploreImg: exploreImg3 },
    { title: "Mountain & Hill Hiking", img: Explore4, exploreImg: exploreImg4 },
    { title: "Paragliding Tours", img: Explore5, exploreImg: exploreImg5 },
    { title: "Music & Relaxing", img: Explore2, exploreImg: exploreImg2 },
    { title: "Mountain & Hill Hiking", img: Explore4, exploreImg: exploreImg4 },
    { title: "Fishing & Swimming", img: Explore1, exploreImg: exploreImg1 },
  ];

  return (
    <>
      <div>
        <ToastContainer position="top-right" autoClose={2500} theme="dark" />
        <div className="hero-header section">
          <video autoPlay muted loop playsInline className="hero-video">
            <source src={bgvideo} type="video/mp4" />
          </video>

          <div className="hero-overlay text-white">
            <div className="container">
              <div className="row">
                <div className="col-xl-6">
                  <h1 className="hero-title">
                    From Romania to the world,
                    <br />
                    Travelia guides your journey!
                  </h1>
                  <p className="hero-description">
                    "With Travelia, discover the true beauty of Romania - from
                    hidden villages and ancient forests to vibrant cities and
                    unforgettable local stories"
                  </p>

                  <div className="d-flex align-items-center">
                    <div className="users">
                      <img src={user1} className="user-img" alt="user-image" />
                      <img src={user2} className="user-img" alt="user-image" />
                      <img src={user3} className="user-img" alt="user-image" />
                      <img src={user4} className="user-img" alt="user-image" />
                      <span>5k +</span>
                    </div>
                    <p className="m-0 px-3 fs-6 fw-semibold">Happy Customer</p>
                    <img
                      src={hand}
                      className="img-fluid"
                      alt="hand-image"
                      width={40}
                      height={40}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="container w-100 travel-box p-4  bg-dark text-white rounded z-0">
              <div className="row align-items-center justify-content-between w-100 gap-4 gap-xl-0">
                <div
                  className="col-xl-2 travel-info"
                  style={{ borderRight: "1px solid rgba(248, 250, 252, .08)" }}
                >
                  <label className="form-label fw-semibold fs-5 text-white">
                    <i className="bi bi-geo-alt-fill me-2 fs-6"></i>
                    Destination
                  </label>
                  <select className="form-select bg-dark text-white border-secondary border-0">
                    <option>Transilvanya</option>
                    <option>Oltenia</option>
                    <option>Muntenia</option>
                    <option>Moldova</option>
                    <option>Dobrogea</option>
                    <option>Crișana</option>
                    <option>Banat</option>
                  </select>
                </div>

                <div
                  className="col-xl-2 travel-info"
                  style={{ borderRight: "1px solid rgba(248, 250, 252, .08)" }}
                >
                  <label className="form-label fw-semibold fs-5  text-white">
                    <i className="bi bi-airplane-fill me-2 fs-6"></i>
                    Tour Type
                  </label>
                  <select className="form-select bg-dark text-white border-secondary border-0">
                    <option>Pre-book Type</option>
                    <option>Instant Booking</option>
                    <option>Custom Package</option>
                  </select>
                </div>

                <div
                  className="col-xl-2 travel-info"
                  style={{ borderRight: "1px solid rgba(248, 250, 252, .08)" }}
                >
                  <label className="form-label fw-semibold fs-5  text-white">
                    <i className="bi bi-clock fs-6 me-2"></i>
                    Date From
                  </label>
                  <input
                    type="date"
                    id="datepicker"
                    className="form-control bg-dark text-white border-0"
                  />
                </div>

                <div
                  className="col-xl-2 travel-info"
                  style={{ borderRight: "1px solid rgba(248, 250, 252, .08)" }}
                >
                  <label className="form-label fw-semibold fs-5  text-white">
                    <i className="bi bi-person me-2"></i>
                    Guests
                  </label>
                  <select className="form-select bg-dark text-white border-0">
                    <option>02</option>
                    <option>01</option>
                    <option>03</option>
                    <option>04+</option>
                  </select>
                </div>

                <div className="col-xl-2 text-center">
                  <button
                    className="travel-btn py-3 px-5 fs-6 btn btn-primary fw-semibold"
                    style={{
                      backgroundColor: "#f26f55",
                      border: "none",
                      cursor: "pointer",
                    }}
                  >
                    Search Plan
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="banner-container section">
          <div className="container">
            <div className="row text-center mb-5">
              <div className="section-title">
                <p>special offers</p>
                <h2>
                  Discover our special offers - big adventures & small prices
                </h2>
              </div>
            </div>
          </div>

          <div className="container">
            <div className="row">
              <div className="col-lg-6 mb-4">
                <div className="banner-content z-1 py-5 px-4 rounded-3 banner-bg-1 text-white">
                  <p className="highlight-text">Save up to</p>
                  <h4 className="fs-1 fw-semibold">50%</h4>
                  <p className="pera fs-4 fw-bold">
                    Let’s Explore Romania Together!
                  </p>
                  <div className="location d-flex align-items-center gap-2">
                    <i className="bi bi-geo-alt"></i>
                    <p className="name mb-0">Transilvanya, Romania</p>
                  </div>
                  <button className="btn banner-btn px-4">Booking Now</button>
                </div>
              </div>
              <div className="col-lg-6 mb-4">
                <div className="banner-content z-1 py-5 px-4 rounded-3 banner-bg-1 text-white">
                  <h4 className="fs-1 fw-semibold">Nearby Hotel</h4>
                  <p className="pera">
                    Up to <span className="highlights-text">50%</span> Off
                  </p>
                  <div className="location d-flex align-items-center gap-2">
                    <i className="bi bi-geo-alt"></i>
                    <p className="name mb-0">Dobrogea, Romania</p>
                  </div>
                  <button className="btn banner-btn px-4">Booking Now</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="tours-container section">
          <div className="container">
            <div className="row text-center mb-5">
              <div className="section-title d-flex align-items-center flex-column">
                <p>Features Tour</p>
                <h2>
                  Most Favorite Tour Place
                  <br />
                  in Romania
                </h2>
              </div>
            </div>
          </div>

          <div className="container">
            <div className="row">
              <Swiper
                slidesPerView={4}
                spaceBetween={20}
                breakpoints={{
                  1399: { slidesPerView: 4 },
                  1199: { slidesPerView: 3 },
                  991: { slidesPerView: 2 },
                  767: { slidesPerView: 1.5 },
                  0: { slidesPerView: 1 },
                }}
                className="mt-4 swiper position-relative"
              >
                {tours
                  .filter((tour) => tour.id >= 19 && tour.id <= 25)
                  .map((tour) => (
                    <SwiperSlide key={tour.id}>
                      <div className="card h-100 tour-card shadow-sm position-relative">
                        <div className="position-relative">
                          <Link to={`/TourDetails/${tour.id}`}>
                            <img
                              src={tour.image}
                              className="card-img-top rounded-3"
                              alt={tour.title}
                            />
                          </Link>
                          <i
                            className="ri-shopping-cart-2-line fs-5 text-white position-absolute top-0 end-0 m-2"
                            role="button"
                            onClick={() => handleBookNow(tour)}
                          ></i>
                        </div>
                        <div className="card-body py-3">
                          <h5 className="card-title fw-semibold mb-1">
                            {tour.title}
                          </h5>
                          <p className="mb-3">
                            <i className="ri-map-pin-line me-1"></i>
                            {tour.location}
                          </p>
                          <div
                            className="d-flex flex-wrap justify-content-between small mb-3 p-2 rounded-2"
                            style={{ backgroundColor: "rgba(248,250,252,.08)" }}
                          >
                            <div className="me-3">
                              <i className="ri-time-line me-1"></i>
                              {tour.duration}
                            </div>
                            <div>
                              <i className="ri-user-line me-1"></i>
                              {tour.persons}
                            </div>
                          </div>
                          <div className="d-flex mt-2 align-items-center justify-content-between small">
                            <div className="fs-5" style={{ color: "#8f94a3" }}>
                              From
                              <span className="text-white fw-bold">
                                {" "}
                                {tour.price} RON
                              </span>
                            </div>
                            <div>
                              <i className="ri-star-fill text-warning me-1"></i>
                              <span>
                                {tour.rating} ({tour.reviews})
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </SwiperSlide>
                  ))}
              </Swiper>
            </div>
          </div>
        </div>

        <div className="about-section section">
          <div className="container about">
            <div className="row">
              <div className="col-lg-6">
                <div className="section-title">
                  <div className="row">
                    <p>Special Offers</p>
                    <h2>Get The Best Travel Experience With Travelia</h2>
                  </div>
                </div>
                <p className="about-para">
                  Travel is a transformative and enriching experience that
                  allows individuals to explore new destinations, cultures, and
                  landscapes. It is a fundamental human activity that has been
                  practiced for centuries and continues to be a source of joy,
                  learning, and personal growth.
                </p>
                <p className="about-para">
                  Travel is a transformative and enriching experience that
                  allows individuals to explore new destinations, cultures...
                </p>
                <button className="btn">
                  Learn More <i className="ri-arrow-right-up-line"></i>
                </button>
                <div className="user-icon d-flex gap-3 mt-4">
                  <i className="ri-user-line"></i>
                  <p className="about-para">
                    2,500 People Booked Tomorrow Land Event in the Last 24 hours
                  </p>
                </div>
              </div>
              <div className="col-lg-6 mt-xl-0 mt-5">
                <div className="about-img">
                  <img
                    src={aboutbanner}
                    alt="Travel Group"
                    className="img-fluid rounded-4"
                  />
                </div>
                <div className="row stats-box mt-5 text-center">
                  <div className="col-md-4 mb-3">
                    <h4>150k</h4>
                    <span>Happy Traveler</span>
                  </div>
                  <div className="col-md-4 mb-3">
                    <h4>95.7%</h4>
                    <span>Satisfaction Rate</span>
                  </div>
                  <div className="col-md-4 mb-3">
                    <h4>5000+</h4>
                    <span>Tour Completed</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="tours-container section tours-container-2 position-relative">
          <div className="container">
            <div className="row text-center mb-5">
              <div className="section-title">
                <p>Features Tour</p>
                <h2>
                  Most Favorite Tour Place <br />
                  in Romania
                </h2>
              </div>
            </div>
          </div>

          <div className="container">
            <div className="row">
              <Swiper
                slidesPerView={4}
                spaceBetween={20}
                breakpoints={{
                  1399: { slidesPerView: 4 },
                  1199: { slidesPerView: 3 },
                  991: { slidesPerView: 2 },
                  767: { slidesPerView: 1.5 },
                  0: { slidesPerView: 1 },
                }}
                className="mt-4 swiper position-relative"
              >
                {tours
                  .filter((tour) => tour.id >= 26 && tour.id <= 30)
                  .map((tour) => (
                    <SwiperSlide key={tour.id}>
                      <div className="card h-100 tour-card shadow-sm position-relative">
                        <div className="position-relative">
                          <Link to={`/TourDetails/${tour.id}`}>
                            <img
                              src={tour.image}
                              className="card-img-top rounded-3"
                              alt={tour.title}
                            />
                          </Link>
                          <i
                            className="ri-shopping-cart-2-line fs-5 text-white position-absolute top-0 end-0 m-2"
                            role="button"
                            onClick={() => handleBookNow(tour)}
                          ></i>
                        </div>
                        <div className="card-body py-3">
                          <h5 className="card-title fw-semibold mb-1">
                            {tour.title}
                          </h5>
                          <p className="mb-3">
                            <i className="ri-map-pin-line me-1"></i>
                            {tour.location}
                          </p>
                          <div
                            className="d-flex flex-wrap justify-content-between small mb-3 p-2 rounded-2"
                            style={{ backgroundColor: "rgba(248,250,252,.08)" }}
                          >
                            <div className="me-3">
                              <i className="ri-time-line me-1"></i>
                              {tour.duration}
                            </div>
                            <div>
                              <i className="ri-user-line me-1"></i>
                              {tour.persons}
                            </div>
                          </div>
                          <div className="d-flex mt-2 align-items-center justify-content-between small">
                            <div className="fs-5" style={{ color: "#8f94a3" }}>
                              From
                              <span className="text-white fw-bold">
                                {" "}
                                {tour.price} RON
                              </span>
                            </div>
                            <div>
                              <i className="ri-star-fill text-warning me-1"></i>
                              <span>
                                {tour.rating} ({tour.reviews})
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </SwiperSlide>
                  ))}
              </Swiper>
            </div>
          </div>
        </div>

        <div className="destination-container section">
          <div className="container">
            <div className="row text-center mb-5">
              <div className="section-title">
                <p>Destination List</p>
                <h2>
                  Explore The Beautiful <br /> Places
                </h2>
              </div>
            </div>
          </div>

          <div className="container">
            <div className="row">
              <div className="col-xl-4 col-lg-7 col-md-7 mb-4 mb-lg-2">
                <div className="destination-item w-100 rounded-3 text-white">
                  <img src={destination1} alt="destination-image" />
                  <div className="ratting-badge">
                    <i className="ri-star-s-fill"></i>
                    9.5
                  </div>
                  <div className="destination-info p-4 w-100">
                    <div className="destination-name">
                      <p className="pera m-0 fs-2 fw-bold">The Danube Gorges</p>
                      <div className="location d-flex gap-2">
                        <i className="ri-map-pin-line"></i>
                        <p className="name m-0">Orșova</p>
                      </div>
                    </div>
                    <div className="arrow-btn">
                      <i className="ri-arrow-right-line fs-4"></i>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-xl-4 col-lg-7 col-md-7 mb-4 mb-lg-2">
                <div className="destination-item w-100 rounded-3 text-white">
                  <img src={destination2} alt="destination-image" />
                  <div className="ratting-badge">
                    <i className="ri-star-s-fill"></i>
                    4.5
                  </div>
                  <div className="destination-info p-4 w-100">
                    <div className="destination-name">
                      <p className="pera m-0 fs-2 fw-bold">
                        Roșia Montană Mining Area
                      </p>
                      <div className="location d-flex gap-2">
                        <i className="ri-map-pin-line"></i>
                        <p className="name m-0">Alba</p>
                      </div>
                    </div>
                    <div className="arrow-btn">
                      <i className="ri-arrow-right-line fs-4"></i>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-xl-4 col-lg-7 col-md-7 mb-4 mb-lg-2">
                <div className="destination-item w-100 rounded-3 text-white">
                  <img src={destination3} alt="destination-image" />
                  <div className="ratting-badge">
                    <i className="ri-star-s-fill"></i>
                    4.5
                  </div>
                  <div className="destination-info p-4 w-100">
                    <div className="destination-name">
                      <p className="pera m-0 fs-2 fw-bold">Turda Salt Mine</p>
                      <div className="location d-flex gap-2">
                        <i className="ri-map-pin-line"></i>
                        <p className="name m-0">Cluj</p>
                      </div>
                    </div>
                    <div className="arrow-btn">
                      <i className="ri-arrow-right-line fs-4"></i>
                    </div>
                  </div>
                </div>
              </div>

              <div className="destination-gallery">
                <div className="row mt-4">
                  <div className="col-lg-3 col-md-6 col-sm-6 mb-4">
                    <div className="destination-item w-100 rounded-3 text-white">
                      <img src={destination4} alt="destination-image" />
                      <div className="ratting-badge">
                        <i className="ri-star-s-fill"></i>
                        4.5
                      </div>
                      <div className="destination-info p-4 w-100">
                        <div className="destination-name">
                          <p className="pera m-0 fs-2 fw-bold">
                            Alba Carolina Fortress
                          </p>
                          <div className="location d-flex gap-2">
                            <i className="ri-map-pin-line"></i>
                            <p className="name m-0">Alba Iulia</p>
                          </div>
                        </div>
                        <div className="arrow-btn">
                          <i className="ri-arrow-right-line fs-4"></i>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="col-lg-3 col-md-6 col-sm-6 mb-4">
                    <div className="destination-item w-100 rounded-3 text-white">
                      <img src={destination5} alt="destination-image" />
                      <div className="ratting-badge">
                        <i className="ri-star-s-fill"></i>
                        4.5
                      </div>
                      <div className="destination-info p-4 w-100">
                        <div className="destination-name">
                          <p className="pera m-0 fs-2 fw-bold">
                            Parlament Building
                          </p>
                          <div className="location d-flex gap-2">
                            <i className="ri-map-pin-line"></i>
                            <p className="name m-0">Bucharest</p>
                          </div>
                        </div>
                        <div className="arrow-btn">
                          <i className="ri-arrow-right-line fs-4"></i>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="col-lg-3 col-md-6 col-sm-6 mb-4">
                    <div className="destination-item w-100 rounded-3 text-white">
                      <img src={destination6} alt="destination-image" />
                      <div className="ratting-badge">
                        <i className="ri-star-s-fill"></i>
                        4.5
                      </div>
                      <div className="destination-info p-4 w-100">
                        <div className="destination-name">
                          <p className="pera m-0 fs-2 fw-bold">
                            Hunyadi Castle
                          </p>
                          <div className="location d-flex gap-2">
                            <i className="ri-map-pin-line"></i>
                            <p className="name m-0">Hunedoara</p>
                          </div>
                        </div>
                        <div className="arrow-btn">
                          <i className="ri-arrow-right-line fs-4"></i>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="col-lg-3 col-md-6 col-sm-6 mb-4">
                    <div className="destination-item w-100 rounded-3 text-white">
                      <img src={destination7} alt="destination-image" />
                      <div className="ratting-badge">
                        <i className="ri-star-s-fill"></i>
                        4.5
                      </div>
                      <div className="destination-info p-4 w-100">
                        <div className="destination-name">
                          <p className="pera m-0 fs-2 fw-bold">Bicaz Gorge</p>
                          <div className="location d-flex gap-2">
                            <i className="ri-map-pin-line"></i>
                            <p className="name m-0">Piatra Neamț</p>
                          </div>
                        </div>
                        <div className="arrow-btn">
                          <i className="ri-arrow-right-line fs-4"></i>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="explore-section section">
          <div className="container">
            <div className="row text-center">
              <div className="section-title">
                <p>Explore The World</p>
                <h2>
                  Our Best Offer Package <br />
                  For You
                </h2>
              </div>
            </div>

            <div className="row py-5 mt-5">
              <div className="col-lg-6">
                <div className="explore-tabs-wrap p-4 pb-2 rounded-3">
                  {tabs.map((tab, index) => (
                    <div
                      key={index}
                      className={`explore-tabs mb-4 ${
                        activeIndex === index ? "active" : ""
                      }`}
                      onClick={() => setActiveIndex(index)}
                      style={{ cursor: "pointer" }}
                    >
                      <h3>
                        <img src={tab.img} className="me-3 img-fluid" alt="" />
                        {tab.title}
                      </h3>
                    </div>
                  ))}
                </div>
              </div>

              <div className="col-lg-6 explore-content text-white">
                <h2 className="pb-3">{tabs[activeIndex].title}</h2>
                <p className="mb-4">
                  Romania offers a diverse and captivating natural landscape,
                  making it an ideal destination for both fishing and swimming
                  enthusiasts. From crystal-clear mountain rivers and peaceful
                  lakes to the wide stretches of the Danube and the sandy
                  beaches of the Black Sea, visitors can enjoy a perfect balance
                  of relaxation and adventure.
                </p>

                <span>
                  <p className="m-0 mb-2 ps-3">
                    With a history shaped by ancient civilizations, medieval
                    kingdoms, and cultural influences from both East and West,
                    Romania is home to remarkable castles, fortified churches,
                    and well-preserved historic cities.
                  </p>
                </span>
                <span>
                  <p className="m-0 mb-3 ps-3">
                    Charming towns such as Brașov, Sibiu, and Sighișoara invite
                    visitors to explore cobbled streets, colorful architecture,
                    and a strong sense of tradition.
                  </p>
                </span>

                <div className="explore-image">
                  <img
                    src={tabs[activeIndex].exploreImg}
                    className="img-fluid rounded-4"
                    alt=""
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="testimonials-container section">
          <div className="container">
            <div className="row text-center mb-5">
              <div className="section-title">
                <p>Testimonial</p>
                <h2>
                  What People Have Said
                  <br /> About Our Service
                </h2>
              </div>
            </div>
          </div>
          <div className="container">
            <div className="row align-items-center">
              <div className="col-md-6">
                <Swiper className="tst-swiper" loop={true}>
                  <SwiperSlide>
                    <div className="tst-item">
                      <div className="tst-user d-flex align-items-center gap-2">
                        <img
                          src={tst}
                          alt="testimonials-image"
                          width={50}
                          height={50}
                          className="img-fluid rounded-circle border border-white"
                        />
                        <p className="mb-0 fw-bold text-white fs-6">
                          Popescu David<span className="fw-normal"></span>{" "}
                        </p>
                      </div>
                      <div className="tst-rattings mt-3 mb-4">
                        <i className="ri-star-fill"></i>
                        <i className="ri-star-fill ps-1"></i>
                        <i className="ri-star-fill ps-1"></i>
                        <i className="ri-star-fill ps-1"></i>
                        <i className="ri-star-fill ps-1"></i>
                      </div>
                      <p className="fw-bold fs-5 mb-4">
                        The best experience ever and I had the best time in my
                        life with you guys!
                      </p>
                      <div className="tst-footer d-flex align-items-center justify-content-between">
                        <a
                          href="#"
                          className="text-white text-decoration-none fw-semibold text-uppercase fs-4 m-0"
                        >
                          Tra
                          <span style={{ color: "rgb(242, 111, 85)" }}>v</span>
                          elia
                        </a>
                        <p className="mb-0">Jan 11, 2026</p>
                      </div>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="tst-item">
                      <div className="tst-user d-flex align-items-center gap-2">
                        <img
                          src={tst}
                          alt="testimonials-image"
                          width={50}
                          height={50}
                          className="img-fluid rounded-circle border border-white"
                        />
                        <p className="mb-0 fw-bold text-white fs-6">
                          Popescu David<span className="fw-normal"></span>{" "}
                        </p>
                      </div>
                      <div className="tst-rattings mt-3 mb-4">
                        <i className="ri-star-fill"></i>
                        <i className="ri-star-fill ps-1"></i>
                        <i className="ri-star-fill ps-1"></i>
                        <i className="ri-star-fill ps-1"></i>
                        <i className="ri-star-fill ps-1"></i>
                      </div>
                      <p className="fw-bold fs-5 mb-4">
                        The best experience ever and I had the best time in my
                        life with you guys!
                      </p>
                      <div className="tst-footer d-flex align-items-center justify-content-between">
                        <a
                          href="#"
                          className="text-white text-decoration-none fw-semibold text-uppercase fs-4 m-0"
                        >
                          Tra
                          <span style={{ color: "rgb(242, 111, 85)" }}>v</span>
                          elia
                        </a>
                        <p className="mb-0">Jan 20, 2025</p>
                      </div>
                    </div>
                  </SwiperSlide>
                </Swiper>
              </div>
              <div className="col-md-6">
                <div className="tst-banner rounded-5 overflow-hidden position-relative">
                  <img
                    src={tstbanner}
                    alt="testimonials-banner"
                    className="img-fluid"
                  />
                  <span className="bi bi-play-fill"></span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="brands-container section">
          <div className="container">
            <div className="row">
              <Swiper
                className="brand-swiper"
                slidesPerView={4}
                spaceBetween={30}
                loop={true}
                autoplay={true}
                centeredSlides={true}
              >
                <SwiperSlide>
                  <div className="brand-image">
                    <img src={brand1} alt="brand-image" className="img-fluid" />
                  </div>
                </SwiperSlide>
                <SwiperSlide>
                  <div className="brand-image">
                    <img src={brand2} alt="brand-image" className="img-fluid" />
                  </div>
                </SwiperSlide>
                <SwiperSlide>
                  <div className="brand-image">
                    <img src={brand3} alt="brand-image" className="img-fluid" />
                  </div>
                </SwiperSlide>
                <SwiperSlide>
                  <div className="brand-image">
                    <img src={brand4} alt="brand-image" className="img-fluid" />
                  </div>
                </SwiperSlide>
                <SwiperSlide>
                  <div className="brand-image">
                    <img src={brand5} alt="brand-image" className="img-fluid" />
                  </div>
                </SwiperSlide>
                <SwiperSlide>
                  <div className="brand-image">
                    <img src={brand3} alt="brand-image" className="img-fluid" />
                  </div>
                </SwiperSlide>
                <SwiperSlide>
                  <div className="brand-image">
                    <img src={brand4} alt="brand-image" className="img-fluid" />
                  </div>
                </SwiperSlide>
              </Swiper>
            </div>
          </div>
        </div>

        <div className="blog-section section">
          <div className="container">
            <div className="row text-center mb-5">
              <div className="section-title">
                <p>News & Article</p>
                <h2>
                  Latest News & Articles From The
                  <br />
                  Blog Posts
                </h2>
              </div>
            </div>
          </div>
          <div className="container">
            <div className="row g-4">
              <div className="col-lg-4">
                <div className="blog-card">
                  <div className="blog-img">
                    <img
                      src={news4}
                      alt=""
                      className="card-img-top rounded-3"
                    />
                  </div>
                  <div className="blog-card-body">
                    <h6 className="mb-2">Tour Guide</h6>
                    <h5 className="card-title text-white">
                      The World is a Book and Those Who do not Travel Read Only
                      One Page.
                    </h5>
                    <div className="d-flex justify-content-between align-items-center mt-4">
                      <div className="authors d-flex">
                        <img src={user1} alt="user-image" />
                        <img src={user2} alt="user-image" />
                        <img src={user3} alt="user-image" />
                        <img src={user4} alt="user-image" />
                      </div>
                      <span>10 Min Read</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-4">
                <div className="blog-card">
                  <div className="blog-img">
                    <img
                      src={news5}
                      alt=""
                      className="card-img-top rounded-3"
                    />
                  </div>
                  <div className="blog-card-body">
                    <h6 className="mb-2">Tour Guide</h6>
                    <h5 className="card-title text-white">
                      The World is a Book and Those Who do not Travel Read Only
                      One Page.
                    </h5>
                    <div className="d-flex justify-content-between align-items-center mt-4">
                      <div className="authors d-flex">
                        <img src={user1} alt="user-image" />
                        <img src={user2} alt="user-image" />
                        <img src={user3} alt="user-image" />
                        <img src={user4} alt="user-image" />
                      </div>
                      <span>10 Min Read</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-4">
                <div className="blog-card">
                  <div className="blog-img">
                    <img
                      src={news6}
                      alt=""
                      className="card-img-top rounded-3"
                    />
                  </div>
                  <div className="blog-card-body">
                    <h6 className="mb-2">Tour Guide</h6>
                    <h5 className="card-title text-white">
                      The World is a Book and Those Who do not Travel Read Only
                      One Page.
                    </h5>
                    <div className="d-flex justify-content-between align-items-center mt-4">
                      <div className="authors d-flex">
                        <img src={user1} alt="user-image" />
                        <img src={user2} alt="user-image" />
                        <img src={user3} alt="user-image" />
                        <img src={user4} alt="user-image" />
                      </div>
                      <span>10 Min Read</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ----------------------TRAVEL PLANS - START------------------------ */}
        <div className="price-section section">
          <div className="container">
            <div className="section-title mb-5">
              <div className="row text-center">
                <p>Package Pricing Plan</p>
                <h2>
                  Simply Choose The Pricing Plan <br /> That Fits You Best
                </h2>
              </div>
            </div>
            <div className="row g-4">
              <div className="col-lg-4">
                <div className="pricing-card">
                  <h5>Basic</h5>
                  <p className="mb-3">Best for personal and basic needs</p>
                  <div className="pricing-content d-flex align-items-center gap-3 border-top">
                    <h2>560 RON</h2>
                    <span>One-time payment</span>
                  </div>
                  <ul className="list-unstyled mt-4">
                    <li className="mb-4">
                      {" "}
                      <i className="ri-check-line"></i> Round-trip transport by
                      bus or minivan
                    </li>
                    <li className="mb-4">
                      {" "}
                      <i className="ri-check-line"></i> Guided tours of main
                      atractions
                    </li>
                    <li className="mb-4">
                      {" "}
                      <i className="ri-check-line"></i> Basic travel insurence
                    </li>
                    <li className="mb-4 disabled-li">
                      {" "}
                      <i className="ri-check-line"></i> Digital map and travel
                      guide
                    </li>
                    <li className="mb-4 disabled-li">
                      {" "}
                      <i className="ri-check-line"></i> Online booking engine
                    </li>
                    <li className="mb-4 disabled-li">
                      {" "}
                      <i className="ri-check-line"></i> Business Card Scanner
                    </li>
                  </ul>
                  <button className="btn text-white">
                    Buy Now <i className="ri-arrow-right-up-line"></i>
                  </button>
                  <p className="text-white mt-3">
                    Per month +2% per online Booking
                  </p>
                </div>
              </div>

              <div className="col-lg-4">
                <div className="pricing-card">
                  <h5>
                    Premium
                    <span className="popular-tag text-white">popular</span>
                  </h5>
                  <p className="mb-3">Best for personal and basic needs</p>
                  <div className="pricing-content d-flex align-items-center gap-3 border-top">
                    <h2>1500 RON</h2>
                    <span>One-time payment</span>
                  </div>
                  <ul className="list-unstyled my-4">
                    <li className="mb-4">
                      {" "}
                      <i className="ri-check-line"></i> Round-trip transport by
                      bus or minivan
                    </li>
                    <li className="mb-4">
                      {" "}
                      <i className="ri-check-line"></i> Guided tours of main
                      atractions
                    </li>
                    <li className="mb-4">
                      {" "}
                      <i className="ri-check-line"></i> Basic travel insurence
                    </li>
                    <li className="mb-4">
                      {" "}
                      <i className="ri-check-line"></i> Digital map and travel
                      guide
                    </li>
                    <li className="mb-4">
                      {" "}
                      <i className="ri-check-line"></i> Online booking engine
                    </li>
                    <li className="mb-4 disabled-li">
                      {" "}
                      <i className="ri-check-line"></i> Business Card Scanner
                    </li>
                  </ul>
                  <button className="btn">
                    Buy Now <i className="ri-arrow-right-up-line"></i>
                  </button>
                  <p className="text-white mt-3">
                    Per month +1.9% per online Booking
                  </p>
                </div>
              </div>

              <div className="col-lg-4">
                <div className="pricing-card">
                  <h5>Custom</h5>
                  <p className="mb-3">Best for personal and basic needs</p>
                  <ul className="list-unstyled my-4">
                    <li className="mb-4">
                      {" "}
                      <i className="ri-check-line"></i> Private transport in a
                      luxury minivan
                    </li>
                    <li className="mb-4">
                      {" "}
                      <i className="ri-check-line"></i> Exclusive guided tours
                      with tickets included
                    </li>
                    <li className="mb-4">
                      {" "}
                      <i className="ri-check-line"></i> Unlimited Everything
                    </li>
                    <li className="mb-4">
                      {" "}
                      <i className="ri-check-line"></i> Professional photography
                      included during tours
                    </li>
                    <li className="mb-4">
                      {" "}
                      <i className="ri-check-line"></i> Premium travel insurence
                      and 24/7 assistance
                    </li>
                    <li className="mb-4">
                      {" "}
                      <i className="ri-check-line"></i> Airport/train station
                      transfers included
                    </li>
                    <li className="mb-4">
                      {" "}
                      <i className="ri-check-line"></i> Online booking engine
                    </li>
                    <li className="mb-4">
                      {" "}
                      <i className="ri-check-line"></i> Business Card Scanner
                    </li>
                  </ul>
                  <button className="btn">
                    Contact <i className="ri-arrow-right-up-line"></i>
                  </button>
                  <p className="text-white mt-3">Please contact anytime</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* ----------------------TRAVEL PLANS - END------------------------ */}
    </>
  );
}

export default Index;
