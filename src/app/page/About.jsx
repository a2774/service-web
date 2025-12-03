import React, { useEffect, useState } from 'react';

function About() {
  const [user, setUser] = useState([]);

  const GetAllUser = async () => {
    const res = await fetch('https://jsonplaceholder.typicode.com/users');
    const data = await res.json();
    setUser(data);
  };

  useEffect(() => {
    GetAllUser();
  }, []);

  return (
    <div className='p-4 md:p-6 lg:p-10'>
      <h1 className='text-2xl md:text-3xl lg:text-4xl font-bold mb-8 text-center'>👤 All User Details</h1>

      <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8'>
        {user.map((item) => (
          <div key={item.id} className='bg-white p-4 md:p-5 lg:p-6 rounded-xl shadow-lg border hover:shadow-2xl transition-all duration-300'>
            <img src={`https://api.dicebear.com/7.x/thumbs/svg?seed=${item.username}`} alt='profile' className='w-full h-40 md:h-48 lg:h-52 object-cover rounded-lg mb-4' />

            <h2 className='text-xl md:text-2xl font-bold text-blue-600 mb-2'>{item.name}</h2>

            <div className='space-y-1 text-gray-700 mb-3 text-sm md:text-base'>
              <p>
                <strong>Username:</strong> {item.username}
              </p>
              <p>
                <strong>Email:</strong> {item.email}
              </p>
              <p>
                <strong>Phone:</strong> {item.phone}
              </p>
              <p>
                <strong>Website:</strong> {item.website}
              </p>
            </div>

            <h3 className='text-lg font-semibold mt-4 text-gray-800'>🏠 Address</h3>
            <div className='text-gray-700 space-y-1 mb-3 text-sm md:text-base'>
              <p>
                <strong>Street:</strong> {item.address.street}
              </p>
              <p>
                <strong>Suite:</strong> {item.address.suite}
              </p>
              <p>
                <strong>City:</strong> {item.address.city}
              </p>
              <p>
                <strong>Zipcode:</strong> {item.address.zipcode}
              </p>
              <p>
                <strong>Geo:</strong> Lat {item.address.geo.lat}, Lng {item.address.geo.lng}
              </p>
            </div>

            <h3 className='text-lg font-semibold mt-4 text-gray-800'>🏢 Company</h3>
            <div className='text-gray-700 space-y-1 text-sm md:text-base'>
              <p>
                <strong>Name:</strong> {item.company.name}
              </p>
              <p>
                <strong>Phrase:</strong> {item.company.catchPhrase}
              </p>
              <p>
                <strong>Business:</strong> {item.company.bs}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default About;
