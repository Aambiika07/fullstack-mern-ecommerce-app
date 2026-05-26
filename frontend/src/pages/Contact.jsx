
import React from 'react';
import { assets } from '../assets/assets'; 

const Contact = () => {
  const phoneNumber1 = '9866556688';
  const phoneNumber2 = '01-10101010';
  const emailAddress = 'akcollection.gmail.com';
  const whatsappNumber = '9866556688'; 
  const viberNumber = '9866556688'; 
  const googleMapsEmbedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.748011244458!2d85.28994777508688!3d27.694119376188214!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb23e80d40216b%3A0x7d28c31326c92778!2sKalanki%2C%20Kathmandu%2044600!5e0!3m2!1sen!2snp!4v1719069770535!5m2!1sen!2snp";


  const whatsappIconUrl = 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/WhatsApp.svg/1200px-WhatsApp.svg.png';
  const viberIconUrl = 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Viber.png/1200px-Viber.png'; 
  const facebookIconUrl = 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Facebook_f_logo_%282019%29.svg/1200px-Facebook_f_logo_%282019%29.svg.png';
  const instagramIconUrl = 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Instagram_logo_2016.svg/1200px-Instagram_logo_2016.svg.png';
  const tiktokIconUrl = 'https://www.tiktok.com/@love_yourself_707?is_from_webapp=1&sender_device=pc';
  const twitterIconUrl = 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/X_logo_2023_%28white%29.png/768px-X_logo_2023_%28white%29.png';

  return (
    <div className="container mx-auto px-4 py-12 min-h-screen">
      <div className="bg-white rounded-xl shadow-xl p-8 lg:p-12">
        <h1 className="text-4xl lg:text-5xl font-extrabold text-purple-700 text-center mb-10 leading-tight">
          Contact AK Collection
        </h1>

        {/* Contact Information */}
        <section className="mb-12 text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Get in Touch</h2>
          <div className="flex flex-col items-center gap-4 text-lg text-gray-700">
            <p><strong>Phone:</strong> {phoneNumber1} | {phoneNumber2}</p>
            <p><strong>Email:</strong> {emailAddress}</p>
          </div>
        </section>

        {/* Social Media */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 text-center mb-6">Connect With Us</h2>
          <div className="flex flex-wrap justify-center gap-6 md:gap-8">
            {/* WhatsApp */}
            <a href={`https://www.whatsapp.com/${whatsappNumber}`} target="_blank" rel="noopener noreferrer"
               className="flex flex-col items-center p-4 rounded-lg hover:bg-gray-50 transition duration-200">
              <img src={whatsappIconUrl} alt="WhatsApp" className="w-10 h-10 mb-2" onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/40x40/ccc/333?text=WA'; }}/>
              <span className="text-gray-700 font-medium">WhatsApp: {whatsappNumber}</span>
            </a>

            {/* Viber */}
            <a href={`viber:https://www.viber.com/en/${viberNumber}`} target="_blank" rel="noopener noreferrer"
               className="flex flex-col items-center p-4 rounded-lg hover:bg-gray-50 transition duration-200">
              <img src={viberIconUrl} alt="Viber" className="w-10 h-10 mb-2" onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/40x40/ccc/333?text=VB'; }}/>
              <span className="text-gray-700 font-medium">Viber: {viberNumber}</span>
            </a>

            {/* Facebook */}
            <a href="https://www.facebook.com/AKCollectionNepal" target="_blank" rel="noopener noreferrer"
               className="flex flex-col items-center p-4 rounded-lg hover:bg-gray-50 transition duration-200">
              <img src={facebookIconUrl} alt="Facebook" className="w-10 h-10 mb-2" onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/40x40/ccc/333?text=FB'; }}/>
              <span className="text-gray-700 font-medium">AK Collection (Facebook)</span>
            </a>

            {/* Instagram */}
            <a href="https://www.instagram.com/AKCollectionNepal" target="_blank" rel="noopener noreferrer"
               className="flex flex-col items-center p-4 rounded-lg hover:bg-gray-50 transition duration-200">
              <img src={instagramIconUrl} alt="Instagram" className="w-10 h-10 mb-2" onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/40x40/ccc/333?text=IG'; }}/>
              <span className="text-gray-700 font-medium">AK Collection (Instagram)</span>
            </a>

            {/* TikTok */}
            <a href="https://www.tiktok.com/@love_yourself_707?is_from_webapp=1&sender_device=pc" target="_blank" rel="noopener noreferrer"
               className="flex flex-col items-center p-4 rounded-lg hover:bg-gray-50 transition duration-200">
              <img src={tiktokIconUrl} alt="TikTok" className="w-10 h-10 mb-2" onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/40x40/ccc/333?text=TK'; }}/>
              <span className="text-gray-700 font-medium">AK Collection (TikTok)</span>
            </a>

            {/* Twitter (X) */}
            <a href="https://twitter.com/AKCollectionNepal" target="_blank" rel="noopener noreferrer"
               className="flex flex-col items-center p-4 rounded-lg hover:bg-gray-50 transition duration-200">
              <img src={twitterIconUrl} alt="Twitter (X)" className="w-10 h-10 mb-2 bg-black rounded-full" onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/40x40/ccc/333?text=X'; }}/>
              <span className="text-gray-700 font-medium">AK Collection (Twitter)</span>
            </a>
          </div>
        </section>

        {/* Google Map */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 text-center mb-6">Find Us on Map</h2>
          <div className="w-full h-80 sm:h-96 lg:h-[500px] rounded-lg overflow-hidden shadow-lg">
            <iframe
              src={googleMapsEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="AK Collection Location in Kalanki"
            ></iframe>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Contact;
