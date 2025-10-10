import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import AuthContext from "./context/AuthContext.jsx";
import UserContext from './context/UserContext.jsx'
import { CartProvider } from './context/CartContext.jsx';


createRoot(document.getElementById('root')).render(
 
  <BrowserRouter>
    <AuthContext>
      <UserContext>
        <CartProvider>
          <App />
        </CartProvider>
      </UserContext>
    </AuthContext>
  </BrowserRouter>  
)

