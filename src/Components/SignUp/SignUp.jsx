

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../Navbar';
import { FaUser, FaEnvelope,FaEye, FaLock,FaEyeSlash, FaGoogle, FaApple } from "react-icons/fa";

function SignUp({ theme, setTheme }) { 
  const [name, setName] = useState('');
  const [userName, setUserName] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if(!userName || !password || !name) {
        alert("Please fill in all fields");
        return;
    }
    
    // Simple Mock Auth
    const data = { name, email: userName, password };
    localStorage.setItem('user', JSON.stringify(data));
    
    alert("Signup successful! Please Login.");
    navigate('/login');
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'}`}>
      
      {/* */}
      <Navbar theme={theme} setTheme={setTheme} />

      <div className="flex items-center justify-center min-h-[calc(100vh-80px)] p-4 sm:p-6 lg:p-8 font-serif">
        
        {/* Main Card Container */}
        <div className={`flex w-full max-w-5xl rounded-2xl shadow-2xl overflow-hidden transition-all duration-300
            ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>

          {/* LEFT SIDE: Image */}
          <div className="hidden md:block w-1/2 relative">
            <img 
                src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" 
                alt="Car Rental" 
                className="absolute inset-0 w-full h-full object-cover"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-12 text-white">
                <h2 className="text-4xl font-bold mb-5 text-orange-500">Start your journey.</h2>
                <p className="text-gray-200">Join thousands of users enjoying premium car rentals at affordable prices.</p>
            </div>
          </div>

          {/* RIGHT SIDE: */}
          <div className="w-full md:w-1/2 p-8 sm:p-12 lg:p-16 flex flex-col gap-2 justify-center">
            
            <div className="text-center mb-8">
                <h2 className={`text-3xl font-bold mb-2 font-serif ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>
                    Create Account
                </h2>
                {/* <p className={`text-sm font-serif ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                    Sign up to get started with CarRental
                </p> */}
            </div>

            <form className="flex flex-col gap-2 font-serif" onSubmit={handleSubmit}>
                
                {/* Name Input */}
                <div className="relative">
                    <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Full Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className={`w-full pl-10 pr-4 py-3 rounded-lg border focus:outline-none focus:ring-2 transition-all
                            ${theme === 'dark' 
                                ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:ring-orange-500 focus:border-transparent' 
                                : 'bg-gray-50 border-gray-200 text-gray-900 focus:ring-orange-500 focus:border-transparent'}`}
                    />
                </div>

                {/* Email Input */}
                <div className="relative">
                    <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                        type="email"
                        placeholder="Email Address"
                        value={userName}
                        onChange={(e) => setUserName(e.target.value)}
                        className={`w-full pl-10 pr-4 py-3 rounded-lg border focus:outline-none focus:ring-2 transition-all
                            ${theme === 'dark' 
                                ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:ring-orange-500 focus:border-transparent' 
                                : 'bg-gray-50 border-gray-200 text-gray-900 focus:ring-orange-500 focus:border-transparent'}`}
                    />
                    
                </div>

                {/* Password Input */}
                <div className="relative">
                    <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                        type={showPassword ? "text" : "password"}
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className={`w-full pl-10 pr-4 py-3 rounded-lg border focus:outline-none focus:ring-2 transition-all
                            ${theme === 'dark' 
                                ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:ring-orange-500 focus:border-transparent' 
                                : 'bg-gray-50 border-gray-200 text-gray-900 focus:ring-orange-500 focus:border-transparent'}`}
                    />
                     <button 
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-orange-600 transition-colors cursor-pointer"
                          >
                        {showPassword ? <FaEyeSlash /> : <FaEye />}
                     </button>
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    className="w-full py-3 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                >
                    Sign Up
                </button>

            </form>

           

         

            <p className={`mt-8 text-center text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                Already have an account?{' '}
                <Link to="/login" className="font-bold text-orange-600 hover:underline">
                    Login here
                </Link>
            </p>

          </div>
        </div>
      </div>
    </div>
  );
}

export default SignUp;






































// import React, { useState} from 'react'
// import { useNavigate } from 'react-router-dom'
// import Navbar from '../Navbar';
// function SignUp({theme,settheme}) {
// const [password,setpassword]=useState('')
// const[userName ,setUserName]=useState('')
// const nevigation=useNavigate();

// const handlesubmit=(e)=>{
//    e.preventDefault();
   
//    const data=userName+password;
//    localStorage.setItem('verify',data);
   
//    alert("Signup successfull")
//    nevigation('/Login')
// }
//   return (

//     <div className=''>
//     <Navbar></Navbar>
    
//     <div className='p-20 min-h-screen '>
     
//       <div className=' container bg-white p-8 rounded-lg shadow-lg  w-80 sm:w-100'>
//         <form className='flex flex-col gap-4'>
//           <div>
//             <p className='text-4xl font-semibold text-center font-serif'
//             >SignUp</p>
//           </div>

//           <div className='flex flex-col gap-4 w-full'>
//             <input
//               className="border p-2   bg-white  w-full  text-1rem rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
//               type='text' name='name' placeholder='Enter your name'></input>
           
//            <input
//            value={userName}
//            onChange={(e)=>setUserName(e.target.value)}
//             className="border p-2   bg-white  w-full  text-1rem rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
//            type="email" name='mail' placeholder='Enter your email'/>

//             <input
//             value={password}
//             onChange={(e)=>setpassword(e.target.value)}
//               className="border p-2 w-full bg-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
//               type="password" name='password' id="pass" placeholder='Password'></input>
            
           
           
//             <button
//               onClick={handlesubmit}
//               className='border py-2 w-full text-lg bg-blue-500 text-white rounded-md hover:bg-blue-600 transition cursor-pointer'
//             >SignUp</button>
           
//             <p
//               className="text-center text-sm text-black "
//             >Already Have An Account?
//               <a
//                 className="text-blue-600 hover:underline font-medium"

//                 href='Login'>Login</a>
//                 </p>

//           </div>
//         </form>
//       </div>
//     </div>
//     </div>
//   )
// }

// export default SignUp
