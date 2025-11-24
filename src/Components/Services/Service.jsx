
import React from 'react';
import { Link } from 'react-router-dom';

// ⭐ React Icons (FontAwesome)
import { 
  FaRupeeSign, 
  FaShieldAlt, 
  FaTachometerAlt, 
  FaArrowRight 
} from "react-icons/fa";

function Service({ theme }) {

  const skillsdata = [
    {
      name: "Best Price",
      icon: <FaRupeeSign className="w-full h-full" />,
      desc: 'Enjoy affordable self-drive car hire with flexible plans and online booking. No hidden fees. Cancel or change most bookings for free up to 48 hours before pick-up.',
      delay: "0"
    },
    {
      name: "Fast And Safe",
      icon: <FaShieldAlt className="w-full h-full" />,
      desc: 'Every vehicle in our fleet is regularly maintained and inspected to ensure a safe and comfortable ride. Know exactly what you are paying for with complete transparency.',
      delay: "200"
    },
    {
      name: "Experienced Drive",
      icon: <FaTachometerAlt className="w-full h-full" />,
      desc: 'We deliver world-class driving experiences at more than 40 epic driving destinations nationwide. Experience the thrill of the road with our premium fleet.',
      delay: "400"
    },
  ];

  return (
    <div className={`py-20 transition-colors duration-300 
      ${theme === "dark" ? "bg-gray-950 text-white" : "bg-gray-50 text-black"}`}>

      <div className='container mx-auto px-4'>

        {/* Header */}
        <div className='text-center mb-16 max-w-3xl mx-auto' data-aos="fade-up">
          <p className='text-orange-500 font-bold tracking-widest uppercase mb-2'>Why Choose Us</p>
          <h1 className='text-3xl md:text-5xl font-bold font-serif mb-4'>
            We Offer The Best Experience
          </h1>
          <p className={`text-sm md:text-base 
            ${theme === "dark" ? "text-gray-400" : "text-gray-600"}`}>
            From affordable rates to premium safety features, we ensure your journey is smooth, safe, and memorable.
          </p>
          <br></br>
        </div>

        {/* Cards Grid */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
          {skillsdata.map((skill) => (
            <div 
              key={skill.name}
              data-aos="fade-up"
              data-aos-delay={skill.delay}
              className={`group relative p-8 rounded-2xl transition-all duration-300 border hover:-translate-y-2 hover:shadow-2xl
                ${theme === "dark" 
                  ? "bg-gray-900 border-gray-800 hover:border-orange-500/30" 
                  : "bg-white border-gray-100 hover:border-orange-100"}`}
            >
              
              {/* Icon */}
              <div className={`w-16 h-16 mb-6 rounded-2xl flex items-center justify-center p-4 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3
                ${theme === "dark" 
                  ? "bg-gray-800 text-orange-500 group-hover:bg-orange-500 group-hover:text-white" 
                  : "bg-orange-50 text-orange-600 group-hover:bg-orange-600 group-hover:text-white"}`}>
                {skill.icon}
              </div>

              {/* Title */}
              <h2 className='text-2xl font-bold font-serif mb-3 group-hover:text-orange-500 transition-colors'>
                {skill.name}
              </h2>

              {/* Description */}
              <p className={`mb-6 leading-relaxed text-sm 
                ${theme === "dark" ? "text-gray-400" : "text-gray-600"}`}>
                {skill.desc}
              </p>

              {/* Learn More */}
              <Link 
                to="#" 
                className={`inline-flex items-center gap-2 font-semibold transition-colors group/link
                  ${theme === "dark" 
                    ? "text-orange-400 hover:text-orange-300" 
                    : "text-orange-600 hover:text-orange-700"}`}
              >
                Learn More 
                <FaArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
              </Link>

            </div>
          ))}
        </div>

      </div>
    </div>
  )
}

export default Service;











// import React from 'react'
// import { Link } from 'react-router-dom'
// import { FaIndianRupeeSign } from "react-icons/fa6";
// import { AiFillSafetyCertificate } from "react-icons/ai";
// import { PiCertificateFill } from "react-icons/pi";
// import { useState,useEffect } from 'react';
// function Service({theme}) {

//  const [isMobile, setIsMobile] = useState(window.innerWidth < 640);

//   useEffect(() => {
//     const handleResize = () => setIsMobile(window.innerWidth < 640);
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);


//    const skillsdata=[
//     {
//         name:"Best Price",
//         icon:(
//           <FaIndianRupeeSign
//           className='text-5xl text-amber-300 group hover:bg-black cursor-pointer'
//           />
//         ),
       
//         desc:'Enjoy affordable self-drive car hire with flexible plans and online booking. No hidden fees. Cancel or change most bookings for free up to 48 hours before pick-up.',
       
//     },
//      {
//         name:"Fast And Safe",
//         icon:(
//           <AiFillSafetyCertificate
//           className='text-5xl text-amber-300 group hover:bg-black cursor-pointer'
//           />
//         ),
       
//         desc:' Every vehicle in our fleet is regularly maintained and inspected to ensure a safe and comfortable ride.Know exactly what you are paying.'
        
//     },
//      {
//         name:"Experiance Drive",
//         icon:(
//           <PiCertificateFill
//           className='text-5xl text-amber-300 group hover:bg-black cursor-pointer'
//           />
//         ),
       
//         desc:'We deliver world-class driving experiences at more than 40 epic driving destinations nationwide.'
        
//     },



//    ]
//   return (
//     <div className={`pb-5 ${theme === "dark" ? "bg-black  text-white" : " bg-white text-black"} sm:grid  sm:min-h-[600px] sm:place-items-center `}>
//       <div className='container w-full mx-auto flex flex-col  '>
//         <div className='p-5'>
//           <h1
//           className='text-3xl font-semibold font-serif sm:text-4xl text-center'
//           >Why Choose Us</h1>
//         </div>

//         <div 
//         className={`grid ${isMobile ? "grid-cols-1" : "sm:grid-cols-2"}  md:grid-cols-3 gap-5 place-items-center   max-w-6xl `}
//         >
      
//           {
//             skillsdata.map((skill)=>(
//             <div 

//             key={skill.name}
//             className='card  flex flex-col gap-5 p-3 text-center   bg-[#282828]  text-white hover:bg-amber-200 hover:text-black  rounded-md shadow-lg w-72 hover:scale-105 transition-transform duration-300'
           
//             >
//             <div 
//             className='grid place-items-center'
//             >{skill.icon}</div>
//              <h1 
//              className=' text-2xl font-semibold font-serif'
//              >{skill.name}</h1>
//              <p>{skill.desc}</p>
//              <Link 
//              to="#"
//              className='text-amber-300 hover:text-black'
//              > Learn More  </Link>
//            </div>


//             ))
//           }
//         </div>
//       </div>
//     </div>
//   )
// }

// export default Service
