import React, { useEffect, useState } from 'react';

function Profile() {
  const [profile, setProfile] = useState([]);

  const getAllProfiles = async () => {
    const res = await fetch('https://jsonplaceholder.typicode.com/comments');
    const data = await res.json();
    setProfile(data.slice(0, 50));
  };

  useEffect(() => {
    getAllProfiles();
  }, []);

  return (
    <div className='p-4 md:p-8 lg:p-10 max-w-4xl mx-auto'>
      <h1 className='text-2xl md:text-3xl lg:text-4xl font-bold mb-8 text-center'>👤 User Comment Profiles</h1>

      <div className='space-y-10'>
        {profile.map((item) => (
          <div key={item.id} className='border-b pb-8'>
            <div className='flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6'>
              <img src={`https://api.dicebear.com/7.x/notionists/svg?seed=${item.email}`} alt='avatar' className='w-20 h-20 md:w-24 md:h-24 rounded-full shadow-md' />

              <div className='text-center sm:text-left'>
                <h2 className='text-xl md:text-2xl font-bold text-blue-600'>{item.name}</h2>
                <p className='text-gray-600 text-sm md:text-base'>
                  <strong>Email:</strong> {item.email}
                </p>
              </div>
            </div>

            <div className='mt-4 sm:pl-0 md:pl-28'>
              <p className='text-gray-800 leading-relaxed text-sm md:text-base'>{item.body}</p>

              <div className='mt-4 text-gray-700 text-sm md:text-base'>
                <p>
                  <strong>Post ID:</strong> {item.postId}
                </p>
                <p>
                  <strong>Comment ID:</strong> {item.id}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Profile;
