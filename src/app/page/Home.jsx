import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className='p-0'>
      <div className='bg-blue-300 text-white py-16 px-6 md:py-20 md:px-10 text-center'>
        <h1 className='text-3xl md:text-5xl font-bold mb-4'>Welcome to Our Digital World 🌍</h1>
        <p className='text-lg md:text-xl max-w-2xl mx-auto px-4'>We create powerful websites, mobile apps, and digital experiences that help your business grow.</p>

        <Link to='/Services'>
          <button className='mt-8 px-6 md:px-8 py-3 bg-white text-blue-600 font-bold rounded-lg hover:bg-gray-200 transition'>Get Started</button>
        </Link>
      </div>

      <div className='py-14 px-6 md:px-10'>
        <h2 className='text-3xl md:text-4xl font-bold text-center mb-10'>✨ Our Key Features</h2>

        <div className='grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8'>
          <div className='p-5 md:p-6 bg-white shadow-md rounded-lg hover:shadow-xl transition'>
            <h3 className='text-xl md:text-2xl font-bold mb-3 text-blue-600'>🚀 Fast Delivery</h3>
            <p className='text-gray-700 text-sm md:text-base'>We deliver projects on time with high-quality standards.</p>
          </div>

          <div className='p-5 md:p-6 bg-white shadow-md rounded-lg hover:shadow-xl transition'>
            <h3 className='text-xl md:text-2xl font-bold mb-3 text-blue-600'>💼 Professional Team</h3>
            <p className='text-gray-700 text-sm md:text-base'>Our team is skilled, experienced, and focused on client success.</p>
          </div>

          <div className='p-5 md:p-6 bg-white shadow-md rounded-lg hover:shadow-xl transition'>
            <h3 className='text-xl md:text-2xl font-bold mb-3 text-blue-600'>🔒 Secure & Reliable</h3>
            <p className='text-gray-700 text-sm md:text-base'>We use industry-leading security practices to protect your data.</p>
          </div>
        </div>
      </div>

      <div className='bg-gray-100 py-14 px-6 md:py-16 md:px-10 text-center'>
        <h2 className='text-3xl md:text-4xl font-bold mb-8'>👨‍💻 About Us</h2>

        <p className='max-w-4xl mx-auto text-gray-700 text-base md:text-lg leading-relaxed px-4'>
          We are a passionate digital agency helping businesses build modern websites, apps, and digital solutions. Our mission is to transform ideas into outstanding products.
        </p>

        <Link to='/about'>
          <button className='mt-6 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition'>Learn More</button>
        </Link>
      </div>

      <div className='py-14 px-6 md:px-10'>
        <h2 className='text-3xl md:text-4xl font-bold text-center mb-10'>🛠 Services We Offer</h2>

        <div className='grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8'>
          <div className='p-6 bg-white shadow-md rounded-lg hover:shadow-xl transition'>
            <h3 className='text-xl md:text-2xl font-bold mb-2 text-blue-600'>💻 Web Development</h3>
            <p className='text-gray-700 text-sm md:text-base'>Modern & responsive websites built with React.</p>
          </div>

          <div className='p-6 bg-white shadow-md rounded-lg hover:shadow-xl transition'>
            <h3 className='text-xl md:text-2xl font-bold mb-2 text-blue-600'>📱 App Development</h3>
            <p className='text-gray-700 text-sm md:text-base'>Android & iOS apps for all business needs.</p>
          </div>

          <div className='p-6 bg-white shadow-md rounded-lg hover:shadow-xl transition'>
            <h3 className='text-xl md:text-2xl font-bold mb-2 text-blue-600'>🎨 UI / UX Design</h3>
            <p className='text-gray-700 text-sm md:text-base'>Beautiful user interfaces with seamless experience.</p>
          </div>
        </div>
      </div>

      <div className='bg-gray-100 py-14 px-6 md:py-16 md:px-10'>
        <h2 className='text-3xl md:text-4xl font-bold text-center mb-10'>💬 What Our Clients Say</h2>

        <div className='max-w-4xl mx-auto text-gray-700 space-y-10 px-4'>
          <div>
            <p className='text-base md:text-lg italic'>“Outstanding service! The team delivered our website ahead of schedule.”</p>
            <p className='font-bold mt-2'>— Amit Sharma</p>
          </div>

          <div>
            <p className='text-base md:text-lg italic'>“Excellent communication and support. Highly recommend their services.”</p>
            <p className='font-bold mt-2'>— Priya Verma</p>
          </div>

          <div>
            <p className='text-base md:text-lg italic'>“Professional team with amazing results. Our app performance improved a lot.”</p>
            <p className='font-bold mt-2'>— Rahul Singh</p>
          </div>
        </div>
      </div>

      <div className='py-16 px-6 md:px-10 text-center'>
        <h2 className='text-3xl md:text-4xl font-bold mb-4'>🚀 Ready to Start Your Project?</h2>
        <p className='text-base md:text-lg text-gray-700 mb-6 max-w-2xl mx-auto'>Let's build something amazing together. Contact us today to begin your digital journey.</p>

        <Link to='/Contact'>
          <button className='px-6 md:px-8 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition'>Contact Us</button>
        </Link>
      </div>

      <div className='bg-blue-600 text-white text-center py-5 md:py-6 mt-10 text-sm md:text-base'>© {new Date().getFullYear()} Your Company Name — All Rights Reserved</div>
    </div>
  );
}

export default Home;
