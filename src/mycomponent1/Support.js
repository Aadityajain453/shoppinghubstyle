import React, { useState } from 'react';

const Support = () => {
  // State for the contact form
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Order Tracking',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate sending data to a server
    setIsSubmitted(true);
    setFormData({ name: '', email: '', subject: 'Order Tracking', message: '' });
    
    // Reset success message after 5 seconds
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <div className="container-fluid py-5 premium-mesh-bg" style={{ minHeight: '100vh' }}>
      
      {/* 🚀 ADVANCED CUSTOM CSS */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

          body { font-family: 'Plus Jakarta Sans', sans-serif; }

          /* Animated Premium Background */
          .premium-mesh-bg {
            background: linear-gradient(-45deg, #f8fafc, #fce7f3, #e0e7ff, #f8fafc);
            background-size: 400% 400%;
            animation: gradientBG 15s ease infinite;
          }
          @keyframes gradientBG {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }

          /* Glassmorphism Wrappers */
          .glass-panel {
            background: rgba(255, 255, 255, 0.90);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.8);
            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.08);
            border-radius: 24px;
          }

          /* Quick Help Cards */
          .help-card {
            background: #ffffff;
            border: 1px solid #e2e8f0;
            border-radius: 16px;
            padding: 24px;
            transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
            cursor: pointer;
            height: 100%;
          }
          .help-card:hover {
            border-color: #f43397;
            box-shadow: 0 20px 25px -5px rgba(244, 51, 151, 0.1);
            transform: translateY(-5px);
          }
          .help-icon-wrapper {
            width: 50px;
            height: 50px;
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.5rem;
            margin-bottom: 16px;
            background: rgba(244, 51, 151, 0.1);
            color: #f43397;
          }

          /* Floating Inputs */
          .form-floating > .form-control, .form-floating > .form-select {
            background-color: #f8fafc;
            border: 2px solid transparent;
            border-radius: 12px;
            transition: all 0.3s ease;
            font-weight: 600;
            color: #0f172a;
          }
          .form-floating > .form-control:focus, .form-floating > .form-select:focus {
            background-color: #ffffff;
            border-color: #f43397;
            box-shadow: 0 0 0 4px rgba(244, 51, 151, 0.1);
          }
          .form-floating > label { color: #64748b; font-weight: 500; }

          /* Primary Button */
          .btn-power {
            background: linear-gradient(135deg, #f43397 0%, #e11d48 100%);
            border: none;
            color: white;
            font-weight: 700;
            transition: all 0.3s ease;
          }
          .btn-power:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 20px -10px rgba(225, 29, 72, 0.8);
            color: white;
          }

          /* Dark Contact Info Panel */
          .contact-info-panel {
            background: linear-gradient(165deg, #0f172a 0%, #020617 100%);
            color: #e2e8f0;
            border-radius: 24px;
            position: relative;
            overflow: hidden;
          }
          .contact-info-panel::before {
            content: '';
            position: absolute;
            top: -50%; right: -50%; width: 100%; height: 100%;
            background: radial-gradient(circle, rgba(244,51,151,0.15) 0%, transparent 60%);
            pointer-events: none;
          }

          /* Entry Animation */
          .fade-in-up {
            animation: fadeInUp 0.6s ease-out forwards;
          }
          @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>

      <div className="container px-3 px-md-4 fade-in-up">
        
        {/* Header Section */}
        <div className="text-center mb-5">
          <span className="badge bg-white text-dark mb-3 px-3 py-2 rounded-pill fw-bold shadow-sm border" style={{ color: '#f43397' }}>
            24/7 Customer Support
          </span>
          <h1 className="fw-bolder text-dark mb-3 tracking-tight" style={{ fontSize: '3rem', letterSpacing: '-1px' }}>
            How can we help you today?
          </h1>
          <p className="text-secondary fs-5" style={{ maxWidth: '600px', margin: '0 auto' }}>
            Choose a category below or drop us a message. Our team usually responds within 2 hours.
          </p>
        </div>

        {/* Quick Help Categories */}
        <div className="row g-4 mb-5 justify-content-center">
          <div className="col-12 col-sm-6 col-lg-3">
            <div className="help-card text-center">
              <div className="help-icon-wrapper mx-auto">🚚</div>
              <h5 className="fw-bold text-dark">Track Order</h5>
              <p className="text-secondary small mb-0">Check the current status of your shipment.</p>
            </div>
          </div>
          <div className="col-12 col-sm-6 col-lg-3">
            <div className="help-card text-center">
              <div className="help-icon-wrapper mx-auto">🔄</div>
              <h5 className="fw-bold text-dark">Returns & Refunds</h5>
              <p className="text-secondary small mb-0">Initiate a return or check refund status.</p>
            </div>
          </div>
          <div className="col-12 col-sm-6 col-lg-3">
            <div className="help-card text-center">
              <div className="help-icon-wrapper mx-auto">💳</div>
              <h5 className="fw-bold text-dark">Payment Issues</h5>
              <p className="text-secondary small mb-0">Problems with checkout or saved cards.</p>
            </div>
          </div>
          <div className="col-12 col-sm-6 col-lg-3">
            <div className="help-card text-center">
              <div className="help-icon-wrapper mx-auto">❓</div>
              <h5 className="fw-bold text-dark">General FAQs</h5>
              <p className="text-secondary small mb-0">Answers to our most common questions.</p>
            </div>
          </div>
        </div>

        {/* Contact Form & Info Split Section */}
        <div className="row g-4 justify-content-center">
          <div className="col-12 col-xl-10">
            <div className="glass-panel p-2">
              <div className="row g-0">
                
                {/* LEFT SIDE: Contact Form */}
                <div className="col-lg-7 p-4 p-md-5">
                  <h3 className="fw-bolder text-dark mb-4">Send us a Message</h3>
                  
                  {isSubmitted ? (
                    <div className="alert alert-success rounded-4 p-4 text-center border-0 shadow-sm">
                      <div className="fs-1 mb-2">✅</div>
                      <h5 className="fw-bold">Message Sent Successfully!</h5>
                      <p className="mb-0">Thank you for reaching out. Our support team will get back to you shortly.</p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit}>
                      <div className="row g-3 mb-3">
                        <div className="col-md-6">
                          <div className="form-floating">
                            <input type="text" className="form-control" id="name" name="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
                            <label htmlFor="name">Your Name</label>
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="form-floating">
                            <input type="email" className="form-control" id="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
                            <label htmlFor="email">Email Address</label>
                          </div>
                        </div>
                      </div>

                      <div className="form-floating mb-3">
                        <select className="form-select" id="subject" name="subject" value={formData.subject} onChange={handleChange}>
                          <option value="Order Tracking">Order Tracking</option>
                          <option value="Returns & Refunds">Returns & Refunds</option>
                          <option value="Product Inquiry">Product Inquiry</option>
                          <option value="Other">Other</option>
                        </select>
                        <label htmlFor="subject">How can we help?</label>
                      </div>

                      <div className="form-floating mb-4">
                        <textarea className="form-control" id="message" name="message" placeholder="Message" style={{ height: '150px' }} value={formData.message} onChange={handleChange} required></textarea>
                        <label htmlFor="message">Please describe your issue in detail...</label>
                      </div>

                      <button type="submit" className="btn btn-power btn-lg w-100 rounded-pill py-3">
                        Submit Request ➔
                      </button>
                    </form>
                  )}
                </div>

                {/* RIGHT SIDE: Contact Information */}
                <div className="col-lg-5 p-4 p-md-5 contact-info-panel d-flex flex-column justify-content-between">
                  <div>
                    <h4 className="fw-bolder text-white mb-4">Contact Information</h4>
                    <p className="text-secondary mb-5">
                      Need immediate assistance? Reach out to us directly through the channels below.
                    </p>

                    <div className="d-flex align-items-start mb-4">
                      <div className="fs-3 me-3 opacity-75">📍</div>
                      <div>
                        <h6 className="fw-bold text-white mb-1">Headquarters</h6>
                        <p className="text-secondary small mb-0">123 Fashion Street, Tech Park<br/>Mumbai, Maharashtra 400001</p>
                      </div>
                    </div>

                    <div className="d-flex align-items-start mb-4">
                      <div className="fs-3 me-3 opacity-75">📞</div>
                      <div>
                        <h6 className="fw-bold text-white mb-1">Phone Support</h6>
                        <p className="text-secondary small mb-0">+91 98765 43210<br/>Mon - Sat (9:00 AM to 8:00 PM)</p>
                      </div>
                    </div>

                    <div className="d-flex align-items-start">
                      <div className="fs-3 me-3 opacity-75">✉️</div>
                      <div>
                        <h6 className="fw-bold text-white mb-1">Email Support</h6>
                        <p className="text-secondary small mb-0">support@shophub.com<br/>Typical reply time: 2 hours</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-top border-secondary border-opacity-25">
                    <h6 className="fw-bold text-white mb-3">Follow Us</h6>
                    <div className="d-flex gap-3">
                      <button className="btn btn-outline-light rounded-circle p-2 d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                        <span>f</span>
                      </button>
                      <button className="btn btn-outline-light rounded-circle p-2 d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                        <span>𝕏</span>
                      </button>
                      <button className="btn btn-outline-light rounded-circle p-2 d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                        <span>in</span>
                      </button>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Support;