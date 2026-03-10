import React, { useState } from 'react';
import logo from '../../assets/image/LogoSPCar.png';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Link, useNavigate } from 'react-router-dom';

export default function Profile(){
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const navigate = useNavigate();
  const collectData = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setErrorMessage("Please fill in all required fields");
      handleError();
      setTimeout(() => {        
        setErrorMessage("");
      }, 2000);
      return;
    }
    try {
      const response = await axios.post(
        "http://localhost:5001/super-car-k/authen/login",
        {
          email: email,
          password: password
        },
        { headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          withCredentials: true
        }
      );

      if (response.status === 200) {
        setEmail("");
        setPassword("");
        setSuccessMessage(response.data.message);
        handleSuccess();
        setTimeout(() => {
          setSuccessMessage("");
          navigate('/super-car-k');
        }, 2000);
      }

    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "Login failed"
      );
      handleError();
      setTimeout(() => {
        setErrorMessage("");
      }, 2000);
    }
  };

  const handleSuccess = () => {
        toast.success("Login successful!", {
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
        toast.error("Error logging in!", {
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
    <div className={`relative flex items-center h-screen backdrop-blur-md`}>
        
      {/* Left section: Form */}
      <div className="w-full max-w-md mx-auto flex flex-col justify-center px-8 py-6 z-10 bg-black bg-opacity-50 shadow-lg rounded">
        <div className="mb-8 flex items-center flex-col">
          <img src={logo} alt="Logo" className="h-24" />
          <h2 className="text-3xl tracking-wider font-bold text-white uppercase">Profile</h2>
          
        </div>
 {/* Hiển thị thông báo lỗi nếu có */}
        {errorMessage && <p className="text-red-500 text-center text-sm absolute top-48 left-1/2 transform -translate-x-1/2 w-full" >{errorMessage}</p>}
        {successMessage && <p className="text-green-500 text-sm text-center absolute top-48 left-1/2 transform -translate-x-1/2 w-full" >{successMessage}</p>}
        <form className="space-y-6" onSubmit={collectData}>
          <div>
            <label htmlFor="fullname" className="block text-sm font-medium text-white">Fullname</label>
            <input type="text" id="fullname" placeholder="Enter your fullname" 
              className="mt-1 block w-full px-3 py-2 border border-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" 
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-white">Email</label>
            <input type="email" id="email" placeholder="Enter your email" 
              className="mt-1 block w-full px-3 py-2 border border-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" 
            />
          </div>

          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-white">Phone</label>
            <input type="text" id="phone" placeholder="Enter your phone" 
              className="mt-1 block w-full px-3 py-2 border border-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" 
            />
          </div>

          <div>
            <label htmlFor="address" className="block text-sm font-medium text-white">Address</label>
            <input type="text" id="address" placeholder="Enter your address" 
              className="mt-1 block w-full px-3 py-2 border border-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" 
            />
          </div>

         

          <button type="submit" className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
            Submit
          </button>
        </form>

        <div className="mt-6 text-center relative flex flex-col items-center">
        <div className="absolute top-1/2 w-1/3 right-0 h-px bg-gray-300 z-0"></div>
        <img src={logo} alt="Logo" className="h-16" />
            <div className="absolute top-1/2 left-0 w-1/3 h-px bg-gray-300 z-0"></div>
        </div>

  
      </div>

      {/* Right section: Image */}
     
      
    
    </div>
    </>
  );
}


