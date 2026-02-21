import React, { useState } from "react";

const Myorder = () => {
  // === STATES ===
  const [activeTab, setActiveTab] = useState("All");

  // Sample Advanced E-commerce Order Data
  const [orders] = useState([
    {
      id: "ORD-9847294",
      date: "Oct 24, 2023",
      total: "₹7,998",
      status: "Delivered",
      statusColor: "success",
      items: [
        { id: 1, name: "Premium Charcoal Suit", size: "Medium", color: "Grey", qty: 1, price: "₹5,499", img: "https://images.unsplash.com/photo-1594938298598-7c89f6f669db?q=80&w=200&auto=format&fit=crop" },
        { id: 2, name: "Chronograph Watch", size: "Free Size", color: "Silver", qty: 1, price: "₹2,499", img: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?q=80&w=200&auto=format&fit=crop" }
      ]
    },
    {
      id: "ORD-8374612",
      date: "Nov 02, 2023",
      total: "₹1,899",
      status: "In Transit",
      statusColor: "primary",
      items: [
        { id: 3, name: "Canvas Leather Bag", size: "Standard", color: "Brown", qty: 1, price: "₹1,899", img: "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=200" }
      ]
    },
    {
      id: "ORD-7462510",
      date: "Nov 15, 2023",
      total: "₹3,299",
      status: "Cancelled",
      statusColor: "danger",
      items: [
        { id: 4, name: "Black Winter Jacket", size: "Large", color: "Black", qty: 1, price: "₹3,299", img: "https://images.pexels.com/photos/1336873/pexels-photo-1336873.jpeg?auto=compress&cs=tinysrgb&w=200" }
      ]
    }
  ]);

  // Filter Logic
  const filteredOrders = activeTab === "All" ? orders : orders.filter(order => order.status === activeTab);

  return (
    <div className="container-fluid py-5 premium-mesh-bg" style={{ minHeight: '100vh' }}>
      
      {/* 🚀 ADVANCED CUSTOM CSS */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

          body { font-family: 'Plus Jakarta Sans', sans-serif; }

          /* Background consistent with previous pages */
          .premium-mesh-bg {
            background: linear-gradient(-45deg, #f8fafc, #f1f5f9, #e2e8f0, #f8fafc);
            background-size: 400% 400%;
            animation: gradientBG 15s ease infinite;
          }
          @keyframes gradientBG {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }

          /* Main Container */
          .orders-wrapper {
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.8);
            box-shadow: 0 20px 40px -10px rgba(0, 0, 0, 0.08);
            border-radius: 20px;
          }

          /* Filter Tabs */
          .filter-tab {
            padding: 10px 24px;
            border-radius: 50px;
            font-weight: 600;
            color: #64748b;
            cursor: pointer;
            transition: all 0.3s ease;
            background: transparent;
            border: 1px solid transparent;
          }
          .filter-tab:hover {
            background: #f1f5f9;
            color: #0f172a;
          }
          .filter-tab.active {
            background: #f43397;
            color: white;
            box-shadow: 0 4px 12px rgba(244, 51, 151, 0.3);
          }

          /* Order Card Styling */
          .order-card {
            border: 1px solid #e2e8f0;
            border-radius: 16px;
            background: #ffffff;
            transition: all 0.3s ease;
            overflow: hidden;
          }
          .order-card:hover {
            border-color: #cbd5e1;
            box-shadow: 0 10px 25px -5px rgba(0,0,0,0.05);
            transform: translateY(-2px);
          }
          
          .order-header {
            background: #f8fafc;
            border-bottom: 1px solid #e2e8f0;
          }

          /* Product Image */
          .product-img {
            width: 80px;
            height: 80px;
            object-fit: cover;
            border-radius: 12px;
            border: 1px solid #e2e8f0;
          }

          /* Action Buttons */
          .btn-action {
            font-weight: 600;
            border-radius: 10px;
            padding: 8px 20px;
            transition: all 0.2s ease;
          }
          .btn-track {
            background: #0f172a;
            color: white;
            border: none;
          }
          .btn-track:hover {
            background: #1e293b;
            color: white;
            box-shadow: 0 4px 10px rgba(0,0,0,0.15);
          }

          /* Animations */
          .fade-in-up {
            animation: fadeInUp 0.5s ease forwards;
          }
          @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(15px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>

      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-xl-10">
            
            <div className="orders-wrapper p-4 p-md-5">
              
              {/* Header Section */}
              <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end mb-5 border-bottom pb-4">
                <div>
                  <h2 className="fw-bolder text-dark mb-2" style={{ letterSpacing: '-0.5px' }}>Order History</h2>
                  <p className="text-secondary mb-0">Check the status of recent orders, manage returns, and view invoices.</p>
                </div>
              </div>

              {/* Filter Tabs */}
              <div className="d-flex flex-wrap gap-2 mb-4 pb-2">
                {["All", "In Transit", "Delivered", "Cancelled"].map((tab) => (
                  <div 
                    key={tab}
                    className={`filter-tab ${activeTab === tab ? "active" : ""}`}
                    onClick={() => setActiveTab(tab)}
                  >
                    {tab}
                  </div>
                ))}
              </div>

              {/* Orders List */}
              {filteredOrders.length === 0 ? (
                <div className="text-center py-5 my-5 bg-light rounded-4 border-dashed" style={{ border: '2px dashed #cbd5e1' }}>
                  <h1 className="mb-3 opacity-50" style={{ fontSize: '4rem' }}>📦</h1>
                  <h4 className="fw-bold text-dark">No Orders Found</h4>
                  <p className="text-secondary">You don't have any orders in this category yet.</p>
                  <button className="btn btn-dark rounded-pill px-4 mt-2 fw-bold">Start Shopping</button>
                </div>
              ) : (
                <div className="d-flex flex-column gap-4">
                  {filteredOrders.map((order) => (
                    <div key={order.id} className="order-card fade-in-up">
                      
                      {/* Order Header */}
                      <div className="order-header p-3 p-md-4 d-flex flex-wrap justify-content-between align-items-center gap-3">
                        <div className="d-flex flex-wrap gap-4">
                          <div>
                            <div className="text-secondary small fw-semibold text-uppercase tracking-wide">Order Placed</div>
                            <div className="fw-bold text-dark">{order.date}</div>
                          </div>
                          <div>
                            <div className="text-secondary small fw-semibold text-uppercase tracking-wide">Total Amount</div>
                            <div className="fw-bold text-dark">{order.total}</div>
                          </div>
                          <div>
                            <div className="text-secondary small fw-semibold text-uppercase tracking-wide">Order ID</div>
                            <div className="fw-bold text-dark">{order.id}</div>
                          </div>
                        </div>
                        <div>
                          <span className={`badge bg-${order.statusColor} bg-opacity-10 text-${order.statusColor} border border-${order.statusColor} border-opacity-25 px-3 py-2 rounded-pill fw-bold`}>
                            {order.status === "Delivered" && "✓ "}
                            {order.status === "In Transit" && "🚚 "}
                            {order.status === "Cancelled" && "✕ "}
                            {order.status}
                          </span>
                        </div>
                      </div>

                      {/* Order Body (Items) */}
                      <div className="p-3 p-md-4">
                        {order.items.map((item, index) => (
                          <div key={item.id} className={`d-flex flex-column flex-md-row align-items-md-center gap-3 ${index !== order.items.length - 1 ? "border-bottom pb-3 mb-3" : ""}`}>
                            
                            {/* Product Image */}
                            <img src={item.img} alt={item.name} className="product-img shadow-sm" />
                            
                            {/* Product Details */}
                            <div className="flex-grow-1">
                              <h5 className="fw-bold text-dark mb-1">{item.name}</h5>
                              <p className="text-secondary small mb-2">
                                Size: <span className="fw-semibold text-dark me-2">{item.size}</span> | 
                                Color: <span className="fw-semibold text-dark ms-1">{item.color}</span>
                              </p>
                              <div className="fw-bold text-dark">
                                {item.price} <span className="text-secondary fw-normal small ms-1">x {item.qty}</span>
                              </div>
                            </div>
                            
                            {/* Action Buttons for Item */}
                            <div className="d-flex flex-row flex-md-column gap-2 mt-3 mt-md-0">
                              {order.status !== "Cancelled" && (
                                <button className="btn btn-action btn-track">Track Package</button>
                              )}
                              <button className="btn btn-action btn-outline-secondary bg-light">View Invoice</button>
                            </div>

                          </div>
                        ))}
                      </div>
                      
                    </div>
                  ))}
                </div>
              )}

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Myorder;