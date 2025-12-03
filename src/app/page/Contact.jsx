import React from 'react';

function Contact() {
  return (
    <div className='p-10'>
      <h1 className='text-4xl font-bold text-center mb-10'>📞 Contact Us</h1>

      <div className='grid grid-cols-1 md:grid-cols-3 gap-8 mb-16'>
        <div className='bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition'>
          <h2 className='text-2xl font-bold text-blue-600 mb-2'>📱 Phone Numbers</h2>
          <p className='text-gray-700'>+91 6388287704</p>
          <p className='text-gray-700'>+91 6388287704</p>
          <p className='text-gray-700'>Office: 011 – 4000 1234</p>
        </div>

        <div className='bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition'>
          <h2 className='text-2xl font-bold text-blue-600 mb-2'>📧 Email</h2>
          <p className='text-gray-700'>support@indiaweb.com</p>
          <p className='text-gray-700'>business@indiaweb.com</p>
          <p className='text-gray-700'>helpdesk@indiaweb.com</p>
        </div>

        <div className='bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition'>
          <h2 className='text-2xl font-bold text-blue-600 mb-2'>📍 Office Address</h2>
          <p className='text-gray-700'>22 MG Road</p>
          <p className='text-gray-700'>Bengaluru, Karnataka</p>
          <p className='text-gray-700'>India – 560001</p>
        </div>
      </div>

      <div className='bg-gray-100 p-10 rounded-xl shadow-md max-w-4xl mx-auto mb-16'>
        <h2 className='text-3xl font-bold mb-6'>Send Us a Message</h2>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
          <input type='text' placeholder='Your Name' className='p-3 border rounded-lg w-full' />
          <input type='email' placeholder='Your Email' className='p-3 border rounded-lg w-full' />
          <input type='text' placeholder='Phone Number' className='p-3 border rounded-lg w-full' />
          <input type='text' placeholder='Subject' className='p-3 border rounded-lg w-full' />
        </div>

        <textarea placeholder='Your Message' className='p-3 border rounded-lg w-full h-40 mt-6'></textarea>

        <button className='mt-6 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition'>Send Message</button>
      </div>

      <div className='bg-white p-8 rounded-xl shadow-md'>
        <h2 className='text-3xl font-bold mb-4'>🌍 Find Us</h2>
        <p className='text-gray-700 mb-4'>Our head office is located in Bengaluru — the IT Hub of India. Visit us for project discussions, support, or business collaboration.</p>

        <div className='w-full h-64 bg-gray-300 rounded-lg flex items-center justify-center text-gray-700'>India Map Placeholder</div>
      </div>
    </div>
  );
}

export default Contact;
