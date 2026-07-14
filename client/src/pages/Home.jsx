import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/api";
import { normalizeImageUrl } from "../utils/urlHelper";
import tirumala from "../assets/tirumala.jpg";
import { FaPrayingHands, FaTicketAlt, FaHandHoldingHeart, FaRegClock, FaMapMarkerAlt, FaArrowRight } from "react-icons/fa";

function Home() {
  const [temples, setTemples] = useState([]);

  useEffect(() => {
    fetchFeaturedTemples();
  }, []);

  const fetchFeaturedTemples = async () => {
    try {
      const res = await API.get("/temples");
      // Take up to 3 temples for the landing page
      setTemples(res.data.temples?.slice(0, 3) || []);
    } catch (err) {
      console.log("Error loading temples for home page:", err);
    }
  };

  return (
    <div className="bg-light min-vh-100">
      {/* Hero Section with Modern Dark Overlay and Gradient */}
      <div
        className="position-relative text-white d-flex align-items-center justify-content-center"
        style={{
          height: "85vh",
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.75)), url(${tirumala})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
        <div className="container text-center px-4" style={{ zIndex: 1 }}>
          <span className="badge bg-warning text-dark px-3 py-2 rounded-pill fw-bold mb-3 fs-6 animate__animated animate__fadeInDown">
            ✨ Simplify Your Spiritual Journey
          </span>
          <h1 className="display-2 fw-bold mb-3 text-shadow animate__animated animate__fadeIn">
            Experience Divine Darshan with Ease
          </h1>
          <p className="lead fs-4 text-light-50 mb-5 max-w-600 mx-auto animate__animated animate__fadeIn animate__delay-1s">
            Skip the long queues. Secure your darshan slots, download digital QR tickets, and support temple communities online.
          </p>
          <div className="d-flex flex-column flex-sm-row justify-content-center gap-3 animate__animated animate__fadeInUp animate__delay-1s">
            <Link
              to="/temples"
              className="btn btn-warning btn-lg px-5 py-3 fw-bold shadow-lg hover-scale transition"
            >
              Book Darshan Now <FaArrowRight className="ms-2" />
            </Link>
            <Link
              to="/donate"
              className="btn btn-outline-light btn-lg px-5 py-3 fw-bold hover-bg-light transition"
            >
              Make a Donation <FaHandHoldingHeart className="ms-2" />
            </Link>
          </div>
        </div>

        {/* Curved Wave Bottom Divider */}
        <div className="position-absolute bottom-0 start-0 end-0 w-100 overflow-hidden" style={{ lineHeight: 0 }}>
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" style={{ position: "relative", display: "block", width: "calc(100% + 1.3px)", height: "60px", transform: "rotateY(180deg)" }}>
            <path d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V120H1200V95.8C1130.5,120,1053.4,110.3,985.66,92.83Z" fill="#f8f9fa"></path>
          </svg>
        </div>
      </div>

      {/* Modern Features/Analytics Row */}
      <div className="container py-5 mt-n5 position-relative" style={{ zIndex: 10 }}>
        <div className="row justify-content-center g-4">
          <div className="col-md-4">
            <div className="card h-100 shadow border-0 text-center p-4 hover-shadow transition">
              <div className="d-inline-flex align-items-center justify-content-center bg-primary-subtle text-primary rounded-circle mb-3 mx-auto" style={{ width: "70px", height: "70px" }}>
                <FaTicketAlt size={30} />
              </div>
              <h4 className="fw-bold">Easy Slot Booking</h4>
              <p className="text-muted mb-0">Select your preferred date, timings, and price range to book hassle-free tickets in seconds.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card h-100 shadow border-0 text-center p-4 hover-shadow transition">
              <div className="d-inline-flex align-items-center justify-content-center bg-warning-subtle text-warning rounded-circle mb-3 mx-auto" style={{ width: "70px", height: "70px" }}>
                <FaPrayingHands size={32} />
              </div>
              <h4 className="fw-bold">Hassle-Free Verification</h4>
              <p className="text-muted mb-0">Download instant digital QR tickets on any device to scan and verify smoothly at the temple entrance.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card h-100 shadow border-0 text-center p-4 hover-shadow transition">
              <div className="d-inline-flex align-items-center justify-content-center bg-danger-subtle text-danger rounded-circle mb-3 mx-auto" style={{ width: "70px", height: "70px" }}>
                <FaHandHoldingHeart size={30} />
              </div>
              <h4 className="fw-bold">Temple Donations</h4>
              <p className="text-muted mb-0">Contribute securely online to support temple development, dining programs, and charitable initiatives.</p>
            </div>
          </div>
        </div>
      </div>

      {/* About Section */}
      <div className="container py-5 my-3">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <div className="position-relative">
              <img
                src={tirumala}
                alt="DarshanEase Pilgrimage"
                className="img-fluid rounded-4 shadow-lg w-100"
                style={{ objectFit: "cover", height: "400px" }}
              />
              <div className="position-absolute bottom-0 end-0 bg-warning text-dark p-4 rounded-4 shadow m-3 d-none d-sm-block">
                <h5 className="fw-bold mb-0">Over 50,000+</h5>
                <small className="fw-semibold">Devotees Served Monthly</small>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <span className="text-uppercase tracking-wider text-warning fw-bold mb-2 d-block">Our Mission</span>
            <h2 className="display-5 fw-bold mb-4">Digitizing Faith & Comfort</h2>
            <p className="lead text-muted mb-4">
              DarshanEase bridge the gap between traditional holy sites and modern convenience. We enable sacred pilgrimages to be organized seamlessly from the comfort of your home.
            </p>
            <div className="d-flex flex-column gap-3 mb-4">
              <div className="d-flex align-items-center gap-3">
                <span className="p-2 bg-success text-white rounded-circle"><FaRegClock size={16} /></span>
                <span className="fw-semibold text-dark">Real-time Slot Availability Updates</span>
              </div>
              <div className="d-flex align-items-center gap-3">
                <span className="p-2 bg-success text-white rounded-circle"><FaMapMarkerAlt size={16} /></span>
                <span className="fw-semibold text-dark">Comprehensive Guide to Multiple Temples</span>
              </div>
            </div>
            <Link to="/temples" className="btn btn-warning btn-lg fw-bold px-4 py-2 hover-scale">
              Explore Temples
            </Link>
          </div>
        </div>
      </div>

      {/* Dynamic Featured / Explore Temples Section */}
      <div className="bg-white py-5 shadow-sm border-top border-bottom">
        <div className="container py-4">
          <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center mb-5 text-center text-sm-start">
            <div>
              <span className="text-uppercase text-warning fw-bold mb-2 d-block">Explore Locations</span>
              <h2 className="fw-bold mb-0 display-6">Featured Pilgrimage Sites</h2>
            </div>
            <Link to="/temples" className="btn btn-outline-warning fw-bold mt-3 mt-sm-0 px-4 py-2 hover-bg-warning">
              View All Temples
            </Link>
          </div>

          <div className="row g-4">
            {temples.length > 0 ? (
              temples.map((temple) => (
                <div className="col-md-4" key={temple._id}>
                  <div className="card h-100 shadow border-0 hover-translate-y transition overflow-hidden">
                    <img
                      src={normalizeImageUrl(temple.image) || tirumala}
                      className="card-img-top"
                      alt={temple.name}
                      style={{ height: "230px", objectFit: "cover" }}
                    />
                    <div className="card-body p-4 d-flex flex-column">
                      <h4 className="card-title fw-bold mb-2">{temple.name}</h4>
                      <p className="text-muted d-flex align-items-center gap-2 mb-3">
                        <FaMapMarkerAlt className="text-warning" /> {temple.location}
                      </p>
                      <p className="card-text text-muted line-clamp-3 mb-4">{temple.description}</p>
                      <div className="mt-auto">
                        <Link
                          to={`/temples/${temple._id}`}
                          className="btn btn-warning w-100 fw-bold py-2 shadow-sm"
                        >
                          View Darshan Slots
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              // Fallback Featured card if database has no temples yet
              <div className="col-md-8 mx-auto">
                <div className="card shadow border-0 hover-translate-y transition overflow-hidden">
                  <div className="row g-0">
                    <div className="col-md-6">
                      <img
                        src={tirumala}
                        className="img-fluid h-100 w-100"
                        alt="Tirumala Temple"
                        style={{ objectFit: "cover", minHeight: "350px" }}
                      />
                    </div>
                    <div className="col-md-6 d-flex align-items-center">
                      <div className="card-body p-5">
                        <span className="badge bg-warning text-dark px-3 py-2 rounded-pill fw-bold mb-3 fs-7">
                          Top Destination
                        </span>
                        <h3 className="card-title fw-bold mb-2">Tirumala Venkateswara Temple</h3>
                        <p className="text-muted mb-3 d-flex align-items-center gap-2">
                          <FaMapMarkerAlt className="text-warning" /> Tirupati, Andhra Pradesh
                        </p>
                        <p className="card-text text-muted mb-4">
                          One of the world's most famous and visited Hindu pilgrimage sites dedicated to Lord Venkateswara, receiving millions of devotees from across the globe.
                        </p>
                        <Link to="/temples" className="btn btn-warning px-4 py-2 fw-bold shadow-sm">
                          Explore Booking Slots
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;