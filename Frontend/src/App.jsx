import React, { useContext } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Login from './pages/Login.jsx';
import Registration from './pages/Registration.jsx';
import Nav from './component/Nav.jsx';
import { userDataContext } from './context/UserContext.jsx';

function App() {
  const { userData } = useContext(userDataContext);
  const location = useLocation();

  const showNav = !['/login', '/signup'].includes(location.pathname);
  
  return (
    <div className="app-container">
      {showNav && <Nav />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Registration />} />
        <Route path="*" element={<h1>404 Not Found</h1>} />
      </Routes>
    </div>
  );
}

export default App;