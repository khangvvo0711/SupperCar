import React, { useState, useContext } from 'react';
import logo from '../../assets/image/LogoSPCar.png';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Link, useNavigate } from 'react-router-dom';
import { Context } from '../Context.jsx';

export default function Profile() {
  const { setShowProfile, isData, setUpdateProfile, setIsData, showProfile, updateProfile } = useContext(Context);
  const [fullname, setFullname] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [update, setUpdate] = useState(false);
  const [statusLogout, setStatusLogout] = useState(false);
  const navigate = useNavigate();
  console.log(isData)
  const collectData = async (e) => {
    e.preventDefault();
    if (showProfile === false && (!fullname || !phone || !address)) {
      setErrorMessage("Please fill in all required fields");
      handleError();
      setTimeout(() => {
        setErrorMessage("");
      }, 2000);
      return;
    }
    if (showProfile === true && update === true && (!fullname && !phone && !address)) {
      setErrorMessage("Please update at least one field");
      handleError();
      setTimeout(() => {
        setErrorMessage("");
      }, 2000);
      return;
    }
    if (fullname === isData?.fullname && phone === isData?.phone && address === isData?.address) {
      setErrorMessage("No changes detected");
      handleError();
      setTimeout(() => {
        setErrorMessage("");
      }, 2000);
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:5001/super-car-k/update-profile",
        {
          email: isData?.email,
          fullname: fullname || isData?.fullname,
          phone: phone || isData?.phone,
          address: address || isData?.address
        },
        {
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          withCredentials: true
        }
      );

      if (response.status === 200) {
        setIsData({
          ...isData,
          fullname: fullname || isData?.fullname,
          phone: phone || isData?.phone,
          address: address || isData?.address
        })
        setUpdateProfile(false);
        setSuccessMessage(response.data.message);
        handleSuccess();
        setUpdate(false)
        setTimeout(() => {
          setSuccessMessage("");
          navigate('/super-car-k');
        }, 2000);
      }

    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "Update failed"
      );
      handleError();
      setTimeout(() => {
        setErrorMessage("");
      }, 2000);
    }
  };

  const handleSuccess = () => {
    toast.success("Profile updated successfully!", {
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
    toast.error("Error updating profile!", {
      position: "top-right",
      autoClose: 1500,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
    });
  };
  const logout = () => {
    axios.get("http://localhost:5001/super-car-k/logout", 
      {
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          withCredentials: true
        }
    );
    setIsData(null);
    navigate('/super-car-k/authen/login');
  };
  return (
    <>
      <ToastContainer />
      <div onClick={() => setShowProfile(false)} className={`relative flex items-center h-screen backdrop-blur-md`}>

        {/* Left section: Form */}
        {showProfile && statusLogout === false || updateProfile ? (
          <div onClick={(e) => e.stopPropagation()} className="select-none w-full max-w-md mx-auto flex flex-col justify-center px-8 py-6 z-10 bg-black bg-opacity-50 shadow-lg rounded">
            <div className="mb-8 flex items-center flex-col">
              <img src={logo} alt="Logo" className="h-24" />
              <h2 className="text-3xl tracking-wider font-bold text-white uppercase">Profile</h2>

            </div>
            {/* Hiển thị thông báo lỗi nếu có */}
            {errorMessage && <p className="text-red-500 text-center text-sm absolute top-56 left-1/2 transform -translate-x-1/2 w-full" >{errorMessage}</p>}
            {successMessage && <p className="text-green-500 text-sm text-center absolute top-56 left-1/2 transform -translate-x-1/2 w-full" >{successMessage}</p>}
            <form className="space-y-6" onSubmit={collectData}>

              {showProfile ? update ? (
                <div>
                  <label htmlFor="fullname" className="block text-sm font-medium text-white">Fullname</label>
                  <input type="text" id="fullname" placeholder={isData?.fullname || ""}
                    className="mt-1 block w-full px-3 py-2 border border-white rounded-md shadow-sm focus:outline-none focus:ring-offset-black focus:border-black sm:text-sm"
                    value={fullname || isData?.fullname || ""} onChange={(e) => setFullname(e.target.value)} />
                </div>
              ) : (
                <div>
                  <label htmlFor="fullname" className="block text-sm font-medium text-white">Fullname</label>
                  <input type="text" id="fullname" placeholder="Enter your fullname"
                    className="mt-1 block w-full px-3 py-2 border border-white rounded-md shadow-sm select-none outline-none cursor-default sm:text-sm"
                    value={isData?.fullname || ""} readOnly />
                </div>
              ) : <div>
                <label htmlFor="fullname" className="block text-sm font-medium text-white">Fullname</label>
                <input type="text" id="fullname" placeholder="Enter your fullname"
                  className="mt-1 block w-full px-3 py-2 border border-white rounded-md shadow-sm focus:outline-none focus:ring-offset-black focus:border-black sm:text-sm"
                  value={fullname} onChange={(e) => setFullname(e.target.value)} />
              </div>}

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-white">Email</label>
                <input type="email" id="email" placeholder="Enter your email"
                  className="mt-1 block w-full px-3 py-2 border border-white rounded-md shadow-sm select-none outline-none cursor-default sm:text-sm"
                  value={isData?.email || ""} readOnly
                />
              </div>

              {showProfile ? update ? (
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-white">Phone</label>
                  <input type="text" id="phone" placeholder={isData?.phone || ""}
                    className="mt-1 block w-full px-3 py-2 border border-white rounded-md shadow-sm focus:outline-none focus:ring-offset-black focus:border-black sm:text-sm"
                    value={phone || isData?.phone || ""} onChange={(e) => setPhone(e.target.value)} />
                </div>
              ) : (
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-white">Phone</label>
                  <input type="text" id="phone" placeholder="Enter your phone"
                    className="mt-1 block w-full px-3 py-2 border border-white rounded-md shadow-sm select-none outline-none cursor-default sm:text-sm"
                    value={isData?.phone || ""} readOnly />
                </div>
              ) :
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-white">Phone</label>
                  <input type="text" id="phone" placeholder="Enter your phone"
                    className="mt-1 block w-full px-3 py-2 border border-white rounded-md shadow-sm focus:outline-none focus:ring-offset-black focus:border-black sm:text-sm"
                    value={phone} onChange={(e) => setPhone(e.target.value)} />
                </div>}

              {showProfile ? update ? (
                <div>
                  <label htmlFor="address" className="block text-sm font-medium text-white">Address</label>

                  <input type="text" id="address" placeholder={isData?.address || ""}
                    className="mt-1 block w-full px-3 py-2 border border-white rounded-md shadow-sm focus:outline-none focus:ring-offset-black focus:border-black sm:text-sm"
                    value={address || isData?.address || ""} onChange={(e) => setAddress(e.target.value)} />
                </div>
              ) : (
                <div>
                  <label htmlFor="address" className="block text-sm font-medium text-white">Address</label>

                  <input type="text" id="address" placeholder="Enter your address"
                    className="mt-1 block w-full px-3 py-2 border border-white rounded-md shadow-sm select-none outline-none cursor-default sm:text-sm"
                    value={isData?.address || ""} readOnly />
                </div>
              ) : <div>
                <label htmlFor="address" className="block text-sm font-medium text-white">Address</label>

                <input type="text" id="address" placeholder="Enter your address"
                  className="mt-1 block w-full px-3 py-2 border border-white rounded-md shadow-sm focus:outline-none focus:ring-offset-black focus:border-black sm:text-sm"
                  value={address} onChange={(e) => setAddress(e.target.value)} />
              </div>}



              {updateProfile && (
                <>
                  <div className="text-center">
                    <p className="text-red-500">Please update your profile information.</p>
                  </div>
                  <button type="submit" className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-[#171717] hover:bg-[#292929] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black focus:border-black trainsition-colors duration-300">
                    Submit
                  </button>
                </>
              )}

              {showProfile ? update ? (
                <button type="submit" className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-[#171717] hover:bg-[#292929] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black focus:border-black trainsition-colors duration-300">
                  Submit
                </button>
              ) : (
                <div onClick={() => setUpdate(true)} className="cursor-pointer select-none w-full flex justify-center py-2.5 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-[#171717] hover:bg-[#292929] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black focus:border-black trainsition-colors duration-300 ">
                  Update Profile
                </div>
              ) : null}
              {
                updateProfile === false ?
                  showProfile && statusLogout === false && update === false ?
                    <div onClick={() => setStatusLogout(true)} className="cursor-pointer select-none w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black focus:border-black trainsition-colors duration-300 ">
                      Log Out
                    </div>
                    : <div onClick={() => setUpdate(false)} className="cursor-pointer select-none w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black focus:border-black trainsition-colors duration-300 ">
                      Back
                    </div>
                  : null}

            </form>

            <div className="mt-6 text-center relative flex flex-col items-center">
              <div className="absolute top-1/2 w-1/3 right-0 h-px bg-gray-300 z-0"></div>
              <img src={logo} alt="Logo" className="h-16" />
              <div className="absolute top-1/2 left-0 w-1/3 h-px bg-gray-300 z-0"></div>
            </div>


          </div>
        ) : null}
        {showProfile && statusLogout === true && (

          <div onClick={(e) => e.stopPropagation()} className={`relative flex items-center justify-center h-screen w-screen select-none`}>
            {/* Left section: Form */}
            <div className="w-full max-w-md mx-auto flex flex-col justify-center px-8 z-10 bg-opacity-50 shadow-lg rounded">
              <div className="mb-2 flex items-center flex-col">
                <img src={logo} alt="Logo" className="h-24" />
                <h2 className="text-3xl tracking-wider font-bold text-white uppercase">Log Out</h2>


              </div>
              <p className="mt-2 text-md text-center text-white w-full">
                Are you sure want to log out?
              </p>
              <div className="mt-4 mb-2 grid grid-cols-2 gap-3">
                <button className="w-full flex justify-center py-2 px-4 border border-red-400 rounded-md shadow-sm bg-red-600 text-sm font-medium text-gray-800 hover:bg-red-500 hover:border-red-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors duration-300 " onClick={logout}>
                  Yes
                </button>
                <button className="w-full flex justify-center py-2 px-4 border border-gray-200 rounded-md shadow-sm bg-gray-300 text-sm font-medium text-gray-700 hover:bg-gray-200 hover:border-gray-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-colors duration-300 " onClick={() => setStatusLogout(false)}>
                  No
                </button>
              </div>
              <div className="mb-1 text-center relative flex flex-col items-center">
                <div className="absolute top-1/2 w-1/3 right-0 h-px bg-gray-300 z-0"></div>
                <img src={logo} alt="Logo" className="h-16" />
                <div className="absolute top-1/2 left-0 w-1/3 h-px bg-gray-300 z-0"></div>
              </div>
            </div>

          </div>

        )}
      </div>
    </>
  );
}


