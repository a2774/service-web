import React from 'react';

function Services() {
  return (
    <div className='p-4 md:p-8 lg:p-10'>
      <h1 className='text-2xl md:text-4xl font-bold text-center mb-10'>🚀 Our Premium Services</h1>

      <div className='bg-blue-600 text-white p-6 md:p-10 rounded-xl shadow-lg mb-12'>
        <h2 className='text-2xl md:text-3xl font-bold mb-4'>We Build Amazing Digital Experiences</h2>
        <p className='text-base md:text-lg leading-relaxed max-w-3xl'>
          From web development to digital marketing, our expert team delivers world-class services designed to grow your business. We combine creativity, technology, and strategy
          to turn your ideas into powerful results.
        </p>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8'>
        <div className='p-5 md:p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition'>
          <h3 className='text-xl md:text-2xl font-bold text-blue-600 mb-3'>💻 Web Development</h3>
          <p className='text-gray-700 mb-4 text-sm md:text-base'>Stunning websites built with modern technologies like React, Node, and Tailwind.</p>
          <ul className='list-disc list-inside text-gray-600 text-sm md:text-base'>
            <li>Business Websites</li>
            <li>E-commerce Stores</li>
            <li>Personal Portfolio Sites</li>
            <li>Custom Web Solutions</li>
          </ul>
        </div>

        <div className='p-5 md:p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition'>
          <h3 className='text-xl md:text-2xl font-bold text-blue-600 mb-3'>📱 Mobile App Development</h3>
          <p className='text-gray-700 mb-4 text-sm md:text-base'>Powerful Android & iOS apps designed to create a seamless mobile experience.</p>
          <ul className='list-disc list-inside text-gray-600 text-sm md:text-base'>
            <li>Hybrid Apps</li>
            <li>UI/UX Mobile Design</li>
            <li>App Maintenance</li>
          </ul>
        </div>

        <div className='p-5 md:p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition'>
          <h3 className='text-xl md:text-2xl font-bold text-blue-600 mb-3'>🎨 UI / UX Designing</h3>
          <p className='text-gray-700 mb-4 text-sm md:text-base'>Crafting beautiful interfaces and delightful user experiences.</p>
          <ul className='list-disc list-inside text-gray-600 text-sm md:text-base'>
            <li>Website UI</li>
            <li>Mobile App UI</li>
            <li>Wireframes</li>
            <li>Prototyping</li>
          </ul>
        </div>

        <div className='p-5 md:p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition'>
          <h3 className='text-xl md:text-2xl font-bold text-blue-600 mb-3'>📈 Digital Marketing</h3>
          <p className='text-gray-700 mb-4 text-sm md:text-base'>Grow your business with targeted marketing campaigns.</p>
          <ul className='list-disc list-inside text-gray-600 text-sm md:text-base'>
            <li>Google Ads</li>
            <li>Facebook / Instagram Ads</li>
            <li>Brand Strategy</li>
          </ul>
        </div>

        <div className='p-5 md:p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition'>
          <h3 className='text-xl md:text-2xl font-bold text-blue-600 mb-3'>🔧 Maintenance & Support</h3>
          <p className='text-gray-700 mb-4 text-sm md:text-base'>Keep your website running smoothly with our regular support.</p>
          <ul className='list-disc list-inside text-gray-600 text-sm md:text-base'>
            <li>Bug Fixing</li>
            <li>Performance Optimization</li>
            <li>24/7 Support</li>
          </ul>
        </div>

        <div className='p-5 md:p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition'>
          <h3 className='text-xl md:text-2xl font-bold text-blue-600 mb-3'>🛒 E-commerce Solutions</h3>
          <p className='text-gray-700 mb-4 text-sm md:text-base'>Build powerful, scalable online stores that boost your sales.</p>
          <ul className='list-disc list-inside text-gray-600 text-sm md:text-base'>
            <li>Shopify / WooCommerce</li>
            <li>Custom Cart System</li>
            <li>Payment Gateway Integration</li>
          </ul>
        </div>
      </div>

      <div className='mt-16 bg-gray-100 p-6 md:p-10 rounded-xl shadow'>
        <h2 className='text-2xl md:text-3xl font-bold mb-4'>Why Choose Us?</h2>
        <p className='text-gray-700 leading-relaxed mb-4 text-sm md:text-base'>
          We combine innovation with experience to deliver excellence every time. Our team works with passion, precision, and purpose to create digital products that truly stand
          out.
        </p>

        <ul className='list-disc list-inside text-gray-700 space-y-2 text-sm md:text-base'>
          <li>✔ 10+ Years Experience</li>
          <li>✔ 500+ Successful Projects</li>
          <li>✔ On-time Delivery</li>
          <li>✔ Client-focused Approach</li>
          <li>✔ High-quality & Affordable</li>
        </ul>
      </div>
    </div>
  );
}

export default Services;
