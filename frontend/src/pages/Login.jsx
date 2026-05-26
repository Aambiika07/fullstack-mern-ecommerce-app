
import React, { useState } from 'react';
import { assets } from '../assets/assets'; 

const Login = () => {
  const [isLogin, setIsLogin] = useState(true); 


  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState(''); 
  const [address, setAddress] = useState(''); 
  const [phoneNumber, setPhoneNumber] = useState(''); 
  const [confirmPassword, setConfirmPassword] = useState(''); 
  const [photoFile, setPhotoFile] = useState(null); 

  const formBackgroundImageUrl = assets.img11 || 'https://placehold.co/600x800/E0E0E0/333333?text=Form+Background';

  const handleAuth = (e) => {
    e.preventDefault(); 

    if (isLogin) {
      console.log('Login attempt:', { email, password });
      alert(`Login attempted with Email: ${email}, Password: ${password}`);
    } else {
      if (password !== confirmPassword) {
        alert('Passwords do not match!');
        return;
      }
      console.log('Signup attempt:', { username, email, address, phoneNumber, password, photoFile: photoFile ? photoFile.name : 'No file selected' });
      alert(`Signup attempted with:
        Username: ${username}
        Email: ${email}
        Address: ${address}
        Phone: ${phoneNumber}
        Password: ${password}
        Photo: ${photoFile ? photoFile.name : 'None'}
      `);
    }
    setEmail('');
    setPassword('');
    setUsername('');
    setAddress('');
    setPhoneNumber('');
    setConfirmPassword('');
    setPhotoFile(null);
  };

  const handleCancel = () => {
    setEmail('');
    setPassword('');
    setUsername('');
    setAddress('');
    setPhoneNumber('');
    setConfirmPassword('');
    setPhotoFile(null);
    console.log("Form fields cleared.");
  };

  return (
    <div
      className="relative min-h-screen flex items-center justify-center  py-12 px-4 sm:px-6 lg:px-8"
    >
      {/* <div className="absolute inset-0 bg-black opacity-30"></div> */}

      <div className="relative z-10 max-w-md w-full rounded-xl shadow-lg overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${formBackgroundImageUrl})` }}
        ></div>
        <div className="relative p-10 bg-white bg-opacity-80 space-y-8">
          <div>
            <h2 className="mt-6 text-center text-3xl font-extrabold text-black-900">
              {isLogin ? 'Log in to your account' : 'Create an account'}
            </h2>
            <p className="mt-2 text-center text-sm text-gray-600">
              {isLogin ? 'New to AK Collection?' : 'Already have an account?'}
            </p>
          </div>
          <form className="mt-8 space-y-6" onSubmit={handleAuth}>
            {!isLogin && (
              <>
                <div>
                  <label htmlFor="username" className="sr-only">Username</label>
                  <input
                    id="username"
                    name="username"
                    type="text"
                    autoComplete="username"
                    required
                    className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-purple-500 focus:border-purple-500 focus:z-10 sm:text-sm"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  />
                </div>
                <div>
                  <label htmlFor="address" className="sr-only">Address</label>
                  <input
                    id="address"
                    name="address"
                    type="text"
                    autoComplete="street-address"
                    required
                    className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-purple-500 focus:border-purple-500 focus:z-10 sm:text-sm"
                    placeholder="Address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                  />
                </div>
                <div>
                  <label htmlFor="phone-number" className="sr-only">Phone Number</label>
                  <input
                    id="phone-number"
                    name="phone-number"
                    type="tel"
                    autoComplete="tel"
                    required
                    className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-purple-500 focus:border-purple-500 focus:z-10 sm:text-sm"
                    placeholder="Phone Number"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                  />
                </div>
              </>
            )}
            <div>
              <label htmlFor="email-address" className="sr-only">Email address</label>
              <input
                id="email-address"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-purple-500 focus:border-purple-500 focus:z-10 sm:text-sm"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="password" className="sr-only">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete={isLogin ? 'current-password' : 'new-password'}
                required
                className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-purple-500 focus:border-purple-500 focus:z-10 sm:text-sm"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            {!isLogin && ( 
              <>
                <div>
                  <label htmlFor="confirm-password" className="sr-only">Confirm Password</label>
                  <input
                    id="confirm-password"
                    name="confirm-password"
                    type="password"
                    autoComplete="new-password"
                    required
                    className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-purple-500 focus:border-purple-500 focus:z-10 sm:text-sm"
                    placeholder="Confirm Password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                </div>
                <div>
                  <label htmlFor="photo-upload" className="block text-sm font-medium text-gray-700 mb-1">
                    Upload Photo (Optional)
                  </label>
                  <input
                    id="photo-upload"
                    name="photo-upload"
                    type="file"
                    accept="image/*"
                    className="block w-full text-sm text-gray-900 border border-gray-300 rounded-lg cursor-pointer bg-gray-50 focus:outline-none focus:border-purple-500"
                    onChange={(e) => setPhotoFile(e.target.files[0])}
                  />
                  {photoFile && (
                    <p className="mt-2 text-sm text-gray-500">Selected file: {photoFile.name}</p>
                  )}
                </div>
              </>
            )}

            <div className="flex gap-4 mt-6"> 
              <button
                type="submit"
                className="group relative flex-1 flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
              >
                {isLogin ? 'Sign in' : 'Sign up'}
              </button>
              <button
                type="button" 
                onClick={handleCancel}
                className="flex-1 justify-center py-2 px-4 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-300"
              >
                Cancel
              </button>
            </div>
          </form>
          <div className="text-center mt-6 pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              className="font-medium text-purple-600 hover:text-purple-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
            >
              {isLogin ? 'Create a new account' : 'Log in to existing account'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
