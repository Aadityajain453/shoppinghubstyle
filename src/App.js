import React, { useState } from 'react';
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import './mycomponent1/Style.css';

// Component Imports
import Checkout from "./mycomponent1/Checkout";
import Myorder from "./mycomponent1/Myorder";
import Support from "./mycomponent1/Support";
import Home from "./mycomponent1/Home";
import Account from './mycomponent1/Account';

function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activePath, setActivePath] = useState(window.location.pathname);

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  return (
    <BrowserRouter>
      <div className="app-container" style={{ backgroundColor: '#f8fafc', minHeight: '100vh' }}>

        {/* 🚀 ADVANCED NAVBAR CSS */}
        <style>
          {`
            @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap');

            /* Floating Glassmorphism Navbar */
            .pro-navbar {
              background: rgba(255, 255, 255, 0.85) !important;
              backdrop-filter: blur(16px);
              -webkit-backdrop-filter: blur(16px);
              border-bottom: 1px solid rgba(244, 51, 151, 0.1);
              box-shadow: 0 10px 30px -10px rgba(244, 51, 151, 0.15);
              font-family: 'Plus Jakarta Sans', sans-serif;
              transition: all 0.3s ease;
            }

            /* Brand Logo Glow */
            .brand-logo-container {
              background: linear-gradient(135deg, #f43397 0%, #ff8cb3 100%);
              padding: 6px;
              border-radius: 12px;
              box-shadow: 0 4px 15px rgba(244, 51, 151, 0.4);
              transition: transform 0.3s ease;
            }
            .navbar-brand:hover .brand-logo-container {
              transform: scale(1.05) rotate(-5deg);
            }

            /* Professional Search Bar */
            .pro-search-wrapper {
              position: relative;
              width: 100%;
              max-width: 450px;
            }
            .pro-search-input {
              background-color: #f1f5f9;
              border: 2px solid transparent;
              border-radius: 50px;
              padding-left: 45px;
              color: #0f172a;
              font-weight: 500;
              transition: all 0.3s ease;
            }
            .pro-search-input:focus {
              background-color: #ffffff;
              border-color: #f43397;
              box-shadow: 0 0 0 4px rgba(244, 51, 151, 0.1);
              outline: none;
            }
            .pro-search-icon {
              position: absolute;
              left: 15px;
              top: 50%;
              transform: translateY(-50%);
              color: #94a3b8;
              font-size: 1.2rem;
            }

            /* Navigation Links - Creative Hover Effects */
            .pro-nav-link {
              position: relative;
              color: #475569 !important;
              font-weight: 600;
              padding: 8px 16px;
              margin: 0 4px;
              border-radius: 8px;
              transition: all 0.3s ease;
              overflow: hidden;
            }
            
            /* Active State - Pink Pill */
            .pro-nav-link.active-link {
              background-color: rgba(244, 51, 151, 0.1);
              color: #f43397 !important;
              font-weight: 700;
            }

            /* Hover State - Soft Glow & Text Color Change */
            .pro-nav-link:hover:not(.active-link) {
              color: #f43397 !important;
              background-color: transparent;
            }

            /* The Animated Underline on Hover */
            .pro-nav-link::after {
              content: '';
              position: absolute;
              bottom: 2px;
              left: 50%;
              transform: translateX(-50%);
              width: 0;
              height: 2px;
              background-color: #f43397;
              transition: width 0.3s ease;
              border-radius: 2px;
            }
            .pro-nav-link:hover:not(.active-link)::after {
              width: 60%;
            }

            /* Mobile Toggler Customization */
            .navbar-toggler {
              border: none;
              padding: 0;
            }
            .navbar-toggler:focus {
              box-shadow: none;
            }
            /* Custom Hamburger Icon */
            .custom-toggler-icon {
              width: 24px;
              height: 2px;
              background-color: #f43397;
              display: block;
              margin: 6px 0;
              transition: all 0.3s;
            }
          `}
        </style>

        {/* 🚀 UPGRADED NAVBAR */}
        {/* Changed from sticky-top to fixed-top for better floating effect, removed standard bg color */}
        <nav className="navbar navbar-expand-lg pro-navbar sticky-top py-3 px-3 px-lg-5">
          
          {/* Professional Brand Logo and Name */}
          <Link to={'/'} onClick={() => setActivePath('/')} className="navbar-brand d-flex align-items-center me-lg-5 text-decoration-none">
            <div className="brand-logo-container me-2">
              <img 
                src="https://img.icons8.com/fluency/96/shopping-bag.png" 
                width="28" 
                height="28" 
                alt="ShopHub Logo" 
                style={{ filter: 'brightness(0) invert(1)' }} /* Makes the icon pure white inside the pink gradient */
              />
            </div>
            <span className="fw-bolder fs-4 tracking-tight" style={{ color: '#0f172a', letterSpacing: '-0.5px' }}>
              Shop<span style={{ color: '#f43397' }}>Hub</span>
            </span>
          </Link>

          {/* Custom Mobile Toggle Button */}
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="custom-toggler-icon"></span>
            <span className="custom-toggler-icon" style={{ width: '18px' }}></span>
            <span className="custom-toggler-icon"></span>
          </button>

          {/* Navigation Links & Search */}
          <div className="collapse navbar-collapse" id="navbarNav">
            
            {/* Center Premium Search Bar */}
            <form className="d-flex mx-auto my-3 my-lg-0 pro-search-wrapper" onSubmit={(e) => e.preventDefault()}>
              <span className="pro-search-icon">🔍</span>
              <input 
                className="form-control pro-search-input py-2" 
                type="search" 
                placeholder="Search for fashion, accessories..." 
                aria-label="Search"
                value={searchQuery}
                onChange={handleSearchChange}
              />
            </form>

            {/* Right-aligned Premium Links */}
            <ul className="navbar-nav ms-auto text-center mt-3 mt-lg-0 align-items-center">
              <li className="nav-item">
                <Link 
                  to={'/'} 
                  onClick={() => setActivePath('/')}
                  className={`nav-link pro-nav-link ${activePath === '/' ? 'active-link' : ''}`}
                >
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link 
                  to={'/checkout'} 
                  onClick={() => setActivePath('/checkout')}
                  className={`nav-link pro-nav-link ${activePath === '/checkout' ? 'active-link' : ''}`}
                >
                  Checkout
                </Link>
              </li>
              <li className="nav-item">
                <Link 
                  to={'/myorder'} 
                  onClick={() => setActivePath('/myorder')}
                  className={`nav-link pro-nav-link ${activePath === '/myorder' ? 'active-link' : ''}`}
                >
                  Orders
                </Link>
              </li>
              <li className="nav-item">
                <Link 
                  to={'/account'} 
                  onClick={() => setActivePath('/account')}
                  className={`nav-link pro-nav-link ${activePath === '/account' ? 'active-link' : ''}`}
                >
                  Account
                </Link>
              </li>
              <li className="nav-item ms-lg-2 mt-2 mt-lg-0">
                {/* Support button styled slightly differently to stand out as a CTA */}
                <Link 
                  to={'/support'} 
                  onClick={() => setActivePath('/support')}
                  className="btn fw-bold rounded-pill shadow-sm px-4 py-2"
                  style={{ 
                    backgroundColor: activePath === '/support' ? '#e11d48' : '#f43397', 
                    color: 'white',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
                  onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
                >
                  Support
                </Link>
              </li>
            </ul>
          </div>
          
        </nav>

        {/* Routes */}
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home searchQuery={searchQuery} />} />       
            <Route path="/checkout" element={<Checkout/>} />
            <Route path="/myorder" element={<Myorder/>}/>
            <Route path="/account" element={<Account/>}/>
            <Route path="/support" element={<Support/>}/>
          </Routes>
        </main>

      </div>
    </BrowserRouter>
  );
}

export default App;