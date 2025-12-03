import React, { useEffect, useState } from 'react';

function Blog() {
  const [blog, setBlog] = useState([]);

  const GetAllBlog = async () => {
    const res = await fetch('https://shrimo.com/fake-api/blog');
    const data = await res.json();
    setBlog(data.blogs);
  };

  useEffect(() => {
    GetAllBlog();
  }, []);

  return (
    <div className='p-4 md:p-6 lg:p-10'>
      <h1 className='text-2xl md:text-3xl lg:text-4xl font-bold mb-8 text-center'>✨ Latest Blog Posts</h1>

      <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8'>
        {blog.map((item) => (
          <div key={item._id} className='bg-white p-4 md:p-5 lg:p-6 rounded-xl shadow-lg border hover:shadow-2xl transition-all duration-300'>
            <img src={`https://picsum.photos/seed/${item._id}/600/350`} alt='thumbnail' className='rounded-lg mb-4 w-full h-40 md:h-48 lg:h-56 object-cover' />

            <h2 className='text-xl md:text-2xl font-bold text-blue-600 mb-2'>{item.title}</h2>

            <p className='text-gray-700 mb-3 text-sm md:text-base'>
              {item.content.slice(0, 100)}...
              <span className='text-blue-600 cursor-pointer hover:underline'>Read More</span>
            </p>

            <div className='mt-2 text-gray-600 space-y-1 text-sm md:text-base'>
              <p>
                <strong>Author:</strong> {item.author}
              </p>
              <p>
                <strong>Category:</strong> {item.category}
              </p>
              <p>
                <strong>Published:</strong> {new Date(item.publishDate).toDateString()}
              </p>
            </div>

            <div className='flex items-center justify-between mt-4 text-gray-600 text-xs md:text-sm'>
              <p>📖 {Math.floor(Math.random() * 8) + 3} min read</p>
              <p>❤️ {Math.floor(Math.random() * 500)}</p>
              <p>👁️ {Math.floor(Math.random() * 3000)}</p>
            </div>

            <div className='mt-4 flex gap-2 flex-wrap'>
              {item.tags.map((tag, index) => (
                <span key={index} className='bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full'>
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Blog;
