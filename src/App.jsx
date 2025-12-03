import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './navebar/navbar';
import Home from './app/page/Home';
import About from './app/page/About';
import Blog from './app/page/Blog';
import Contact from './app/page/Contact';
import Profile from './app/page/Profile';
import Services from './app/page/Services';
function App() {
  return (
    <>
      <Router>
        <Navbar />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/blog' element={<Blog />} />
          <Route path='/profile' element={<Profile />} />
          <Route path='/services' element={<Services />} />
          <Route path='/contact' element={<Contact />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
