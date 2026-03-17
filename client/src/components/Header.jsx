import React, { useState, useEffect, useRef, useCallback, useContext } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import logo from '../assets/image/LogoSPCar.png';
import hexa from '../moduleCSS/styleImg.module.css'
import { Context } from './Context.jsx';
import Profile from './profile/Profile.jsx';
import { Link } from 'react-router-dom';
import carIcon from "../assets/image/icon_car_login.png";
import { useLocation } from 'react-router-dom'

export default function Header() {
  const location = useLocation()
  const [hiddens, setHiddens] = useState("flex")
  const [opacitys, setOpacitys] = useState("opacity-100")
  const { isData, showProfile, setShowProfile, updateProfile } = useContext(Context);
  const menuRefs = useRef([]);
  const borderRef = useRef(null);

  useEffect(() => {

    const index = compoHeaders.findIndex((item) => {
      const path = item === "home"
        ? "/super-car-k"
        : `/super-car-k/${item}`;
      return location.pathname === path;
    });

    const el = menuRefs.current[index];

    if (el && borderRef.current) {

      const { offsetLeft, offsetWidth } = el;

      gsap.to(borderRef.current, {
        x: offsetLeft,
        width: offsetWidth,
        duration: 0.35,
        ease: "power3.out"
      });

    }

  }, [location.pathname]);
  // Header
  const compoHeaders = ["home", "about", "contact", "store"];
  function capitalize(str) {
    if (!str) return str;
    return str.charAt(0).toUpperCase() + str.slice(1);
  }
  // const listHeader = compoHeaders.map((compoHeader, i) => <a key={i} className={`${hiddens} w-20 flex items-center ${opacitys}`} href={`/super-car-k/${compoHeader === "home" ? "" : compoHeader}`}> <li className="font-mon text-xl w-full text-center" >{capitalize(compoHeader)}</li></a>)
  // Header

  // Move Header
  const [isHeader, setIsHeader] = useState(false);
  const [offsetHeader, setOffsetHeader] = useState({ x: 0, y: 0 });
  const headerRef = useRef(null);

  const handleMouseDown = useCallback((e) => {
    if (e.button !== 0) return;
    setIsHeader(true);
    const startX = e.clientX - offsetHeader.x;
    const startY = e.clientY - offsetHeader.y;

    const handleMouseMove = (moveEvent) => {
      if (isHeader) {
        requestAnimationFrame(() => {
          setOffsetHeader({
            x: moveEvent.clientX - startX,
            y: moveEvent.clientY - startY,
          });
        });
      }
    };
    const handleMouseUp = () => {
      setIsHeader(false);
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  }, [isHeader, offsetHeader]);
  // Move Header

  // GSAP Width
  const [widths, setWidths] = useState("w-1/3")
  useGSAP(() => {
    gsap.to(headerRef.current, { duration: 1, width: widths, display: hiddens });
  }, [widths, hiddens])
  // GSAP Width

  // GSAP Search
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const searchRef = useRef(null);
  const loginRef = useRef(null);

  useGSAP(() => {

    if (isSearchOpen) {

      gsap.to(searchRef.current, {
        y: 5,
        opacity: 1,
        duration: 0.15,
        ease: "power3.out"
      });

      gsap.to(loginRef.current, {
        right: "25.5%",
        duration: 0.15,
        ease: "power3.out"
      });

    } else {

      gsap.to(searchRef.current, {
        y: -16,
        opacity: 0,
        duration: 0.15,
        ease: "power3.in"
      });

      gsap.to(loginRef.current, {
        right: "10rem",
        duration: 0.15,
        ease: "power3.out"
      });

    }

  }, [isSearchOpen]);

  return (
    <div className="relative">
      <div className={`z-50 fixed top-7 shadow-inner left-10 w-20 px-0.5 py-2 h-20 bg-[#171717] bg-opacity-80 flex items-center justify-center ${hexa.hexagon}`}>
        <img className=" w-24 h-24 " src={logo} alt="Logo" />
      </div>
      <div ref={headerRef} style={{ transform: `translate(${offsetHeader.x}px, ${offsetHeader.y}px)` }} className={`border-2 border-gray-300 border-opacity-80 truncate transition-all duration-700 ${widths} ease-in-out pr-2 select-none cursor-pointer bg-opacity fixed  h-11 ${hiddens} items-center z-50 text-black-300 font-semibold rounded-xl shadow-lg top-11 left-80`} onMouseDown={handleMouseDown}>
        <ul className="relative flex w-full justify-around">

          {compoHeaders.map((item, i) => {

            const path = item === "home"
              ? "/super-car-k"
              : `/super-car-k/${item}`;

            return (

              <Link
                key={i}
                to={path}
                ref={(el) => (menuRefs.current[i] = el)}
                className={`${hiddens} w-24 flex justify-center items-center ${opacitys}`}
              >

                <li className="font-mon text-xl w-full text-center py-1">
                  {capitalize(item)}
                </li>

              </Link>

            );

          })}
          <div
            ref={borderRef}
            className={`absolute top-0 left-0 h-full border-2 border-black rounded-sm pointer-events-none ${hiddens} ${opacitys}`}
          />
        </ul>
        <div className=" hover:scale-110 transition-all duration-300" onClick={() => { if (widths === "w-1/3") { setWidths("w-14"); setHiddens("hidden"); setOpacitys("opacity-0"); setOffsetHeader({ x: -327, y: 427 }) } else { setWidths("w-1/3"); setHiddens("flex"); setOpacitys("opacity-100"); setOffsetHeader({ x: 0, y: 0 }) } }}>
          <svg className="size-9 flex items-center justify-center" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
          </svg>
        </div>
      </div>
      {!isData?.email ?
        <Link ref={loginRef} to="/super-car-k/authen/login" className={`border-2 border-gray-300 border-opacity-80 z-50 group fixed text-black: font-mon top-11 hover:scale-110 cursor-pointer truncate transition-all px-2 duration-500 w-24 uppercase ease-in-out select-none pt-0.5 bg-opacity h-11 flex justify-center items-center text-black-300 font-semibold rounded-xl shadow-lg right-40`}>
          <div className=" absolute left-0 top-0 rounded-tl-xl rounded-bl-xl w-0 transition-all duration-700 group-hover:rounded-xl group-hover:w-full h-full bg-neutral-500 bg-opacity-50"></div>
          <img className='absolute -bottom-2 left-1 w-6 h-8 opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:translate-x-8' src={carIcon} alt="" />
          <p>login</p>
        </Link>

        :
        <div className="z-50 fixed text-stone-500 border-2 rounded-full border-gray-300 border-opacity-80 transition-all duration-400 right-10 top-10 hover:scale-110 cursor-pointer" onClick={() => setShowProfile(true)}>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-14 drop-shadow-xl">
            <path fillRule="evenodd" d="M18.685 19.097A9.723 9.723 0 0 0 21.75 12c0-5.385-4.365-9.75-9.75-9.75S2.25 6.615 2.25 12a9.723 9.723 0 0 0 3.065 7.097A9.716 9.716 0 0 0 12 21.75a9.716 9.716 0 0 0 6.685-2.653Zm-12.54-1.285A7.486 7.486 0 0 1 12 15a7.486 7.486 0 0 1 5.855 2.812A8.224 8.224 0 0 1 12 20.25a8.224 8.224 0 0 1-5.855-2.438ZM15.75 9a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" clipRule="evenodd" />
          </svg>
        </div>
      }

      <div ref={searchRef} className={`transition-all duration-500 ease-in-out fixed drop-shadow-2xl start-3/4 z-50 top-11 w-2/12 opacity-0 ${isSearchOpen ? "pointer-events-auto" : "pointer-events-none"}`}>
        <div className="relative">
          <input type="text" className="h-11 w-full pl-2 bg-transparent text-neutral-400 placeholder:text-neutral-400 text-lg drop-shadow-xl outline-none" placeholder="Enter the search to find" />
          <div className="absolute bg-slate-600 h-0.5 w-full z-50 top-9 shadow-lg"></div>
        </div>
      </div>
      <div className="z-50 fixed text-neutral-400 right-24 top-11 cursor-pointer border-2 rounded-full border-gray-300 border-opacity-80" onClick={() => setIsSearchOpen(!isSearchOpen)}>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-12 drop-shadow-xl hover:scale-110 transition-all duration-300">
          <path d="M8.25 10.875a2.625 2.625 0 1 1 5.25 0 2.625 2.625 0 0 1-5.25 0Z" />
          <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm-1.125 4.5a4.125 4.125 0 1 0 2.338 7.524l2.007 2.006a.75.75 0 1 0 1.06-1.06l-2.006-2.007a4.125 4.125 0 0 0-3.399-6.463Z" clipRule="evenodd" />
        </svg>

      </div>
      {showProfile &&
        <div className="absolute w-full h-full z-50">
          <Profile />
        </div>
      }
      {updateProfile &&
        <div className="absolute w-full h-full z-50">
          <Profile />
        </div>}
    </div>
  )
}
