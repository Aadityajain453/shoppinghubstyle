import React, { useState } from 'react';

// Importing your local images
import heroImage from './Images/image.png'
import item1 from './Images/image copy.png';
import item2 from './Images/image copy 2.png';
import item3 from './Images/image copy 3.png';
import item4 from './Images/image copy 4.png';
import item5 from './Images/image copy 5.png';
import item6 from './Images/image copy 6.png';
import item7 from './Images/image copy 7.png';
import item8 from './Images/image copy 8.png';
import item9 from './Images/Tshirts/image copy 9.png';
import item10 from './Images/Tshirts/image copy 10.png';
import item11 from './Images/Tshirts/image copy 11.png';
import item12 from './Images/Tshirts/image copy 12.png';
import item13 from './Images/Tshirts/image copy 13.png';
import item14 from './Images/Tshirts/image copy 14.jpg'; 
import item15 from './Images/Tshirts/image copy 15.png';
import item17 from './Images/Tshirts/image copy 17.png';
import item18 from './Images/Tshirts/image copy 18.png';

const Home = ({ searchQuery }) => {
  const [activeCategory, setActiveCategory] = useState('All');

  const productsData = [
    // Your original local products
    { id: 1, name: "Textured Knit Sweater", price: "₹899", image: item1, category: "Winter Wear" },
    { id: 2, name: "Winter Sweater Stack", price: "₹1499", image: item2, category: "Winter Wear" },
    { id: 3, name: "Classic Varsity Jacket", price: "₹1999", image: item3, category: "Winter Wear" },
    { id: 4, name: "Club Graphic T-Shirt", price: "₹499", image: item4, category: "T-Shirts" },
    { id: 5, name: "Denim Casual Combo", price: "₹2499", image: item5, category: "Accessories" },
    { id: 6, name: "Smart Casual Loafer Set", price: "₹2999", image: item6, category: "Accessories" },
    { id: 7, name: "Premium Blue Blazer", price: "₹3499", image: item7, category: "Suits & Blazers" },
    { id: 8, name: "Classic Black Suit", price: "₹4999", image: item8, category: "Suits & Blazers" },
    { id: 9, name: "Basic White T-Shirt", price: "₹299", image: item9, category: "T-Shirts" },
    { id: 10, name: "Classic Black T-Shirt", price: "₹299", image: item10, category: "T-Shirts" },
    { id: 11, name: "Sporty Cyan Polo", price: "₹599", image: item11, category: "T-Shirts" },
    { id: 12, name: "Essential Tees Pack", price: "₹799", image: item12, category: "T-Shirts" },
    { id: 13, name: "Colorful Basic Tees", price: "₹899", image: item13, category: "T-Shirts" },
    { id: 14, name: "Olive Green T-Shirt", price: "₹349", image: item14, category: "T-Shirts" },
    { id: 15, name: "Grey Casual Tee (Front)", price: "₹399", image: item15, category: "T-Shirts" },
    { id: 17, name: "Eminem Graphic Tee", price: "₹699", image: item17, category: "T-Shirts" },
    { id: 18, name: "Vibrant Blue T-Shirt", price: "₹349", image: item18, category: "T-Shirts" },
    
    // NEW ADDITIONS: Added using external image URLs so they load instantly without needing local files
    { id: 19, name: "Charcoal Grey Suit", price: "₹5499", image: "https://images.unsplash.com/photo-1594938298598-7c89f6f669db?q=80&w=600&auto=format&fit=crop", category: "Suits & Blazers" },
    { id: 20, name: "Navy Pinstripe Blazer", price: "₹3999", image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=600&auto=format&fit=crop", category: "Suits & Blazers" },
    { id: 21, name: "Classic Leather Belt", price: "₹699", image: "https://images.unsplash.com/photo-1624222247344-550fb60583dc?q=80&w=600&auto=format&fit=crop", category: "Accessories" },
    { id: 22, name: "Men's Chronograph Watch", price: "₹2499", image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?q=80&w=600&auto=format&fit=crop", category: "Accessories" },
    { id: 23, name: "Aviator Sunglasses", price: "₹899", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=600&auto=format&fit=crop", category: "Accessories" },
    { id: 24, name: "Heavyweight Puffer Jacket", price: "₹3299", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=600&auto=format&fit=crop", category: "Winter Wear" },
    { id: 25, name: "Cashmere Scarf", price: "₹1299", image: "https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?q=80&w=600&auto=format&fit=crop", category: "Winter Wear" },
    { id: 26, name: "Vintage Denim Jacket", price: "₹1899", image: "https://images.unsplash.com/photo-1495105787522-5334e3ffa0ef?q=80&w=600&auto=format&fit=crop", category: "Winter Wear" },
    { id: 27, name: "Brown Oxford Shoes", price: "₹2199", image: "https://images.unsplash.com/photo-1614252339474-d621532f51ea?q=80&w=600&auto=format&fit=crop", category: "Accessories" },
    { id: 28, name: "Striped Polo Shirt", price: "₹699", image: "https://images.unsplash.com/photo-1626497764746-a46dc7484055?q=80&w=600&auto=format&fit=crop", category: "T-Shirts" },
    { id: 29, name: "Slim Fit Tuxedo", price: "₹6999", image: "https://images.unsplash.com/photo-1592878904946-b3ce8ae24ea5?q=80&w=600&auto=format&fit=crop", category: "Suits & Blazers" },
    { id: 30, name: "Minimalist Backpack", price: "₹1499", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=600&auto=format&fit=crop", category: "Accessories" }
  ];

  const filteredProducts = productsData.filter(product => {
    const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes((searchQuery || "").toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const categories = ['All', 'T-Shirts', 'Winter Wear', 'Suits & Blazers', 'Accessories'];

  return (
    <div className="home-page container-fluid p-0">
      
      {(!searchQuery) && (
        <div 
          className="hero-section text-white text-center py-5"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url(${heroImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            paddingTop: '100px',
            paddingBottom: '100px'
          }}
        >
          <img 
            src="https://img.icons8.com/fluency/96/shopping-bag.png" 
            alt="ShopHub Logo" 
            width={80} 
            height={80} 
            className="mb-4 bg-white rounded-circle shadow p-2" 
          />
          <h1 className="display-4 fw-bold mb-3">Mega Fashion Clearance!</h1>
          <p className="lead mb-4">
            Up to 70% off on top men's fashion and winter wear. Grab the best deals today.
          </p>
          <button className="btn btn-warning btn-lg px-5 shadow">
            Shop Now
          </button>
        </div>
      )}

      <div className="container mt-5">
        
        {!searchQuery && (
          <>
            <h3 className="mb-4 text-center fw-bold">Shop by Category</h3>
            <div className="row text-center mb-5 justify-content-center">
              {categories.map((category, index) => (
                <div className="col-auto mb-3" key={index}>
                  <div 
                    className={`p-3 border rounded shadow-sm category-card ${activeCategory === category ? 'bg-primary text-white' : 'bg-light'}`} 
                    style={{ cursor: 'pointer', transition: '0.3s' }}
                    onClick={() => setActiveCategory(category)}
                  >
                    <h6 className="mb-0 text-uppercase fw-bold">{category}</h6>
                  </div>
                </div>
              ))}
            </div>
            <hr className="mb-5" />
          </>
        )}

        <h3 className="mb-4 fw-bold">
          {searchQuery ? `Search Results for "${searchQuery}"` : (activeCategory === 'All' ? 'Trending Products' : `${activeCategory} Collection`)}
        </h3>
        
        <div className="row pb-5">
          {filteredProducts.map((product) => (
            <div className="col-sm-6 col-md-4 col-lg-3 mb-4" key={product.id}>
              <div className="card h-100 shadow-sm border-0">
                <img 
                  src={product.image} 
                  className="card-img-top rounded-top bg-light" 
                  alt={product.name} 
                  style={{ height: '250px', objectFit: 'cover' }} 
                />
                <div className="card-body text-center d-flex flex-column">
                  <h6 className="card-title text-truncate">{product.name}</h6>
                  <p className="card-text text-success fw-bold fs-5 mb-3">{product.price}</p>
                  <div className="mt-auto"> 
                    <button className="btn btn-outline-primary w-100">Add to Cart</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
          
          {filteredProducts.length === 0 && (
            <div className="col-12 text-center text-muted mt-4">
              <h5>No products found matching your search.</h5>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Home;