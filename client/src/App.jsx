import { getToPathname } from '@remix-run/router'
import { useState, useEffect, useContext } from 'react'
import { Outlet } from 'react-router'
import Header from './components/Header.jsx'
import { useLocation } from 'react-router-dom'
import { ContextProvider } from './components/Context.jsx';
import Footer from './components/Footer.jsx'
function App() {
   const location = useLocation()
   const isAuthenPath = /^\/super-car-k\/authen\/.*/.test(location.pathname);
  return (  
    <ContextProvider>
      <div className="">
        {isAuthenPath ? null : <Header />}

        <Outlet />
        {/* <Home /> */}
      </div>
       <Footer />
    </ContextProvider>    
   
  )
}

export default App
