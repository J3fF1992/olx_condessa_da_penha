// src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { GoogleOAuthProvider } from '@react-oauth/google';
import App from './App.jsx';
import { CartProvider } from './contexts/CartContext.jsx';
import { OLXiqueRefreshProvider } from './contexts/OLXiqueRefreshContext.jsx';
import './index.css';

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <BrowserRouter>
        <OLXiqueRefreshProvider>
          <CartProvider>
            <App />
          </CartProvider>
        </OLXiqueRefreshProvider>
      </BrowserRouter>
    </GoogleOAuthProvider>
  </React.StrictMode>
);
