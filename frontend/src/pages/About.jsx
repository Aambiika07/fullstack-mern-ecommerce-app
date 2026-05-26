
import React from 'react';
import { assets } from '../assets/assets';
import Title from '../components/Title'; 

const About = () => {
  return (
    <div className="container mx-auto px-4 py-12 min-h-screen">
      <div className="bg-white rounded-xl shadow-xl p-8 lg:p-12 flex flex-col lg:flex-row items-center gap-10">

        <div className="w-full lg:w-1/2 flex justify-center items-center overflow-hidden rounded-lg shadow-lg">
          <img src={assets.img1 || "https://placehold.co/600x400/9333ea/ffffff?text=Elegance+of+AK+Collection"}
            alt="Stylish footwear from AK Collection"
            className="w-full h-auto object-cover rounded-lg transform transition-transform duration-500 hover:scale-105"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://placehold.co/600x400/E0E0E0/333333?text=Image+Error';
            }}
          />
        </div>

        <div className="w-full lg:w-1/2 text-gray-800">
          <h1 className="text-4xl lg:text-5xl font-extrabold text-purple-700 mb-6 leading-tight">About AK Collection</h1>

          <p className="text-lg leading-relaxed mb-4">
            Welcome to <strong className="font-semibold">AK Collection</strong>, your ultimate destination for stylish and high-quality footwear, specializing in beautiful heels and trendy boots. We believe that every step you take should be a statement of confidence and elegance.
          </p>
          <p className="text-lg leading-relaxed mb-6">
            At AK Collection, we are passionate about bringing you the latest trends and timeless designs that empower you to express your unique style. Our carefully curated collection features a diverse range of products, from classic stilettos to comfortable ankle boots, all crafted with attention to detail and quality materials.
          </p>

          <h2 className="text-2xl font-bold text-gray-700 mb-4">Our Story</h2>
          <p className="text-md leading-relaxed mb-6">
            AK Collection was founded with a simple vision: to make luxurious and fashionable footwear accessible to everyone. What started as a small dream has grown into a thriving online boutique, driven by a love for exquisite design and a commitment to customer satisfaction. We constantly seek out the finest materials and work with skilled artisans to ensure every pair of shoes meets our high standards of quality and comfort.
          </p>

          <h2 className="text-2xl font-bold text-gray-700 mb-4">Our Values</h2>
          <ul className="list-disc list-inside text-md leading-relaxed space-y-2 mb-6">
            <li><strong className="font-semibold">Quality Craftsmanship:</strong> We believe in the meticulous art of shoemaking, ensuring durability and comfort in every pair.</li>
            <li><strong className="font-semibold">Trend-Setting Style:</strong> We stay ahead of fashion curves to bring you the freshest and most captivating designs.</li>
            <li><strong className="font-semibold">Customer Satisfaction:</strong> Your happiness is our priority. We are dedicated to providing excellent service and a delightful shopping experience.</li>
            <li><strong className="font-semibold">Inclusivity:</strong> Fashion is for everyone. We strive to offer styles that cater to diverse tastes and preferences.</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-700 mb-4">Our Commitment</h2>
          <p className="text-md leading-relaxed mb-8">
            We are committed to continuous improvement, from expanding our collection with innovative designs to enhancing our customer service. We value your feedback and constantly work to exceed your expectations. Our goal is not just to sell shoes, but to inspire confidence and joy with every purchase from AK Collection.
          </p>

          <p className="text-lg font-semibold text-gray-900 text-center lg:text-left mb-8"> {/* Added mb-8 for spacing */}
            Thank you for choosing AK Collection. We hope you find the perfect pair that speaks to your style and elevates your every moment!
          </p>

          <div className='py-4 mt-8'> 
            <div className="flex items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mr-4 whitespace-nowrap">WHY CHOOSE US</h2>
              <div className="flex-grow border-t border-gray-300"></div> {/* Horizontal line */}
            </div>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-3 gap-6'> {/* Three-column grid for reasons */}
 
            <div className='p-6 border border-gray-200 rounded-lg bg-white text-left'>
              <b className="text-lg font-bold text-gray-800">Quality Assurance:</b>
              <p className="text-gray-700 mt-2">We meticulously select and vet each product to ensure it meets our stringent quality standards.</p>
            </div>


            <div className='p-6 border border-gray-200 rounded-lg bg-white text-left'>
              <b className="text-lg font-bold text-gray-800">Convenience:</b>
              <p className="text-gray-700 mt-2">With our user-friendly interface and hassle-free ordering process, shopping has never been easier.</p>
            </div>

            <div className='p-6 border border-gray-200 rounded-lg bg-white text-left'>
              <b className="text-lg font-bold text-gray-800">Exceptional Customer Service:</b>
              <p className="text-gray-700 mt-2">Our dedicated team is here to assist you with any inquiries, ensuring a smooth and enjoyable shopping experience.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
