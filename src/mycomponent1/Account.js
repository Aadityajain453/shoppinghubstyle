import React, { useState } from 'react';

const Account = () => {
  // === STATES ===
  const [activeTab, setActiveTab] = useState('personal');

  const [userProfile, setUserProfile] = useState({
    firstName: 'Rahul',
    lastName: 'Sharma',
    email: 'rahul.sharma@example.com',
    phone: '9876543210'
  });

  const [addresses, setAddresses] = useState([
    { id: 1, type: 'Home', name: 'Rahul Sharma', details: 'Flat 402, Shivam Apartments, Sector 12', city: 'Mumbai, Maharashtra - 400001', phone: '9876543210' }
  ]);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [newAddress, setNewAddress] = useState({ type: 'Home', details: '', city: '' });

  const [cards, setCards] = useState([]);
  const [showCardForm, setShowCardForm] = useState(false);
  const [newCard, setNewCard] = useState({ number: '', name: '', expiry: '' });

  const [passwords, setPasswords] = useState({ current: '', new: '', confirm: '' });

  // === HANDLERS ===
  const handleProfileChange = (e) => setUserProfile({ ...userProfile, [e.target.name]: e.target.value });
  const handleProfileSubmit = (e) => { e.preventDefault(); alert('Personal Information updated successfully!'); };
  const handleAddAddress = (e) => {
    e.preventDefault();
    setAddresses([...addresses, { id: Date.now(), name: `${userProfile.firstName} ${userProfile.lastName}`, phone: userProfile.phone, ...newAddress }]);
    setShowAddressForm(false); setNewAddress({ type: 'Home', details: '', city: '' });
  };
  const handleDeleteAddress = (id) => setAddresses(addresses.filter(addr => addr.id !== id));
  const handleAddCard = (e) => {
    e.preventDefault();
    setCards([...cards, { id: Date.now(), ...newCard }]);
    setShowCardForm(false); setNewCard({ number: '', name: '', expiry: '' });
  };
  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (passwords.new !== passwords.confirm) { alert("New passwords don't match!"); return; }
    alert('Password successfully updated!');
    setPasswords({ current: '', new: '', confirm: '' });
  };
  const handleSignOut = () => { if(window.confirm("Are you sure you want to sign out?")) { window.location.href = "/"; } };

  return (
    // Advanced Animated Mesh Background applied to the outer container
    <div className="container-fluid py-5 premium-mesh-bg" style={{ minHeight: '100vh' }}>
      
      {/* 🚀 ADVANCED CUSTOM CSS */}
      <style>
        {`
          /* Import Premium Font */
          @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

          body {
            font-family: 'Plus Jakarta Sans', sans-serif;
          }

          /* Animated Premium Background */
          .premium-mesh-bg {
            background: linear-gradient(-45deg, #f8fafc, #ffe4e6, #f3e8ff, #f8fafc);
            background-size: 400% 400%;
            animation: gradientBG 15s ease infinite;
          }
          @keyframes gradientBG {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }

          /* Main Glassmorphism Wrapper */
          .glass-wrapper {
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.5);
            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.15), 0 0 0 1px rgba(0,0,0,0.02);
          }

          /* Smooth Entry Animation */
          .fade-enter {
            animation: elegantFadeUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          }
          @keyframes elegantFadeUp {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
          }
          
          /* Powerful Dark Sidebar with Glow */
          .pro-sidebar {
            background: linear-gradient(165deg, #0f172a 0%, #020617 100%);
            color: #9ca3af;
            position: relative;
            overflow: hidden;
          }
          /* Subtle light effect inside sidebar */
          .pro-sidebar::before {
            content: '';
            position: absolute;
            top: -50%; left: -50%; width: 200%; height: 200%;
            background: radial-gradient(circle, rgba(244,51,151,0.05) 0%, transparent 50%);
            pointer-events: none;
          }

          .pro-menu-item {
            padding: 18px 32px;
            font-size: 1.05rem;
            cursor: pointer;
            transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
            display: flex;
            align-items: center;
            gap: 16px;
            border-left: 4px solid transparent;
            position: relative;
            z-index: 1;
          }
          .pro-menu-item:hover {
            color: #ffffff;
            background: rgba(255, 255, 255, 0.03);
            transform: translateX(8px);
          }
          .pro-menu-item.active {
            color: #ffffff;
            background: linear-gradient(90deg, rgba(244, 51, 151, 0.2) 0%, transparent 100%);
            border-left: 4px solid #f43397;
            font-weight: 700;
            text-shadow: 0 0 20px rgba(244,51,151,0.5);
          }

          /* Advanced Floating Inputs */
          .form-floating > .form-control {
            background-color: #f8fafc;
            border: 2px solid transparent;
            border-radius: 12px;
            transition: all 0.3s ease;
            box-shadow: inset 0 2px 4px rgba(0,0,0,0.02);
          }
          .form-floating > .form-control:focus {
            background-color: #ffffff;
            border-color: #f43397;
            box-shadow: 0 0 0 4px rgba(244, 51, 151, 0.1);
          }
          .form-floating > label {
            color: #64748b;
            font-weight: 500;
          }

          /* Modern Button Styling with Pulse */
          .btn-power {
            background: linear-gradient(135deg, #f43397 0%, #e11d48 100%);
            border: none;
            color: white;
            transition: all 0.3s ease;
            position: relative;
            overflow: hidden;
            z-index: 1;
          }
          .btn-power::after {
            content: '';
            position: absolute;
            bottom: 0; left: 0; width: 100%; height: 100%;
            background: rgba(255,255,255,0.2);
            z-index: -1;
            transform: scaleX(0);
            transform-origin: right;
            transition: transform 0.4s ease-out;
          }
          .btn-power:hover::after {
            transform: scaleX(1);
            transform-origin: left;
          }
          .btn-power:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 20px -10px rgba(225, 29, 72, 0.8);
            color: white;
          }
          
          /* Advanced Card Hover Effects */
          .pro-address-card {
            border: 1px solid #e2e8f0;
            background: #ffffff;
            transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
            border-radius: 16px;
          }
          .pro-address-card:hover {
            border-color: #f43397;
            box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.01);
            transform: translateY(-5px) scale(1.01);
          }

          /* Shimmering Metal Credit Card */
          .metal-card {
            background: linear-gradient(110deg, #1e293b 0%, #0f172a 100%);
            border: 1px solid rgba(255,255,255,0.1);
            box-shadow: 0 20px 40px rgba(0,0,0,0.3);
            color: #f8fafc;
            border-radius: 18px;
            position: relative;
            overflow: hidden;
            transition: transform 0.4s ease;
          }
          /* The Shimmer Effect */
          .metal-card::before {
            content: '';
            position: absolute;
            top: 0; left: -100%; width: 50%; height: 100%;
            background: linear-gradient(to right, transparent, rgba(255,255,255,0.1), transparent);
            transform: skewX(-20deg);
            animation: shimmer 4s infinite;
          }
          @keyframes shimmer {
            100% { left: 200%; }
          }
          .metal-card:hover {
            transform: translateY(-8px) rotateX(5deg) rotateY(2deg);
          }
        `}
      </style>

      {/* Main Unified Window */}
      <div className="container p-0 glass-wrapper rounded-4 overflow-hidden" style={{ maxWidth: '1150px' }}>
        <div className="row g-0">
          
          {/* === LEFT: PRO DARK SIDEBAR === */}
          <div className="col-md-4 col-lg-3 pro-sidebar d-flex flex-column pb-5">
            
            {/* Profile Section */}
            <div className="p-4 text-center mt-4 mb-3">
              <div className="position-relative d-inline-block mb-3">
                <img 
                  src={`https://ui-avatars.com/api/?name=${userProfile.firstName}+${userProfile.lastName}&background=f43397&color=fff&size=150&bold=true`}
                  alt="Avatar" 
                  className="rounded-circle shadow-lg"
                  style={{ border: '4px solid rgba(255,255,255,0.1)', padding: '4px', width: '100px', transition: 'transform 0.3s ease' }}
                  onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                  onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                />
                {/* Online Status Dot */}
                <div className="position-absolute bottom-0 end-0 bg-success rounded-circle border border-dark border-3" style={{width: '20px', height: '20px', marginBottom: '8px', marginRight: '8px'}}></div>
              </div>
              <h4 className="text-white fw-bold mb-1 tracking-tight">{userProfile.firstName} {userProfile.lastName}</h4>
              <span className="badge rounded-pill fw-semibold px-3 py-2 mt-2" style={{ backgroundColor: 'rgba(244, 51, 151, 0.15)', color: '#f9a8d4', border: '1px solid rgba(244, 51, 151, 0.3)' }}>
                ★ Premium Member
              </span>
            </div>

            {/* Navigation Menu */}
            <div className="flex-grow-1 mt-2">
              <div className={`pro-menu-item ${activeTab === 'personal' ? 'active' : ''}`} onClick={() => setActiveTab('personal')}>
                <span className="fs-5 opacity-75">👤</span> Profile Details
              </div>
              <div className={`pro-menu-item ${activeTab === 'address' ? 'active' : ''}`} onClick={() => setActiveTab('address')}>
                <span className="fs-5 opacity-75">📍</span> Address Book
              </div>
              <div className={`pro-menu-item ${activeTab === 'payment' ? 'active' : ''}`} onClick={() => setActiveTab('payment')}>
                <span className="fs-5 opacity-75">💳</span> Saved Cards
              </div>
              <div className={`pro-menu-item ${activeTab === 'security' ? 'active' : ''}`} onClick={() => setActiveTab('security')}>
                <span className="fs-5 opacity-75">🔒</span> Security
              </div>
            </div>

            <div className="mt-auto pt-4 pb-2">
              <div className="pro-menu-item text-danger fw-bold" onClick={handleSignOut}>
                <span className="fs-5">🚪</span> Secure Sign Out
              </div>
            </div>
          </div>

          {/* === RIGHT: CONTENT AREA === */}
          <div className="col-md-8 col-lg-9 p-4 p-md-5 bg-white">
            
            {/* --- TAB 1: PERSONAL INFORMATION --- */}
            {activeTab === 'personal' && (
              <div className="fade-enter">
                <div className="mb-5 border-bottom pb-4">
                  <h2 className="fw-bolder text-dark mb-2" style={{ letterSpacing: '-0.5px' }}>Personal Details</h2>
                  <p className="text-secondary fs-6 mb-0">Manage your identity and contact information across ShopHub.</p>
                </div>

                <form onSubmit={handleProfileSubmit}>
                  <div className="row g-4 mb-4">
                    <div className="col-md-6">
                      <div className="form-floating">
                        <input type="text" className="form-control fw-semibold" id="fName" name="firstName" placeholder="First Name" value={userProfile.firstName} onChange={handleProfileChange} required />
                        <label htmlFor="fName">First Name</label>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-floating">
                        <input type="text" className="form-control fw-semibold" id="lName" name="lastName" placeholder="Last Name" value={userProfile.lastName} onChange={handleProfileChange} required />
                        <label htmlFor="lName">Last Name</label>
                      </div>
                    </div>
                  </div>

                  <div className="form-floating mb-4">
                    <input type="email" className="form-control fw-semibold" id="emailAdd" name="email" placeholder="Email" value={userProfile.email} onChange={handleProfileChange} required />
                    <label htmlFor="emailAdd">Email Address</label>
                  </div>

                  <div className="input-group mb-5 shadow-sm rounded-3 overflow-hidden" style={{ borderRadius: '12px' }}>
                    <span className="input-group-text border-0 fw-bolder px-4 text-white" style={{ background: '#1e293b' }}>+91</span>
                    <div className="form-floating flex-grow-1">
                      <input type="tel" className="form-control border-0 fw-semibold" id="phoneNum" name="phone" placeholder="Phone" value={userProfile.phone} onChange={handleProfileChange} maxLength="10" required style={{ borderRadius: '0' }}/>
                      <label htmlFor="phoneNum">Phone Number</label>
                    </div>
                  </div>

                  <button type="submit" className="btn-power btn-lg fw-bold px-5 py-3 rounded-pill w-100 w-md-auto shadow">
                    Save Profile Changes
                  </button>
                </form>
              </div>
            )}

            {/* --- TAB 2: MANAGE ADDRESSES --- */}
            {activeTab === 'address' && (
              <div className="fade-enter">
                <div className="d-flex justify-content-between align-items-end mb-5 border-bottom pb-4">
                  <div>
                    <h2 className="fw-bolder text-dark mb-2" style={{ letterSpacing: '-0.5px' }}>Address Book</h2>
                    <p className="text-secondary mb-0">Manage where your packages are delivered.</p>
                  </div>
                  <button onClick={() => setShowAddressForm(!showAddressForm)} className="btn btn-dark fw-bold rounded-pill px-4 py-2 shadow hover-lift">
                    {showAddressForm ? '✕ Cancel' : '+ Add Address'}
                  </button>
                </div>

                {showAddressForm && (
                  <form onSubmit={handleAddAddress} className="p-4 rounded-4 mb-5 border shadow-sm" style={{ background: '#f8fafc' }}>
                    <h5 className="fw-bolder mb-4 text-dark">New Delivery Address</h5>
                    <div className="row g-3 mb-4">
                      <div className="col-md-4">
                        <div className="form-floating">
                          <select className="form-select fw-semibold border-0 shadow-sm" id="addrType" value={newAddress.type} onChange={(e) => setNewAddress({...newAddress, type: e.target.value})}>
                            <option value="Home">Home</option>
                            <option value="Work">Work</option>
                            <option value="Other">Other</option>
                          </select>
                          <label htmlFor="addrType">Address Type</label>
                        </div>
                      </div>
                      <div className="col-md-8">
                        <div className="form-floating">
                          <input type="text" className="form-control fw-semibold border-0 shadow-sm" id="city" placeholder="City" value={newAddress.city} onChange={(e) => setNewAddress({...newAddress, city: e.target.value})} required />
                          <label htmlFor="city">City, State, Pincode</label>
                        </div>
                      </div>
                    </div>
                    <div className="form-floating mb-4">
                      <textarea className="form-control fw-semibold border-0 shadow-sm" id="details" placeholder="Details" style={{ height: '100px' }} value={newAddress.details} onChange={(e) => setNewAddress({...newAddress, details: e.target.value})} required></textarea>
                      <label htmlFor="details">Street Address, Flat No, Landmark</label>
                    </div>
                    <button type="submit" className="btn-power fw-bold px-5 py-3 rounded-pill shadow w-100">Save Delivery Address</button>
                  </form>
                )}

                <div className="row g-4">
                  {addresses.length === 0 ? <p className="text-secondary fs-5 py-4">No addresses saved yet.</p> : addresses.map((addr) => (
                    <div className="col-md-6" key={addr.id}>
                      <div className="card h-100 pro-address-card p-4 position-relative">
                        <span className="badge rounded-pill fw-bold mb-3 d-inline-block shadow-sm" style={{ width: 'fit-content', backgroundColor: '#fdf2f8', color: '#db2777', border: '1px solid #fbcfe8', padding: '8px 16px' }}>
                          {addr.type === 'Home' ? '🏠' : '🏢'} {addr.type}
                        </span>
                        <h5 className="fw-bolder text-dark mb-2">{addr.name}</h5>
                        <p className="text-secondary mb-1 lh-base">{addr.details}</p>
                        <p className="text-secondary mb-3 lh-base">{addr.city}</p>
                        <p className="fw-bold text-dark mb-0 bg-light p-2 rounded-3 d-inline-block">📞 +91 {addr.phone}</p>
                        <button onClick={() => handleDeleteAddress(addr.id)} className="btn btn-sm btn-light text-danger position-absolute top-0 end-0 m-3 rounded-circle shadow-sm fw-bold border" style={{ width: '36px', height: '36px', transition: 'all 0.2s' }} onMouseOver={(e) => e.target.classList.add('bg-danger', 'text-white')} onMouseOut={(e) => e.target.classList.remove('bg-danger', 'text-white')}>✕</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* --- TAB 3: PAYMENT METHODS --- */}
            {activeTab === 'payment' && (
              <div className="fade-enter">
                <div className="d-flex justify-content-between align-items-end mb-5 border-bottom pb-4">
                  <div>
                    <h2 className="fw-bolder text-dark mb-1" style={{ letterSpacing: '-0.5px' }}>Payment Methods</h2>
                    <p className="text-secondary mb-0">Securely manage your saved cards for 1-click checkout.</p>
                  </div>
                  <button onClick={() => setShowCardForm(!showCardForm)} className="btn btn-dark fw-bold rounded-pill px-4 py-2 shadow hover-lift">
                    {showCardForm ? '✕ Cancel' : '+ Add Card'}
                  </button>
                </div>

                {showCardForm && (
                  <form onSubmit={handleAddCard} className="bg-light p-4 rounded-4 mb-5 border shadow-sm">
                    <div className="form-floating mb-4">
                      <input type="text" className="form-control fw-bolder fs-5 text-tracking-widest border-0 shadow-sm" id="cardNum" placeholder="Card Number" maxLength="16" value={newCard.number} onChange={(e) => setNewCard({...newCard, number: e.target.value})} required style={{ letterSpacing: '2px' }}/>
                      <label htmlFor="cardNum">Card Number (16 Digits)</label>
                    </div>
                    <div className="row g-4 mb-4">
                      <div className="col-8">
                        <div className="form-floating">
                          <input type="text" className="form-control text-uppercase fw-bold border-0 shadow-sm" id="cardName" placeholder="Name" value={newCard.name} onChange={(e) => setNewCard({...newCard, name: e.target.value})} required />
                          <label htmlFor="cardName">Name on Card</label>
                        </div>
                      </div>
                      <div className="col-4">
                        <div className="form-floating">
                          <input type="text" className="form-control fw-bold border-0 shadow-sm" id="cardExp" placeholder="MM/YY" maxLength="5" value={newCard.expiry} onChange={(e) => setNewCard({...newCard, expiry: e.target.value})} required />
                          <label htmlFor="cardExp">Expiry (MM/YY)</label>
                        </div>
                      </div>
                    </div>
                    <button type="submit" className="btn-power fw-bold px-5 py-3 rounded-pill shadow w-100">🔒 Save Card Securely</button>
                  </form>
                )}

                <div className="row g-4">
                  {cards.length === 0 ? (
                    <div className="col-12 text-center py-5 rounded-4 bg-light" style={{ border: '2px dashed #cbd5e1' }}>
                      <h1 className="mb-3 opacity-50" style={{ fontSize: '4rem' }}>💳</h1>
                      <h4 className="fw-bold text-dark">No Cards Added</h4>
                      <p className="text-secondary">Save a card to speed up your future purchases.</p>
                    </div>
                  ) : cards.map((card) => (
                    <div className="col-md-6" key={card.id}>
                      <div className="card h-100 p-4 metal-card">
                        <div className="d-flex justify-content-between mb-5 align-items-center">
                          {/* CSS Generated Chip */}
                          <div style={{ width: '45px', height: '32px', background: 'linear-gradient(135deg, #fcd34d, #b45309)', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.2)' }}>
                            <div style={{ width: '100%', height: '1px', background: 'rgba(0,0,0,0.2)', marginTop: '10px' }}></div>
                            <div style={{ width: '100%', height: '1px', background: 'rgba(0,0,0,0.2)', marginTop: '8px' }}></div>
                          </div>
                          <span className="fw-bold px-3 py-1 rounded-pill" style={{ backgroundColor: 'rgba(255,255,255,0.1)', fontSize: '0.85rem' }}>Primary Card</span>
                        </div>
                        <h3 className="fw-bolder mb-4 tracking-widest text-white" style={{ letterSpacing: '4px', textShadow: '0 2px 4px rgba(0,0,0,0.8)' }}>
                          •••• •••• •••• {card.number.slice(-4) || '1234'}
                        </h3>
                        <div className="d-flex justify-content-between align-items-end mt-auto text-light opacity-75">
                          <div>
                            <div className="small text-uppercase mb-1" style={{ fontSize: '10px', letterSpacing: '1px' }}>Cardholder Name</div>
                            <div className="text-white text-uppercase fw-bold fs-6 tracking-wide">{card.name}</div>
                          </div>
                          <div className="text-end">
                            <div className="small text-uppercase mb-1" style={{ fontSize: '10px', letterSpacing: '1px' }}>Expires</div>
                            <div className="text-white fw-bold fs-6">{card.expiry}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* --- TAB 4: SECURITY SETTINGS --- */}
            {activeTab === 'security' && (
              <div className="fade-enter">
                <div className="mb-5 border-bottom pb-4">
                  <h2 className="fw-bolder text-dark mb-1" style={{ letterSpacing: '-0.5px' }}>Security Settings</h2>
                  <p className="text-secondary mb-0">Update your password to keep your account safe.</p>
                </div>

                <div className="p-4 rounded-4 shadow-sm border" style={{ background: '#f8fafc' }}>
                  <h5 className="fw-bold mb-4 text-dark">Change Password</h5>
                  <form onSubmit={handlePasswordSubmit}>
                    <div className="form-floating mb-3">
                      <input type="password" className="form-control bg-white border-0 shadow-sm" id="currPass" placeholder="Current" value={passwords.current} onChange={(e) => setPasswords({...passwords, current: e.target.value})} required />
                      <label htmlFor="currPass">Current Password</label>
                    </div>
                    <div className="form-floating mb-3">
                      <input type="password" className="form-control bg-white border-0 shadow-sm" id="newPass" placeholder="New" value={passwords.new} onChange={(e) => setPasswords({...passwords, new: e.target.value})} required />
                      <label htmlFor="newPass">New Password</label>
                    </div>
                    <div className="form-floating mb-5">
                      <input type="password" className="form-control bg-white border-0 shadow-sm" id="confPass" placeholder="Confirm" value={passwords.confirm} onChange={(e) => setPasswords({...passwords, confirm: e.target.value})} required />
                      <label htmlFor="confPass">Confirm New Password</label>
                    </div>
                    <button type="submit" className="btn-power btn-lg fw-bold rounded-pill px-5 w-100 w-md-auto shadow">
                      Update Password
                    </button>
                  </form>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default Account;