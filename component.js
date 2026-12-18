//import "./App.css";
//import {  ShoppingCart } from "lucide-react";
//import { FaInstagram, FaFacebook } from "react-icons/fa";
//import { FaUtensils } from "react-icons/fa";

//function Menu() {
  //const funbite= ["Zinger Burger", "Chicken Pizza", "Loaded Fries"];

 // return (
    <div>
  <div className="navbar">
    <div className="logo">
  <FaUtensils className="food-icon" />
  <h1>Fun<span>Bite</span></h1>
</div>
  
  <a href="#home">Home</a>
  <a href="#menu">Menu</a>
  <a href=" #myorders">My Orders</a>
  <a href="#login">Login</a>
<button className="cart-button" aria-label="Shopping cart">
  <ShoppingCart size={24} />
  <span>Cart</span>
</button>
</div>
<div className="menu-container">
  <div className="menu-item1">
    <img src="burger11.png" alt="Zinger Burger" className="menu-image" />
    <h3>Zinger Burger</h3>
    <p>Price: 300RS</p>
    <button className="carts-button">Add to Cart</button>
  </div>
  <div className="menu-item2">
    <img src="pizza.png" alt="Chicken Pizza" className="menu-image" />
    <h3>Chicken Pizza</h3>
    <p>Price: 1800RS</p>
    <button className="carts-button">Add to Cart</button>
  </div>
  <div className="menu-item3">
    <img src="friees.png" alt="Loaded Fries" className="menu-image" />
    <h3>Loaded Fries</h3>
    <p>Price: 200RS</p>
    <button className="carts-button">Add to Cart</button>
  </div>
 <footer className="footer">
  <h2>FunBite</h2>
  <p>Follow us on social media</p>

  <div className="social-icons">
    <a
      href="https://www.instagram.com/"
      target="_blank"
      rel="noopener noreferrer">
      <FaInstagram />
    </a>

    <a
      href="https://www.facebook.com/"
      target="_blank"
      rel="noopener noreferrer">
      <FaFacebook />
    </a>
  </div>

  <p>© 2026 FunBite. All Rights Reserved.</p>
</footer>
</div>
</div>
  )};

export default Menu;