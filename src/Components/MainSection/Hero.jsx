import React, { useEffect } from 'react';
import car6 from '../../assets/car6.jpg';
import firstimage from '../../assets/firstimage.jpg';

import { FaArrowRight } from "react-icons/fa"; 
import AOS from 'aos';
import 'aos/dist/aos.css';

function Hero({ theme }) {
  
 
  useEffect(() => {
    AOS.init({
      offset: 100,
      duration: 800,
      easing: "ease-in-sine",
      delay: 100,
    });
    AOS.refresh();
  }, []);

  return (
    <div className={`relative min-h-[650px] flex items-center overflow-hidden transition-colors duration-300 pt-20
        ${theme === "dark" ? "bg-gray-950 text-white" : "bg-gray-50 text-black"}`}>
      
     
      <div className={`absolute -top-20 -right-20 w-[500px] h-[500px] rounded-full blur-3xl opacity-30 z-0
        ${theme === 'dark' ? 'bg-orange-500/20' : 'bg-orange-400/30'}`}>
      </div>

      <div className='container mx-auto px-4 md:px-8 relative z-10'>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-12 items-center'>
          
          {/* --- Text Section --- */}
          <div className='order-2 md:order-1 flex flex-col gap-6 text-center md:text-left'>
            
            <p 
              data-aos="fade-up"
              className={`text-lg font-bold tracking-widest uppercase 
              ${theme === 'dark' ? 'text-orange-500' : 'text-orange-600'}`}>
              Premium Journey
            </p>
            
            <h1 
              data-aos="fade-up"
              data-aos-delay="300"
              className='text-5xl md:text-7xl font-bold font-serif leading-tight'>
              Effortless <br />
              <span className={theme === 'dark' ? 'text-orange-500' : 'text-orange-600'}>Car Rental</span>
            </h1>
            
            <p 
              data-aos="fade-up"
              data-aos-delay="500"
              className={`text-base md:text-lg max-w-lg mx-auto md:mx-0
              ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              Experience the ultimate freedom of the road. We provide the best and most affordable luxury cars in your area with instant booking.
            </p>
            
            <div 
              data-aos="fade-up"
              data-aos-delay="700"
              className='flex justify-center md:justify-start'>
              <button className={`flex items-center gap-2 px-8 py-3 rounded-full font-bold text-lg shadow-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl
                ${theme === 'dark' 
                  ? 'bg-orange-600 text-white hover:bg-orange-700' 
                  : 'bg-orange-600 text-white hover:bg-orange-700'}`}>
                Get Started 
                <FaArrowRight />
              </button>
            </div>
          </div>

          {/* --- Image Section --- */}
          <div className='order-1 md:order-2 relative'>
            {/* Image Container with fancy border radius */}
            <div 
              data-aos="zoom-in"
              data-aos-duration="1000"
              className='relative z-1'
            >
              <img 
                src={theme === "dark" ? car6 : firstimage} 
                alt="Luxury Car" 
                className='w-full max-w-lg mx-auto object-cover rounded-3xl shadow-2xl transform hover:scale-[1.02] transition-transform duration-500'
              />
            </div>

            {/* Floating Pattern/Element behind image */}
            {/* <div className={`absolute top-10 right-10 w-full h-full rounded-3xl border-2 z-0 translate-x-4 translate-y-4 hidden md:block
               ${theme === 'dark' ? 'border-gray-700' : 'border-orange-200'}`}>
            </div> */}
          </div>

        </div>
      </div>
    </div>
  );
}

export default Hero;

















// import React from 'react'
// import car6 from '../../assets/car6.jpg'
// import firstimage from '../../assets/firstimage.jpg'
// import { useState,useEffect } from 'react';
// import Navbar from '../Navbar';
// function Hero({theme,setTheme}) {
//   const [isMobile, setIsMobile] = useState(window.innerWidth < 640);

//   useEffect(() => {
//     const handleResize = () => setIsMobile(window.innerWidth < 640);
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   return (
    
//     <>
//    {/* <Navbar></Navbar> */}
//     <div className={` ${theme === "dark" ? "bg-black text-white" : "bg-gray text-black"} relative `}>
//     <div className=' container min-h-[600px] flex mx-auto py-10'>
//      <div className={`grid ${isMobile ? "grid-cols-1" : "sm:grid-cols-2"}  `}>
//          <div 
//          data-aos="zoom-in"
//          data-aos-duration="1500"
//          className='order-1 sm:order-2  '>
//          <img 
//          className='rounded-md bg-none '
//          src={theme === "dark" ? car6 : firstimage} 
         
//          alt="carImage" />
//         </div>

//         <div className='order-2 sm:order-1  sm:pr- place-items-center '>
//            <div className='flex gap-3 flex-col'>   
//              <p
//              data-aos="fade-up"
            
//              className='text-2xl text-amber-300'>Effortless</p>
//             <h1
//              data-aos="fade-up"
//              data-aos-delay="600"
//             className='text-5xl font-semibold font-serif'>Car Rental</h1>
//             <p 
//               data-aos="fade-up"
//              data-aos-delay="900"
//             className='inline-block'>We provide best and affordable cars in this area.</p>
//             <button
//               data-aos="fade-up"
//              data-aos-duration="1500"
//             className='border p-1  bg-amber-300 text-black rounded-md cursor-pointer hover:bg-white duration-500'
//             >
//             Get Started
//           </button>  
//            </div>
           
//         </div> 
          
//         </div>
//     </div>
//     </div>
//      </>
//   )
// }

// export default Hero
