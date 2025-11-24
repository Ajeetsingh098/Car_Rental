
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../Navbar';
import { FaEnvelope, FaLock, FaEye, FaEyeSlash, FaGoogle, FaApple } from "react-icons/fa";

function Login({ theme, setTheme,setIsLoggedIn }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // 1. Retrieve user data from LocalStorage (Mock Backend)
    const storedUser = localStorage.getItem('user');

    if (!storedUser) {
      setError("No user found. Please Sign Up first.");
      return;
    }

    // 2. Parse the data
    const userData = JSON.parse(storedUser);

    // 3. Validate Credentials
    // Note: In a real app, you send this to a backend API
    if (email === userData.email && password === userData.password) {
       // Success
       localStorage.setItem('isLoggedIn', 'true'); 
         setIsLoggedIn(true);
       navigate('/'); 
    } else {
       setError("Invalid email or password.");
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 font-serif ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'}`}>
      
      {/* Navbar with Theme Toggle */}
      <Navbar theme={theme} setTheme={setTheme} />

      <div className="flex items-center justify-center min-h-[calc(100vh-80px)] p-4 sm:p-6 lg:p-8">
        
        {/* Main Card Container */}
        <div className={`flex w-full max-w-5xl rounded-2xl shadow-2xl overflow-hidden transition-all duration-300
            ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>

          {/* LEFT SIDE: Image (Hidden on Mobile) */}
          <div className="hidden md:block w-1/2 relative">
            <img 
                src="https://images.unsplash.com/photo-1485291571150-772bcfc10da5?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" 
                alt="Luxury Car Interior" 
                className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/50 flex flex-col justify-end p-12 text-white">
                <h2 className="text-4xl font-bold mb-2 text-orange-500">Welcome Back.</h2>
                <p className="text-gray-200">Access your account to manage bookings and view your favorite rides.</p>
            </div>
          </div>

          {/* RIGHT SIDE: Form */}
          <div className="w-full md:w-1/2 p-8 sm:p-12 lg:p-16 flex flex-col gap-3 justify-center">
            
            <div className="text-center mb-8">
                <h2 className={`text-3xl font-bold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>
                    Login
                </h2>
                {/* <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                    Enter your credentials to access your account
                </p> */}
            </div>

            {/* Error Message  */}
            {error && (
                <div className="mb-4 p-3 rounded bg-red-100 border border-red-400 text-red-700 text-sm text-center">
                    {error}
                </div>
            )}

            <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
                
                {/* Email Input */}
                <div className="relative">
                    <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                        type="email"
                        placeholder="Email Address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className={`w-full pl-10 pr-4 py-3 rounded-lg border focus:outline-none focus:ring-2 transition-all
                            ${theme === 'dark' 
                                ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:ring-orange-500' 
                                : 'bg-gray-50 border-gray-200 text-gray-900 focus:ring-orange-500'}`}
                    />
                </div>

                {/* Password Input with Toggle Icon */}
                <div className="relative">
                    <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                        type={showPassword ? "text" : "password"}
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className={`w-full pl-10 pr-4 py-3 rounded-lg border focus:outline-none focus:ring-2 transition-all
                            ${theme === 'dark' 
                                ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:ring-orange-500' 
                                : 'bg-gray-50 border-gray-200 text-gray-900 focus:ring-orange-500'}`}
                    />
                    {/* Eye Icon Button */}
                    <button 
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-orange-600 transition-colors cursor-pointer"
                    >
                        {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>
                </div>

                {/* Forgot Password Link */}
                {/* <div className="flex justify-end">
                    <Link to="#" className="text-sm font-medium text-orange-600 hover:text-orange-700 hover:underline">
                        Forgot Password?
                    </Link>
                </div> */}

                {/* Submit Button */}
                <button
                    type="submit"
                    className="w-full py-3 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                >
                    Login
                </button>
            </form>

           

            <p className={`mt-8 text-center text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                Don't have an account?{' '}
                <Link to="/signup" className="font-bold text-orange-600 hover:underline">
                    Sign Up
                </Link>
            </p>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
















// import React, { useState } from 'react'
// import { useNavigate } from 'react-router-dom'
// import Navbar from '../Navbar';

// function Login() {
//   const [username, setUserName] = useState('')
//   const [password, setPassword] = useState('')
// const nevigation=useNavigate();
//   // const {data, setData}=useState({userName:'', userPassword:''})

//   const handlesubmit = (e) => {
//     e.preventDefault()

//     // const data={
//     //   userName:prev=>setUserName(...prev,e.target.value),
//     //   password:prev=>setPassword(...prev, e.target.value)
//     // }

//     const data = username + password;
//     const userdata = localStorage.getItem('verify',data);
//     if (data === userdata) {
      
//       nevigation('/')
//     }
//     else{
//       alert("Your data is not matteched")
//     }


//   }


//   return (
//     <>
  
//     <Navbar></Navbar>
//     <div className='p-20 min-h-screen '>
//       <div className='container bg-white  p-8 rounded-lg shadow-lg  w-80 sm:w-100'>
//         <form className='flex flex-col gap-4'>
//           <div>
//             <p className='text-4xl font-semibold text-center font-serif'
//             >Login</p>
//           </div>

//           <div className='flex flex-col gap-4 w-full'>
//             <input value={username} onChange={(e) => setUserName(e.target.value)}
//               className="border p-2   bg-white  w-full  text-1rem rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
//               type='text' name='name' placeholder='Username'></input>

//             <input value={password} onChange={(e) => setPassword(e.target.value)}
//               className="border p-2 w-full bg-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"

//               type="password" name='password' id="pass" placeholder='Password'></input>



//             <div className='flex justify-between items-center w-full'>
//               <label className="flex items-center gap-2 text-gray-700 dark:text-gray-500 text-sm">
//                 <input type="checkbox"
//                   onClick={() => {
//                     const pass = document.getElementById('pass')
//                     if (pass.type == 'password') {
//                       pass.type = 'text'

//                     } else { pass.type = 'password' }
//                   }} />Show Password</label>



//               <a className="text-sm text-right text-blue-600 cursor-pointer hover:underline" >Forgot Password?</a>


//             </div>




//             <button
//               onClick={handlesubmit}
//               className='border py-2 w-full text-lg bg-blue-500 text-white rounded-md hover:bg-blue-600 transition cursor-pointer'
//             >Login</button>


//             <p
//               className="text-center text-sm "
//             >Don't Have An Account?
//               <a
//                 className="text-blue-600 hover:underline font-medium"

//                 href='SignUp'>SignUp</a>
//             </p>

//           </div>
//         </form>
//       </div>
//     </div>
//       </>
//   )
// }

// export default Login
