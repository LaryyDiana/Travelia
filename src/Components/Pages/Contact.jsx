import React from "react";
// import './ContactSection.css';

const ContactSection = () => {
  return (
    <div className="contact-section main-wrapper">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-xl-7 col-lg-9">
            <div className="contact-card">
              <h4 className="contact-heading">Feel Free to Write Us Anytime</h4>
              <form method="post" className="contact-form">
                <div className="row g-4">
                  <div className="col-sm-6">
                    <input
                      className="form-control custom-input"
                      type="text"
                      placeholder="Enter your name"
                    />
                  </div>
                  <div className="col-sm-6">
                    <input
                      className="form-control custom-input"
                      type="email"
                      placeholder="Enter your email"
                    />
                  </div>
                  <div className="col-sm-6">
                    <input
                      className="form-control custom-input"
                      type="text"
                      placeholder="Your phone"
                    />
                  </div>
                  <div className="col-sm-6">
                    <input
                      className="form-control custom-input"
                      type="text"
                      placeholder="Select subject"
                    />
                  </div>
                  <div className="col-sm-12">
                    <textarea
                      className="form-control custom-textarea"
                      rows="5"
                      placeholder="Enter your message..."
                    ></textarea>
                  </div>
                </div>
                <div className=" mt-4">
                  <button type="submit" className="btn send-btn">
                    Send Message
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      <div className="map-container">
        <iframe
          title="Google Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4861870.401809195!2d21.8489437!3d45.943161!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40b1ff5f7c8f6e3f%3A0x7a66d5cfb43b0c3b!2sRomania!5e0!3m2!1sen!2sro!4v1700000000000"
          className="map-frame"
          allowFullScreen
          loading="lazy"
        ></iframe>
      </div>
    </div>
  );
};

export default ContactSection;
