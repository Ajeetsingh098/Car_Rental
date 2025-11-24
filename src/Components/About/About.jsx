
import React from 'react';
import car8 from '../../assets/car8.png';
import { FaArrowRight, FaCheckCircle } from "react-icons/fa";  

function About({ theme }) {

  

  return (
    <div className={`relative py-20 transition-colors duration-300 overflow-hidden
      ${theme === "dark" ? "bg-zinc-900 text-white" : "bg-slate-50 text-black"}`}>

      <div className={`absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none
        ${theme === "dark" ? "bg-gradient-to-l from-orange-900" : "bg-gradient-to-l from-orange-100"}`} 
      />

      <div className='container mx-auto px-4 sm:px-10'>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-12 items-center min-h-[500px]'>

          {/* LEFT SIDE IMAGE */}
          <div 
            data-aos="slide-right" 
            data-aos-duration="1000"
            className='relative order-2 md:order-1 flex justify-center'
          >
            <div className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[400px] md:h-[400px] rounded-full z-0
              `}>
            </div>
            
            <img
              src={car8}
              alt="About Car"
              className='relative z-10 w-full max-w-md drop-shadow-2xl transform hover:scale-105 transition-transform duration-500'
            />
          </div>

          {/* RIGHT SIDE CONTENT */}
          <div className='order-1 md:order-2 flex flex-col gap-6 z-10'>
            
            <div data-aos="fade-up">
                <p className='text-orange-500 font-bold tracking-widest uppercase mb-2'>About Us</p>
                <h1 className='text-4xl md:text-5xl font-bold font-serif leading-tight'>
                    Your Trusted Partner <br />
                    <span className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>In Travel</span>
                </h1>
            </div>

            <p 
              data-aos="fade-up" 
              data-aos-delay="200"
              className={`text-base md:text-lg leading-relaxed ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}
            >
              We believe in providing reliable and affordable transportation to make your travels seamless. Founded in 2023, Car Rental began with a single car and a big vision.
            </p>

            <p 
              data-aos="fade-up" 
              data-aos-delay="400"
              className={`text-base md:text-lg leading-relaxed ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}
            >
              Over the years, we've grown to become a leading choice for car rentals in Bareilly. From our first Maruti car to expanding to 10 locations, our commitment to customer satisfaction remains unwavering.
            </p>

            {/* FEATURES */}
            <div className="flex flex-col sm:flex-row gap-4 mt-2" data-aos="fade-up" data-aos-delay="600">
                <div className="flex items-center gap-2">
                    <FaCheckCircle className="text-orange-500 w-5 h-5" /> <span>Reliable Vehicles</span>
                </div>
                <div className="flex items-center gap-2">
                    <FaCheckCircle className="text-orange-500 w-5 h-5" /> <span>Affordable Rates</span>
                </div>
            </div>

            {/* BUTTON */}
            <div className='mt-4' data-aos="fade-up" data-aos-delay="800">
                <button className='group flex items-center gap-2 bg-orange-600 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:bg-orange-700 transition-all duration-300 transform hover:-translate-y-1'>
                    Contact Us 
                    <FaArrowRight className="group-hover:translate-x-1 transition-transform w-5 h-5" />
                </button>
            </div>

          </div>

        </div>
      </div>
    </div>
  )
}

export default About;



















// import React from 'react'
// import car9 from '../../assets/car9.jpg'
// import car8 from '../../assets/car8.png'

// import { useState, useEffect } from 'react';
// function About({ theme }) {
//   const [isMobile, setIsMobile] = useState(window.innerWidth < 640);

//   useEffect(() => {
//     const handleResize = () => setIsMobile(window.innerWidth < 640);
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   return (

//     <div className={` ${theme === "dark" ? "bg-[#282828]  text-white" : " bg-slate-100 text-black"} relative `}>
//       <div className='w-full min-h-[700px] flex justify-center py-5 px-4 sm:px-10'>
//         <div className={`grid ${isMobile ? "grid-cols-1  " : "sm:grid-cols-2"}  gap-5 place-items-center `}>
//           <div
//             data-aos="slide-right"
//             data-aos-duration="1500"
//             className='order-2 sm:order-1 relative z-0 '>
//             <img
//               className=' max-h-[350px] relative z-0'
//               src={theme === "dark" ? car8 : car8}

//               alt="carImage" />
//           </div>

//           <div className='order-1 sm:order-2  sm:px-8 flex flex-col place-items-center gap-3 relative z-20'>

//             <p
//               data-aos="fade-up"

//               className='text-4xl font-semibold font-serif'>About Us</p>
//             <p

//               data-aos="fade-up"
//               // data-aos-delay="600"
//               className='max-w-[500px]'>We believe in providing reliable and affordable transportation to make your travels seamless. We aim to be your trusted partner for all your temporary vehicle needs, offering a seamless and enjoyable experience from booking to drop-off.</p>
//             <p
//               data-aos="fade-up"
//               // data-aos-delay="900"
//               className='max-w-[500px]'> Founded in 2023, Car Rental began with a single car and a big vision to expand our serives all over the india. Over the years, we've grown to become a leading choice for car rentals in bareilly, thanks to our unwavering commitment to customer satisfaction and our passion for reliable vehicles. We are proud of the milestones we've reached, like adding our first maruti car, expanding to our 10 location, and building a team of dedicated professionals who share our values.  </p>
//             <button
//               // data-aos="fade-up"
//               // data-aos-delay="1000"
//               className='border p-1 text-amber-400 rounded-md  z-10 relative hover:bg-amber-400 hover:text-black cursor-pointer transition duration-300'
//             >
//               Contact Us
//             </button>


//           </div>

//         </div>
//       </div>
//     </div>

//   )
// }

// export default About
