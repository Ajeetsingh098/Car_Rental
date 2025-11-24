import React from 'react';
import image1 from "../../assets/image1.jpg";
import image2 from "../../assets/image2.jpg";
import image3 from "../../assets/image3.jpg";

import { FaQuoteLeft, FaStar } from "react-icons/fa";  // ✅ Using React Icons

function Feedback({ theme }) {

  const Feedbackdata = [
    {
      name: 'Rahul Kumar',
      rating: 3,
      desc: "There's nothing you can do to check the status of the cancelation as there is no history of records for your subscription.",
      img: image1
    },
   
    {
      name: 'Ajeet Singh',
      rating: 5,
      desc: "This app is just awesome. Excellent on time delivery. I asked for a delivery 30 mins prior to my booking and got it delivered early.",
      img: image3
    },
    {
      name: 'Nitesh Thakur',
      rating: 4,
      desc: "My first experience was very satisfactory. Thanks for making our trip awesome. And yeah, there's no security deposit as well which is indeed another good thing.",
      img: image2
    },
   
  ];

  // ⭐ Render Star Ratings
  const renderStars = (count) => {
    return [...Array(5)].map((_, i) => (
      <FaStar
        key={i}
        size={16}
        className={i < count ? "text-yellow-400" : "text-gray-300"}
      />
    ));
  };

  return (
    <div className={`py-10 transition-colors duration-300 ${theme === "dark" ? "bg-gray-900 text-white" : "bg-gray-50 text-black"}`}>
      <div className='container mx-auto px-4'>

        {/* Header */}
        <div className='text-center mb-12 max-w-2xl mx-auto  '>
          <p className='text-orange-500 font-bold uppercase mb-2'>Testimonials</p>
          <h1 className='text-3xl md:text-5xl font-bold font-serif mb-4'>What Our Clients Say</h1>
          <p className={`text-sm md:text-base mb-4  ${theme === "dark" ? "text-gray-400" : "text-gray-600"}`}>
            Read honest reviews from our customers about their car rental experience with us.
          </p>
          <br></br>
        </div>

        {/* Cards */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto mt-5'>
          {Feedbackdata.map((data, index) => (
            <div
              key={data.name}
              className={`relative p-8 rounded-2xl shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl
                ${theme === "dark" ? "bg-gray-800 border border-gray-700" : "bg-white border border-gray-100"}`}
            >

              {/* Quote Icon */}
              <div className='absolute top-0 right-8 -translate-y-1/2 bg-orange-500 p-3 rounded-full shadow-lg'>
                <FaQuoteLeft className='text-white w-6 h-6' />
              </div>

              {/* Review Text */}
              <p className={`mb-8 italic leading-relaxed ${theme === "dark" ? "text-gray-300" : "text-gray-600"}`}>
                "{data.desc}"
              </p>

              {/* User Info */}
              <div className='flex items-center gap-4 border-t pt-6 border-gray-200/20'>
                <img
                  src={data.img}
                  alt={data.name}
                  className='w-14 h-14 rounded-full object-cover ring-4 ring-orange-500/20'
                />
                <div>
                  <h3 className='font-bold text-lg font-serif'>{data.name}</h3>
                  <div className='flex gap-1 mt-1'>
                    {renderStars(data.rating)}
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default Feedback;











// import React from 'react'
// import { Link } from 'react-router-dom'
// import { useState,useEffect } from 'react';
// import image1 from "../../assets/image1.jpg"
// import image2 from "../../assets/image2.jpg"
// import image3 from "../../assets/image3.jpg"
// function Feedback({theme}) {
//      const [isMobile, setIsMobile] = useState(window.innerWidth < 640);
    
//       useEffect(() => {
//         const handleResize = () => setIsMobile(window.innerWidth < 640);
//         window.addEventListener("resize", handleResize);
//         return () => window.removeEventListener("resize", handleResize);
//       }, []);
  
//     const Feedbackdata=[
//     {
//        name:'Ajeet Singh',
//        rating:"⭐⭐⭐⭐⭐",
//        desc:"This app is just awesome. Excellent on time delivery. I asked for a delivery 30 mins prior to my booking and got it delivered early. .",
//         image:(
//           <img 
//           className='rounded-full w-20 h-20'
//           src={image3} alt='image'></img>
//         ),
       
      
//     },
//      {
//         name:'Nitesh Thakur',
//        rating:"⭐⭐⭐⭐",
//        desc:"My first experience was very satisfactory. Thanks for making our trip awesome. And yeah, there's no security deposit as well which is indeed another good thing.",
//         image:(
//           <img 
//           className='rounded-full w-20 h-20'
//           src={image2} alt='image'></img>
//         ),
//     },
//      {
//         name:'Rahul ',
//        rating:"⭐⭐⭐",
//        desc:". There's nothing you can do to check the status of the cancelation as there is no history of records for your subscription.",
//         image:(
//           <img 
//           className='rounded-full w-20 h-20'
//           src={image1} alt='image'></img>
//         ),
//     },



//    ]
//   return (
//     <div className={`pb-5 ${theme === "dark" ? "bg-[#282828]   text-white" : " bg-white text-black"} sm:grid  sm:min-h-[600px] sm:place-items-center `}>
//       <div className='container w-full mx-auto flex flex-col  '>
//         <div className='p-5'>
//           <h1
//           className='text-3xl font-semibold font-serif sm:text-4xl text-center'
//           >What Our Clients Say About Us</h1>
//           <p
//           className='sm:px-44 text-center'
//           >You can take advice from here then take a ride with us. </p>
//         </div>

//         <div 
//         className={`grid ${isMobile ? "grid-cols-1" : "sm:grid-cols-2"}  md:grid-cols-3 gap-5 place-items-center   max-w-6xl  flex overflow-x-auto space-x-5 p-5 scrollbar-hide `}
//         >
      
//           {
//             Feedbackdata.map((data)=>(
//             <div 

//             key={data.name}
//             className={` ${ theme === "dark" ?  "bg-black " : " bg-slate-200 text-black"}card  flex flex-col gap-5 p-3 text-center   hover:bg-amber-200 hover:text-black  rounded-md shadow-lg w-72 hover:scale-105 transition-transform duration-300`}
           
//             >
//             <div 
           
//             >{data.image}</div>
//             <div> {data.rating}     </div>
//              <p>{data.desc}</p>
//               <h1 
//              className=' text-xl font-semibold font-serif'
//              >{data.name}</h1>
//            </div>


//             ))
//           }
//         </div>
//       </div>
//     </div>
//   )
// }

// export default Feedback
