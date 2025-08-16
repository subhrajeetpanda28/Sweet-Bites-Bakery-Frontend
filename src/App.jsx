// App.jsx
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ScrollToTop from "./components/ScrollToTop";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import AboutSection from "./pages/AboutSection";
import ProductCategories from "./pages/ProductCategories";
import Gallery from "./pages/Gallery";
import Login from "./pages/Login";
import Cart from "./pages/Cart";
import Feedback from "./pages/Feedback";
import Products from "./pages/Products";

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutSection />} />
        <Route path="/category" element={<ProductCategories />} />
        <Route path="/products/:category?" element={<Products />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/feedback" element={<Feedback />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
};

export default App;
