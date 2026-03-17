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
        {
          headers: {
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
        <div className="w-full max-w-md relative mx-auto flex flex-col justify-center px-8 py-6 z-10 bg-neutral-500 bg-opacity-40 shadow-lg rounded">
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
                className="mt-1 block w-full px-3 py-2 border border-white rounded-md shadow-sm focus:outline-none focus:ring-black focus:border-black sm:text-sm"
                value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-white">Password</label>
              <input type="password" id="password" placeholder="Enter your password"
                className="mt-1 block w-full px-3 py-2 border border-white rounded-md shadow-sm focus:outline-none focus:ring-black focus:border-black sm:text-sm"
                value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>

            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-white">Confirm Password</label>
              <input type="password" id="confirmPassword" placeholder="Confirm your password"
                className="mt-1 block w-full px-3 py-2 border border-white rounded-md shadow-sm focus:outline-none focus:ring-black focus:border-black sm:text-sm"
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
            <button className="w-full flex items-center justify-center gap-2 py-2 px-4 border-2 border-gray-300 rounded-md shadow-sm bg-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:border-blue-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black transition-all duration-300">
              <svg
                width="20"
                viewBox="0 0 512 512"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path fill="#FBBB00" d="M113.47 309.408L95.648 375.94l-65.139 1.378C11.042 341.211 0 299.9 0 256c0-42.451 10.324-82.483 28.624-117.732l57.992 10.632 25.404 57.644A152.16 152.16 0 0 0 103.821 256c0 18.792 3.404 36.797 9.649 53.408z" />
                <path fill="#518EF8" d="M507.527 208.176C510.467 223.662 512 239.655 512 256c0 18.328-1.927 36.206-5.598 53.451-12.462 58.683-45.025 109.925-90.134 146.187l-73.044-3.727-10.338-64.535c29.932-17.554 53.324-45.025 65.646-77.911H261.623V208.176h138.887z" />
                <path fill="#28B446" d="M416.253 455.624C372.396 490.901 316.666 512 256 512c-97.491 0-182.252-54.491-225.491-134.681l82.961-67.91c21.619 57.698 77.278 98.771 142.53 98.771 28.047 0 54.323-7.582 76.87-20.818z" />
                <path fill="#F14336" d="M419.404 58.936l-82.933 67.896C313.136 112.246 285.552 103.82 256 103.82c-66.729 0-123.429 42.957-143.965 102.724l-83.397-68.276C71.23 56.123 157.06 0 256 0c62.115 0 119.068 22.126 163.404 58.936z" />
              </svg>

              Google
            </button>
            <button className="w-full flex items-center justify-center gap-2 py-2 px-4 border-2 border-gray-300 rounded-md shadow-sm bg-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:border-blue-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black transition-all duration-300">
              <svg width="20" viewBox="0 0 16 16" fill="#518EF8">
                <path d="M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951z"></path>
              </svg>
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
