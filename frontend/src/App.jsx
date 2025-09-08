import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Signup from './pages/Signup';
import Login from './pages/Login';
import Items from './pages/Items';
import Cart from './pages/Cart';

export default function App(){
  return (
    <Router>
      <nav style={{padding:12, background:'#fff', borderBottom:'1px solid #eee'}}>
        <div className="container">
          <Link to="/">Items</Link> | <Link to="/cart">Cart</Link> | <Link to="/login">Login</Link> | <Link to="/signup">Signup</Link>
        </div>
      </nav>
      <div className="container">
        <Routes>
          <Route path="/" element={<Items />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
      </div>
    </Router>
  );
}
