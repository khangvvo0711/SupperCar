import React, { useState, useEffect, createContext } from "react";
import axios from "axios";

const Context = createContext();

const ContextProvider = ({ children }) => {
  const [isData, setIsData] = useState(null);
  useEffect(() => {
  const fetchUser = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5001/super-car-k/authen/check-auth",
        
        { headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          withCredentials: true }
      );

      setIsData(res.data.user);

    } catch (error) {
      setIsData(null);
    }
  };

  fetchUser();
}, []);

  const [showProfile, setShowProfile] = useState(false);
  const [updateProfile, setUpdateProfile] = useState(false);
  useEffect(() => {
    if (!isData) return;
    if (isData?.phone === null || isData?.address === null || isData?.fullname === null) {
      setUpdateProfile(true);
    }

  }, [isData]);
  console.log(isData)
  console.log(updateProfile)
  return (
    <Context.Provider
      value={{
        isData,
        setIsData,
        showProfile,
        setShowProfile,
        updateProfile,
        setUpdateProfile
      }}
    >
      {children}
    </Context.Provider>
  );
};

export { Context, ContextProvider };
