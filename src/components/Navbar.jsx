import React, { useState, useEffect } from "react";
import { Menu, X, Search, Bell, User } from "lucide-react";
import Modal from "react-modal";
import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import {  provider } from "../Firebase";
import { useNavigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../Firebase";

// Tailwind-based responsive navbar with subtle animations
// Usage: place <Navbar /> near top of your app. Tailwind CSS must be configured in your project.



Modal.setAppElement("#root"); 
//
export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const links = [
    { name: "Home", href: "/" },
    { name: "Features", href: "./screens/Cart.jsx" },
    { name: "Pricing", href: "/ApiDetail" },
    { name: "Docs", href: "/docs" },
   
  ];
  const [open, setOpen] = useState(false);
  //profile
  const [user, setUser] = useState(null);
  
   
  //signup
  const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
  
    const handleLogin = async () => {
      try {
        await signInWithEmailAndPassword(auth, email, password);
        alert("✅ Login Successful!");
      } catch (err) {
        setError(err.message);
      }
    };

    // signup with google

    const SignWithGoogle = async() =>{
      signInWithPopup(auth, provider).then((result)=>{
        alert('Logged in with google',result.user )
      }).catch((errorr)=>{
        console.log('error', errorr)
      })

    }
    // navigate 

    const navigate = useNavigate();


    function toProfile(){
      navigate('./Profile.jsx')
    }
    function toCartt(){
      navigate('./Cart.jsx')
    }



  useEffect(() => {
    // profile
     onAuthStateChanged(auth, (currentUser) => {
        setUser(currentUser);
      });
    //
    function onScroll() {
      setScrolled(window.scrollY > 10);
    }
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur bg-white/60 shadow-md"
          : "bg-gray-200"
      }`}
    >
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-15 items-center justify-between">
          {/* left: logo */}
          <div className="flex items-center gap-6">
            <a href="/" className="flex items-center gap-3 text-slate-900">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-teal-700 to-teal-300 text-white shadow-md">
                <span className="font-semibold">S</span>
              </div>
              <div className="hidden md:block">
                <div className="text-lg font-semibold">Store</div>
                <div className="text-xs text-slate-500 -mt-0.5">Sell + Buy</div>
              </div>
            </a>
           

            {/* desktop links */}
            <div className="hidden md:block">
              <ul className="flex items-center gap-1">
                {links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="relative inline-flex items-center rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-300"
                    >
                      {link.name}
                      {/* animated underline */}
                      <span className="absolute left-2 right-2 -bottom-1 h-0.5 origin-left scale-x-0 transform bg-indigo-500 transition-transform duration-300 group-hover:scale-x-100" />
                    </a>
                  </li>
                ))}
                <button 
                onClick={()=> {toCartt()}}
                className="relative inline-flex items-center rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-300">Cart</button>
              </ul>
              
            </div>
          </div>
          

          {/* right: controls */}
          <div className="flex items-center gap-3">
            {/* search (desktop) */}
            <div className="hidden md:flex md:items-center md:gap-3">
              <label className="relative flex items-center rounded-xl border border-slate-200 bg-white/70 px-3 py-1 shadow-sm hover:bg-gray-300">
                <Search size={16} />
                <input
                  type="search"
                  placeholder="Search..."
                  aria-label="Search"
                  className="ml-2 w-48 bg-transparent text-sm placeholder:text-slate-400 focus:outline-none"
                />
              </label>
            </div>
           

            {/* icons */}
            <button className="hidden md:inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm hover:bg-gray-300">
              <Bell size={18} />
            </button>

            <div
             onClick={() => setOpen(true)}
             className="relative ">
              <button className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-gray-200 px-3 py-1.5 text-sm shadow-sm hover:bg-gray-300">
                <div className="h-7 w-7 rounded-full bg-gradient-to-br from-teal-400 to-blue-500 p-0.5">
                  <div className="h-full w-full rounded-full bg-white/60 flex items-center justify-center text-xs font-medium">G</div>
                </div>
                <span className="hidden sm:inline">Gul</span>
              </button>
            </div>
            {/* signup */}
            {/* MODAL */}
                  <Modal
                    isOpen={open}
                    onRequestClose={() => setOpen(false)}
        className="bg-white p-8 rounded-xl w-full max-w-sm mx-auto shadow-xl outline-none"
style={{
    overlay: {
      
      backdropFilter: "blur(6px)",       // BLUR BACKGROUND
      backgroundColor: "rgba(0,0,0,0.1)", // Light dim
      zIndex: 1000,
      display: "flex",
            alignItems: "center",
            justifyContent: "center"
    }
  }}                  >
                    <h2 className="text-2xl font-bold mb-4 text-center">Create Account</h2>
            
                    <div className="space-y-4">
                      <input
                        type="text"
                        placeholder="Email"
                        className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-400"
                         onChange={(e) => setEmail(e.target.value)}
                      />
            
                      <input
                        type="password"
                        placeholder="Password"
                        className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-400"
                         onChange={(e) => setPassword(e.target.value)}
                      />
                    </div>
            
                    <button 
                    onClick={()=> {handleLogin()}}
                    className="w-full mt-5 bg-blue-600 text-white py-2 rounded-lg">
                      Sign Uppp
                    </button>
            
                    {/* Close Button */}
                    <button
                      onClick={() => setOpen(false)}
                      className="w-full mt-3 bg-gray-200 text-gray-700 py-2 rounded-lg"
                    >
                      Cancel
                    </button>
                    <br></br>
                    <button 
                    onClick={()=> {SignWithGoogle()}}
                    className="w-full mt-5 bg-teal-600 text-white py-2 rounded-lg justify-center items-center flex">
                      Signin with Google
                    </button>
                  </Modal>

            {/* mobile menu button */}
            <button
              className="-mr-2 inline-flex items-center rounded-md p-2 text-slate-700 md:hidden hover:bg-gray-300"
              aria-label="Toggle menu"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X /> : <Menu />}
            </button>
                 {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
          </div>
        </div>

        {/* mobile panel */}
        <div
          className={`md:hidden ${
            mobileOpen ? "max-h-screen" : "max-h-0"
          } overflow-hidden transition-[max-height] duration-300`}
        >
          <div className="space-y-2 pt-4 pb-6">
            <div className="px-3">
              <label className="relative flex items-center rounded-xl border border-slate-200 bg-white/80 px-3 py-2 shadow-sm hover:bg-gray-200">
                <Search size={16} />
                <input
                  type="search"
                  placeholder="Search"
                  className="ml-2 w-full bg-transparent text-sm placeholder:text-slate-400 focus:outline-none"
                />
              </label>
            </div>
            <ul className="space-y-1 px-3">
              {links.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="block rounded-md px-3 py-2 text-base font-medium text-slate-700 hover:bg-gray-300"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.name}
                  </a>
                  

                </li>
              ))}
               <button 
                onClick={()=> {toCartt()}}
                className="rounded-md px-3 py-2 text-base font-medium text-slate-700 hover:bg-gray-300 w-full flex">Cart</button>
            </ul>

            <div className="border-t border-slate-100 px-3 pt-4 ">
             <button className="w-full" onClick={()=> {toProfile()}}>
               <a href="/profile" className="flex items-center gap-3 rounded-md px-2 py-2 hover:bg-gray-300">
                <div className="h-9 w-9 rounded-full bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center text-white">G</div>
                <div className="">
                  <div className="text-sm font-semibold">{user?.displayName || 'Guest'}</div>
                  <div className="text-xs text-slate-500">View profile</div>
                </div>
              </a>
             </button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
