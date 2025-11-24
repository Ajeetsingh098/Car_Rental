import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { IoSunny, IoMoon, IoMenu, IoClose } from "react-icons/io5";
import { FaCarSide } from "react-icons/fa";

function Navbar({ theme, setTheme, isLoggedIn, setIsLoggedIn}) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

   
    useEffect(() => {
        if (isMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [isMenuOpen]);

    const navLinks = [
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
        { name: "Service", path: "/service" },
    ];

    
    const linkStyles = ({ isActive }) =>
        `text-lg font-medium transition-all duration-200 relative group py-1
        ${isActive 
            ? (theme === "dark" ? "text-orange-500" : "text-orange-600") 
            : "hover:text-orange-500"}`;

    return (
        <>
            {/* --- Main Navbar --- */}
            <nav className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 shadow-sm font-serif
                ${theme === "dark" 
                    ? "bg-gray-950/90 text-white border-b border-gray-800" 
                    : "bg-white/90 text-gray-800 border-b border-gray-100"} 
                backdrop-blur-md`}
            >
                <div className="container mx-auto px-4 md:px-8 py-4">
                    <div className="flex justify-between items-center">
                        
                        {/* Logo */}
                        <Link to="/" className="flex items-center gap-2 group cursor-pointer z-50">
                            <FaCarSide className={`text-3xl transition-transform duration-300 group-hover:translate-x-1 ${theme === 'dark' ? 'text-orange-500' : 'text-orange-600'}`} />
                            <span className="text-2xl font-bold tracking-tighter">
                                Car<span className={`${theme === 'dark' ? 'text-orange-500' : 'text-orange-600'}`}>Rental</span>
                            </span>
                        </Link>

                       
                        <div className="hidden md:flex items-center gap-8">
                            <ul className="flex gap-8">
                                {navLinks.map((link) => (
                                    <li key={link.name}>
                                        <NavLink to={link.path} className={linkStyles}>
                                            {link.name}
                                           
                                            <span className={`absolute left-0 bottom-0 w-0 h-[2px] transition-all duration-300 group-hover:w-full
                                                ${theme === "dark" ? "bg-orange-500" : "bg-orange-600"}`}>
                                            </span>
                                        </NavLink>
                                    </li>
                                ))}
                            </ul>

                            
                            <div className="flex items-center gap-4">
                                <button onClick={() => setTheme(theme === "light" ? "dark" : "light")} 
                                    className="p-2 rounded-full transition-transform active:scale-90 hover:bg-gray-200/20 cursor-pointer">
                                    {theme === "dark" ? <IoSunny className="text-2xl text-yellow-400 animate-spin-slow cursor-pointer" /> : <IoMoon className="text-2xl text-gray-600" />}
                                </button>
                               
                                {isLoggedIn ? (
                                    <button
                                        onClick={() => {
                                            localStorage.removeItem("isLoggedIn");
                                            setIsLoggedIn(false);
                                        }}
                                        className="px-6 py-2 rounded-full font-semibold transition-all duration-300 shadow-lg bg-red-600 hover:bg-red-700 text-white cursor-pointer"
                                    >
                                        Logout
                                    </button>
                                ) : (
                                    <Link to="/login">
                                        <button className="px-6 py-2 rounded-full font-semibold transition-all duration-300 shadow-lg bg-orange-600 hover:bg-orange-700 text-white cursor-pointer">
                                            Login
                                        </button>
                                    </Link>
                                )}
                            </div>
                        </div>

                    
                        <div className="md:hidden flex items-center gap-4 z-50 cursor-pointe">
                            <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
                                {theme === "dark" ? <IoSunny className="text-2xl text-yellow-400 cursor-pointer" /> : <IoMoon className="text-2xl text-gray-600 cursor-pointer" />}
                            </button>
                          
                            <button onClick={() => setIsMenuOpen(true)} className="text-3xl focus:outline-none active:scale-90 transition-transform cursor-pointer">
                                <IoMenu />
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

           
            

            <div 
                className={`md:hidden fixed inset-0 bg-black/50 z-50 transition-opacity duration-300 backdrop-blur-sm
                ${isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
                onClick={() => setIsMenuOpen(false)}
            ></div>

            {/* 2. The Sliding Sidebar Drawer */}
            <div
                className={`md:hidden fixed top-0 left-0 h-full w-[50%] max-w-sm z-[60] shadow-2xl flex flex-col  px-6  transform transition-transform duration-300 ease-in-out
                    ${theme === "dark" ? "bg-gray-950 text-white border-r border-gray-800" : "bg-white text-black border-r border-gray-100"}
                    ${isMenuOpen ? "translate-x-0" : "-translate-x-full"}`}
            >
                <div className="flex justify-between items-center mb-5 ">
                    <span className="text-xl font-bold">Menu</span>
                    <button onClick={() => setIsMenuOpen(false)} className="text-3xl p-1 hover:bg-gray-200/20 rounded-full transition-colors active:scale-90 cursor-pointer">
                        <IoClose />
                    </button>
                </div>

               
                <ul className="flex flex-col gap-6">
                    {navLinks.map((link) => (
                        <li key={link.name}>
                        <NavLink
                            to={link.path}
                            onClick={() => setIsMenuOpen(false)}
                            className={({ isActive }) =>
                                `text-2xl font-medium block p-2 rounded-lg transition-colors
                                ${isActive 
                                    ? (theme === 'dark' ? "text-orange-500 bg-orange-500/10" : "text-orange-600 bg-orange-100") 
                                    : "hover:bg-gray-200/50"}`
                            }
                        >
                            {link.name}
                        </NavLink>
                        </li>
                    ))}
                </ul>
                
                {/* Mobile Login Button */}
                <div className="mt-auto mb-8 w-full">
                    {isLoggedIn ? (
                        <button
                            onClick={() => {
                                localStorage.removeItem("isLoggedIn");
                                setIsLoggedIn(false);
                                setIsMenuOpen(false);
                            }}
                            className="w-full px-6 py-3 rounded-xl font-bold text-xl bg-red-600 text-white active:scale-95 transition-transform cursor-pointer"
                        >
                            Logout
                        </button>
                    ) : (
                        <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                            <button className="w-full px-6 py-3 rounded-xl font-bold text-xl bg-orange-600 text-white active:scale-95 transition-transform cursor-pointer">
                                Login
                            </button>
                        </Link>
                    )}
                </div>
            </div>
        </>
    );
}

export default Navbar;









































