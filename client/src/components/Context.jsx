import React, { useState, useEffect, createContext } from "react";
import { jwtDecode } from 'jwt-decode';
import Cookies from 'js-cookie';

const Context = createContext();

const ContextProvider = ({ children }) => {
  const [isData, setIsData] = useState(null);
  useEffect(() => {
  const token = Cookies.get('jwt');

    if (token) {
      const decodedToken = jwtDecode(token);
      setIsData(decodedToken);
    } else {
      setIsData(null);
    }
  }, []);

  
  return (
    <Context.Provider
      value={{
        isData,
        setIsData,
        
      }}
    >
      {children}
    </Context.Provider>
  );
};

export { Context, ContextProvider };
