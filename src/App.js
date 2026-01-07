import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import CartProvider from './context/CartContext';
import AppNavbar from './components/AppNavbar';
import Products from './pages/Products';
import Cart from './pages/Cart';

const App = () => {
  return (
    <CartProvider>
      <BrowserRouter>
        <AppNavbar />
        <Routes>
          <Route path="/" element={<Products />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
};

export default App;
