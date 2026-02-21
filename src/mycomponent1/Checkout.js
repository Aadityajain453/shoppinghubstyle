import React, { useState } from 'react';

const Checkout = () => {
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    pincode: '',
    mobile: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault(); 
    alert(`Thank you, ${formData.firstName}! Redirecting to secure payment gateway...`);
  };

  return (
    <div className="container-fluid py-4 py-lg-5 checkout-mesh-bg" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
      
      {/* 🚀 ADVANCED CUSTOM CSS FOR PREMIUM UX */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

          body { font-family: 'Plus Jakarta Sans', sans-serif; }

          /* Elegant Animated Background */
          .checkout-mesh-bg {
            background: linear-gradient(-45deg, #f8fafc, #fce7f3, #e0e7ff, #f8fafc);
            background-size: 400% 400%;
            animation: gradientBG 20s ease infinite;
          }
          @keyframes gradientBG {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }

          /* Ultra-Premium Glassmorphism Container */
          .checkout-glass {
            background: rgba(255, 255, 255, 0.90);
            backdrop-filter: blur(25px);
            -webkit-backdrop-filter: blur(25px);
            border: 1px solid rgba(255, 255, 255, 0.6);
            box-shadow: 0 40px 80px -20px rgba(0, 0, 0, 0.15), inset 0 0 0 1px rgba(255,255,255,0.5);
            border-radius: 24px;
            overflow: hidden;
          }

          /* Breadcrumb Steps */
          .step-indicator {
            font-size: 0.85rem;
            font-weight: 600;
            color: #94a3b8;
            display: flex;
            align-items: center;
            gap: 8px;
            margin-bottom: 2rem;
          }
          .step-active { color: #f43397; }

          /* Express Checkout Buttons */
          .express-btn {
            background: #ffffff;
            border: 1px solid #e2e8f0;
            border-radius: 12px;
            padding: 12px;
            font-weight: 700;
            color: #0f172a;
            transition: all 0.3s ease;
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 10px;
            cursor: pointer;
          }
          .express-btn:hover {
            border-color: #cbd5e1;
            background: #f8fafc;
            transform: translateY(-2px);
            box-shadow: 0 5px 15px -5px rgba(0,0,0,0.05);
          }

          /* Floating Inputs - Designed for Comfort */
          .form-floating > .form-control {
            background-color: #ffffff;
            border: 1.5px solid #e2e8f0;
            border-radius: 12px;
            transition: all 0.3s ease;
            font-weight: 600;
            color: #0f172a;
          }
          .form-floating > .form-control:focus {
            border-color: #f43397;
            box-shadow: 0 0 0 4px rgba(244, 51, 151, 0.1);
          }
          .form-floating > label { color: #64748b; font-weight: 500; }

          /* Divider */
          .divider {
            display: flex;
            align-items: center;
            text-align: center;
            color: #94a3b8;
            font-size: 0.85rem;
            font-weight: 600;
            margin: 2rem 0;
          }
          .divider::before, .divider::after {
            content: '';
            flex: 1;
            border-bottom: 1px solid #e2e8f0;
          }
          .divider:not(:empty)::before { margin-right: 1em; }
          .divider:not(:empty)::after { margin-left: 1em; }

          /* Primary CTA Button */
          .btn-checkout {
            background: #f43397;
            border: none;
            color: white;
            font-weight: 700;
            font-size: 1.1rem;
            transition: all 0.3s ease;
            border-radius: 14px;
          }
          .btn-checkout:hover {
            background: #e11d48;
            transform: translateY(-2px);
            box-shadow: 0 10px 25px -5px rgba(225, 29, 72, 0.5);
            color: white;
          }

          /* Order Summary Panel (Dark Mode) */
          .order-summary-panel {
            background: linear-gradient(145deg, #0f172a 0%, #1e293b 100%);
            color: white;
            position: relative;
          }
          .order-item-img {
            width: 65px; height: 65px;
            object-fit: cover;
            border-radius: 12px;
            border: 2px solid rgba(255,255,255,0.1);
            background: #fff;
          }
          .promo-input {
            background: rgba(255,255,255,0.1);
            border: 1px solid rgba(255,255,255,0.2);
            color: white;
            border-radius: 10px;
          }
          .promo-input::placeholder { color: #94a3b8; }
          .promo-input:focus {
            background: rgba(255,255,255,0.15);
            border-color: #f43397;
            color: white;
            box-shadow: none;
          }
          .promo-btn {
            background: #334155;
            color: white;
            border: none;
            border-radius: 10px;
            font-weight: 600;
          }
          .promo-btn:hover { background: #475569; color: white; }

          /* Mobile adjustments */
          @media (max-width: 991px) {
            .order-summary-panel {
              border-radius: 0 0 24px 24px;
            }
          }
        `}
      </style>

      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-xl-11">
            
            <div className="row g-0 checkout-glass">
              
              {/* === LEFT SIDE: CHECKOUT FORM === */}
              <div className="col-lg-7 p-4 p-md-5">
                
                {/* Step Indicator */}
                <div className="step-indicator">
                  <span>Cart</span>
                  <span>›</span>
                  <span className="step-active">Information</span>
                  <span>›</span>
                  <span>Shipping</span>
                  <span>›</span>
                  <span>Payment</span>
                </div>

                {/* Express Checkout Options */}
                <div className="text-center mb-4">
                  <h6 className="fw-bold text-dark mb-3">Express Checkout</h6>
                  <div className="row g-2">
                    <div className="col-6">
                      <div className="express-btn">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 48 48" fill="#000"><path d="M23.52 35.04c-6.84 0-12.36-5.52-12.36-12.36s5.52-12.36 12.36-12.36c3.24 0 6.24 1.2 8.52 3.24l-3.36 3.36c-1.32-1.2-3.12-1.92-5.16-1.92-4.2 0-7.68 3.48-7.68 7.68s3.48 7.68 7.68 7.68c3.6 0 6.6-2.28 7.44-5.52h-7.44v-4.56h12.24c.12.84.24 1.68.24 2.52 0 6.84-4.8 12.24-12.48 12.24z"/></svg>
                        Pay
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="express-btn bg-dark text-white border-dark">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16"><path d="M11.182.008C11.148-.03 9.923.023 8.857 1.18c-1.066 1.156-.902 2.482-.878 2.516.024.034 1.52.087 2.475-1.258.955-1.345.762-2.391.728-2.43Zm3.314 11.733c-.048-.096-2.325-1.234-2.113-3.422.212-2.189 1.675-2.789 1.698-2.854.023-.065-.597-.79-1.254-1.157a3.692 3.692 0 0 0-1.563-.434c-1.082-.058-2.411.391-2.923.391-.49 0-1.785-.429-2.723-.429-.937 0-2.454.43-3.528 1.954C.24 6.772.016 8.528.016 10.457c0 2.052.42 4.416 1.83 6.32 1.409 1.905 3.033 1.954 3.738 1.954.706 0 1.253-.455 2.548-.455 1.295 0 1.84.455 2.548.455.706 0 2.33-.049 3.738-1.954 1.408-1.905 1.83-4.268 1.83-6.32 0-1.929-.224-3.685-1.752-5.494z"/></svg>
                        Pay
                      </div>
                    </div>
                  </div>
                </div>

                <div className="divider">OR CONTINUE BELOW</div>

                <form onSubmit={handleSubmit}>
                  
                  {/* Contact Information */}
                  <h5 className="fw-bolder text-dark mb-3">Contact Information</h5>
                  <div className="form-floating mb-4">
                    <input type="email" className="form-control" id="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
                    <label htmlFor="email">Email Address</label>
                  </div>

                  {/* Shipping Address */}
                  <h5 className="fw-bolder text-dark mb-3">Shipping Address</h5>
                  <div className="row g-3 mb-3">
                    <div className="col-md-6">
                      <div className="form-floating">
                        <input type="text" className="form-control" id="fName" name="firstName" placeholder="First Name" value={formData.firstName} onChange={handleChange} required />
                        <label htmlFor="fName">First Name</label>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-floating">
                        <input type="text" className="form-control" id="lName" name="lastName" placeholder="Last Name" value={formData.lastName} onChange={handleChange} required />
                        <label htmlFor="lName">Last Name</label>
                      </div>
                    </div>
                  </div>

                  <div className="form-floating mb-3">
                    <input type="text" className="form-control" id="address" name="address" placeholder="Address" value={formData.address} onChange={handleChange} required />
                    <label htmlFor="address">Address (House No, Building, Street)</label>
                  </div>

                  <div className="row g-3 mb-4">
                    <div className="col-md-6">
                      <div className="form-floating">
                        <input type="text" className="form-control" id="city" name="city" placeholder="City" value={formData.city} onChange={handleChange} required />
                        <label htmlFor="city">City</label>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-floating">
                        <input type="text" className="form-control" id="pincode" name="pincode" placeholder="Pincode" value={formData.pincode} onChange={handleChange} required />
                        <label htmlFor="pincode">Pincode</label>
                      </div>
                    </div>
                  </div>

                  <div className="form-floating mb-4">
                    <input type="tel" className="form-control" id="mobile" name="mobile" placeholder="Mobile" maxLength="10" value={formData.mobile} onChange={handleChange} required />
                    <label htmlFor="mobile">Mobile Number</label>
                  </div>

                  {/* Save Info Checkbox */}
                  <div className="form-check mb-4 px-4 py-3 bg-light rounded-3 border">
                    <input className="form-check-input" type="checkbox" id="saveInfo" style={{ cursor: 'pointer' }} defaultChecked />
                    <label className="form-check-label fw-semibold text-dark" htmlFor="saveInfo" style={{ cursor: 'pointer', paddingTop: '2px' }}>
                      Save this information for next time
                    </label>
                  </div>

                  {/* Submit Button */}
                  <button type="submit" className="btn btn-checkout w-100 py-3 mt-2">
                    Continue to Shipping Method
                  </button>

                </form>
              </div>

              {/* === RIGHT SIDE: ORDER SUMMARY === */}
              <div className="col-lg-5 order-summary-panel p-4 p-md-5 d-flex flex-column h-100">
                
                {/* Cart Items */}
                <div className="flex-grow-1 mb-4">
                  <div className="d-flex align-items-center mb-4">
                    <div className="position-relative">
                      <img src="https://images.unsplash.com/photo-1594938298598-7c89f6f669db?q=80&w=200&auto=format&fit=crop" alt="Item" className="order-item-img shadow-sm" />
                      <span className="position-absolute top-0 start-100 translate-middle badge rounded-circle bg-secondary text-white border border-dark" style={{ width: '22px', height: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem' }}>1</span>
                    </div>
                    <div className="ms-3 flex-grow-1">
                      <h6 className="fw-bold mb-1 text-white">Premium Charcoal Suit</h6>
                      <small className="text-secondary d-block">Size: Medium</small>
                    </div>
                    <div className="fw-bold fs-6">₹5,499</div>
                  </div>

                  <div className="d-flex align-items-center mb-4">
                    <div className="position-relative">
                      <img src="https://images.unsplash.com/photo-1524592094714-0f0654e20314?q=80&w=200&auto=format&fit=crop" alt="Item" className="order-item-img shadow-sm" />
                      <span className="position-absolute top-0 start-100 translate-middle badge rounded-circle bg-secondary text-white border border-dark" style={{ width: '22px', height: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem' }}>1</span>
                    </div>
                    <div className="ms-3 flex-grow-1">
                      <h6 className="fw-bold mb-1 text-white">Chronograph Watch</h6>
                      <small className="text-secondary d-block">Color: Silver/Black</small>
                    </div>
                    <div className="fw-bold fs-6">₹2,499</div>
                  </div>
                </div>

                {/* Promo Code Section */}
                <div className="input-group mb-4 pb-4 border-bottom border-secondary border-opacity-25">
                  <input type="text" className="form-control promo-input py-2 px-3" placeholder="Discount code" />
                  <button className="btn promo-btn px-4" type="button">Apply</button>
                </div>

                {/* Price Breakdown */}
                <div className="mt-auto">
                  <div className="d-flex justify-content-between text-secondary mb-2 fw-semibold">
                    <span>Subtotal</span>
                    <span className="text-light">₹7,998.00</span>
                  </div>
                  <div className="d-flex justify-content-between text-secondary mb-4 pb-4 border-bottom border-secondary border-opacity-25 fw-semibold">
                    <span>Shipping</span>
                    <span className="text-secondary">Calculated at next step</span>
                  </div>
                  <div className="d-flex justify-content-between align-items-center">
                    <span className="fs-5 text-light fw-bold">Total</span>
                    <div className="text-end">
                      <span className="text-secondary fs-6 me-2">INR</span>
                      <span className="fs-2 fw-bolder text-white">₹7,998.00</span>
                    </div>
                  </div>
                </div>

                {/* Secure Badges */}
                <div className="mt-4 pt-3 d-flex justify-content-center gap-3 opacity-50">
                  <span className="fs-4">🔒</span>
                  <span className="fs-4">💳</span>
                  <span className="fs-4">🛡️</span>
                </div>

              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;