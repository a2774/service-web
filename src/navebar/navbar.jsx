import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <>
      <nav className='h-12 bg-blue-600 text-white flex items-center px-6 shadow-md'>
        <Link to='/' className='hover:text-yellow-300 ml-30'>
          Home
        </Link>

        <div className='flex gap-12 ml-auto'>
          <Link to='/about' className='hover:text-yellow-300'>
            About
          </Link>
          <Link to='/blog' className='hover:text-yellow-300'>
            Blog
          </Link>
          <Link to='/profile' className='hover:text-yellow-300'>
            Profile
          </Link>
          <Link to='/Services' className='hover:text-yellow-300'>
            Services
          </Link>
          <Link to='/Contact' className='hover:text-yellow-300'>
            Contact
          </Link>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
