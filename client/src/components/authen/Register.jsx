import React, { useState } from 'react';
import logo from '../../assets/image/LogoSPCar.png';
import video from '../../assets/video/VideoRegister.mp4';
import beforeBlack from '../../moduleCSS/before.module.css';
import afterBlack from '../../moduleCSS/after.module.css'
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Link, useNavigate } from 'react-router-dom';


export default function Register() {
const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const navigate = useNavigate();
  
  const collectData = async (e) => {
    e.preventDefault();
    if (!email || !password || !confirmPassword) {
      setErrorMessage("Please fill in all required fields");
      handleError();
      setTimeout(() => {       
        setErrorMessage("");
      }, 2000);
      return;
    }
    if (password !== confirmPassword) {
      setErrorMessage("Passwords do not match");
      handleError();
      setTimeout(() => {
        setErrorMessage("");
      }, 2000);
      return;
    }
    try {
      const response = await axios.post(
        "http://localhost:5001/super-car-k/authen/register",
        {
          email: email,
          password: password
        },
        { headers: {
            "Content-Type": "application/json"
          }
        }
      );

      if (response.status === 200) {
        setEmail("");
        setPassword("");
        setConfirmPassword("");
        setSuccessMessage(response.data.message);
        handleSuccess();
        setTimeout(() => {
          setSuccessMessage("");
          navigate('/super-car-k/authen/login');
        }, 2000);
 
      }

    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "Register failed"
      );
      handleError();
      setTimeout(() => {
        setErrorMessage("");
      }, 2000);
    }
  };

  const handleSuccess = () => {
        toast.success("Register successful!", {
            position: "top-right",
            autoClose: 1500,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
        });
    };
    const handleError = () => {
        toast.error("Error registering account!", {
            position: "top-right",
            autoClose: 1500,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
        });
    };

  return (
    <>
    <ToastContainer />
    <div className={`relative flex items-center h-screen ${beforeBlack.beforeBlackOverlay} ${afterBlack.afterBlackOverlay}`}>
      {/* Left section: Form */}
      <div className="w-full max-w-md relative mx-auto flex flex-col justify-center px-8 py-6 z-10 bg-opacity-50 shadow-lg rounded">
        <div className="mb-10 flex items-center flex-col">
          <img src={logo} alt="Logo" className="h-24" />
          <h2 className="text-3xl tracking-wider font-bold text-white uppercase">Register</h2>
          <p className="mt-2 text-sm text-white">
          Create a new account to connect with us.
          </p>
        </div>

        {/* Hiển thị thông báo lỗi nếu có */}
        {errorMessage && <p className="text-red-500 text-center text-sm absolute top-48 left-1/2 transform -translate-x-1/2 w-full" >{errorMessage}</p>}
        {successMessage && <p className="text-green-500 text-sm text-center absolute top-48 left-1/2 transform -translate-x-1/2 w-full" >{successMessage}</p>}

        <form className="space-y-6" onSubmit={collectData}>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-white">Email address</label>
            <input type="email" id="email" placeholder="Enter your email"
              className="mt-1 block w-full px-3 py-2 border border-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-white">Password</label>
            <input type="password" id="password" placeholder="Enter your password"
              className="mt-1 block w-full px-3 py-2 border border-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>

          <div>
            <label htmlFor="confirmPassword" className="block text-sm font-medium text-white">Confirm Password</label>
            <input type="password" id="confirmPassword" placeholder="Confirm your password"
              className="mt-1 block w-full px-3 py-2 border border-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
          </div>

          <button type="submit" className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-[#171717] hover:bg-[#292929] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black focus:border-black trainsition-colors duration-300">
            Submit
          </button>
        </form>
         <div className="flex items-center w-full mt-2">
            <div className="flex justify-center w-full">
              <p className='text-sm text-white'>
                Already have an account? <Link
                to="/super-car-k/authen/login"
                className="text-right text-indigo-400 font-medium hover:text-indigo-300 transition-colors duration-200"
              >
                Login Now
              </Link>
              </p>
              
            </div>
          </div>

        <div className="mt-5 text-center relative flex flex-col items-center">
          <div className="absolute top-1/2 w-1/3 right-0 h-px bg-gray-300 z-0"></div>
          <p className="text-sm text-gray-300 z-10 w-1/3">Or continue with</p>
          <div className="absolute top-1/2 left-0 w-1/3 h-px bg-gray-300 z-0"></div>
        </div>

        <div className="mt-4 mb-6 grid grid-cols-2 gap-3">
          <button className="w-full flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
            Google
          </button>
          <button className="w-full flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
            Facebook
          </button>
        </div>
      </div>

      {/* Right section: Video */}
      <video className={`absolute inset-0 object-cover w-full h-full`} src={video} autoPlay loop muted playsInline />
    </div>
    </>
  );
  
}
