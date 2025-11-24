import React from 'react'
import { FaInstagram, FaLinkedin, FaLocationArrow, FaMobileButton, FaWhatsapp } from 'react-icons/fa6'
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import playstore from '../../assets/playstore.png'
import apple from '../../assets/apple.jpg'
function Footer({ theme }) {
    const [isMobile, setIsMobile] = useState(window.innerWidth < 640);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 640);
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (
        <div className={` ${theme === "dark" ? "bg-black  text-white" : " bg-gray-100 text-black"}`}>
            <div className='w-full px-5 py-5 font-serif'>
                <div className={`grid ${isMobile ? "grid-cols-2" : "sm:grid-cols-3"} justify-center gap-2`}>
                    {/* car rental section */}
                    <div className='flex flex-col gap-1'>
                        <h1
                            className='sm:text-2xl text-xl font-bold '
                        >Car Rental</h1>
                        

                        <div className='flex justify-start  gap-2'>
                            <FaLocationArrow></FaLocationArrow>
                            <p>Bareily,Uttar Pradesh, India</p>
                        </div>
                        <div className='flex gap-2'>
                            <FaMobileButton
                            ></FaMobileButton>
                            <p>+91 9109806709</p>
                        </div>
                        <div className='flex justify-start gap-2'>
                            <a href='https://www.instagram.com/?hl=en'>
                                <FaInstagram
                                    className='text-3xl text-amber-600'
                                ></FaInstagram>
                            </a>
                            <a href='https://www.whatsapp.com/?lang=en'>
                                <FaWhatsapp
                                    className='text-3xl text-green-500'
                                ></FaWhatsapp>
                            </a>
                            <a href='https://www.linkedin.com'>
                                <FaLinkedin
                                    className='text-3xl text-blue-400'
                                ></FaLinkedin>
                            </a>
                        </div>


                    </div>
                    {/* link section */}
                    <div className='flex flex-col gap-1 '>
                        <h1
                            className=' sm:text-2xl text-xl font-bold'
                        >Important Link</h1>
                        <div className='flex cursor-pointer '>
                            <ul className='flex flex-col gap-1'>
                                <li>

                                    <Link
                                        to="/"
                                        className='hover:text-blue-600 '
                                    >
                                        Home
                                    </Link>
                                </li>
                                <li>

                                    <Link
                                        to="/about"
                                        className='hover:text-blue-600 '
                                    >
                                        About
                                    </Link>
                                </li>
                                <li>

                                    <Link
                                        to="/contact"
                                        className='hover:text-blue-600 '
                                    >
                                        Bookings
                                    </Link>
                                </li>

                                {/* <li>


                                    <Link
                                        to="/contact"
                                        className='hover:text-blue-600 '
                                    >
                                        Blog
                                    </Link>
                                </li> */}

                            </ul>
                        </div>

                    </div>
                    {/* appstore section */}
                    <div className='flex flex-col gap-3'>
                        <h1 className='sm:text-2xl text-xl font-bold'>Get Started With Our App</h1>
                         <p>Download our app for better experiance.</p>
                    <div className='flex gap-3 mt-2'>
                        <a
                        href="https://play.google.com/store/apps/details?id=com.selfdrive&hl=en"
                        >
                         <img 
                        
                        src={playstore} alt="Play Store" className='w-28 cursor-pointer' />
                        </a>
                       
                       
                    </div>
                    </div>
                   
                </div>

            </div>
        </div>
    )
}

export default Footer
