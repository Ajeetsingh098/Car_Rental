import { useEffect, useState } from 'react'

import './App.css'
import Navbar from './Components/Navbar'
import Hero from './Components/MainSection/Hero'
import Service from './Components/Services/Service'
import { Link, NavLink } from 'react-router-dom'
import About from './Components/About/About'
import AOS from 'aos';
import "aos/dist/aos.css";

import Feedback from './Components/FeedbackSection/Feedback'

import Footer from './Components/Footer/Footer'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './Components/Login/Login'
import SignUp from './Components/SignUp/SignUp'
function App() {

    const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true"
  );
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") ?
      localStorage.getItem("theme") : "light"

  );

  const element = document.documentElement;
  useEffect(() => {
    if (theme === "dark") {
      element.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }
    else {
      element.classList.remove("dark")
      localStorage.setItem("theme", "light")
    }



  }, [theme]);

  useEffect(() => {
    AOS.init({
      offset: 200,
      duration: 600,
      easing: 'ease-in-sine',
      delay: 100,
    })
    AOS.refresh();
  }, []);

  return (
    <div>
     <Navbar theme={theme} setTheme={setTheme} isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />
      <Routes>
        <Route
          path="/"
          element={
            <>
              {/* <Navbar theme={theme} setTheme={setTheme} /> */}
              <Hero theme={theme} setTheme={setTheme} />
              <About theme={theme} setTheme={setTheme} />
              <Service theme={theme} setTheme={setTheme} />
             
              <Feedback theme={theme} setTheme={setTheme} />

              <Footer theme={theme} setTheme={setTheme} />
            </>
          }
        />


        <Route
          path="/Login"
          element={<Login theme={theme} setTheme={setTheme}  setIsLoggedIn={setIsLoggedIn} />}
        />
         <Route
          path="/SignUp"
          element={<SignUp theme={theme} setTheme={setTheme} />}
        />
        <Route path='/About' element={<About theme={theme} setTheme={setTheme}></About>}></Route>
        <Route path='/Service' element={<Service theme={theme} setTheme={setTheme}></Service>}></Route>
        <Route path='/feedback' element={<Feedback theme={theme} setTheme={setTheme}></Feedback>}></Route>

      </Routes>



    </div>


  )
}

export default App
