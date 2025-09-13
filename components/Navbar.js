"use client";

import react from "react";
import { useState, useRef, useEffect } from "react";
import { useSession, signIn, signOut } from "next-auth/react";
import Link from 'next/link'
import { ChevronDown } from "lucide-react";


const Navbar = () => {
    const { data: session } = useSession()
    const [isOpen, setIsOpen] = useState(false); // ✅ Define isOpen state
    const dropdownRef = useRef(null);

      // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
    //      if(session) {
    //     return <>
    //       Signed in as {session.user.email} <br/>
    //       <button onClick={() => signOut()}>Sign out</button>
    //     </>
    //   }
    return (
        <nav className='flex justify-between items-center h-15 px-2.5 bg-slate-950 text-white'>
            <Link href={"/"}>
                <h1 className='font-bold text-2xl flex gap-1 justify-center items-center'>GetMeeCha!
                    <span>
                        <img src="./tea.gif" alt="gif" width={50} />
                    </span>
                </h1>
            </Link>
            <div className='px-8'>
                {/* <ul className='flex space-x-10'>
            <li>Home</li>
            <li>About</li>
            <li>Projects</li>
            <li>Sign Up</li>
            <li>Login</li>
        </ul> */}

                {session && <div ref={dropdownRef} className="relative inline-block text-left">
      {/* Dropdown Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-haspopup="true"
        aria-expanded={isOpen}
        aria-controls="dropdown-menu"
        className="text-white bg-gradient-to-br from-purple-600 to-blue-500 
                   hover:bg-gradient-to-bl focus:ring-4 focus:outline-none 
                   focus:ring-blue-300 dark:focus:ring-blue-800 font-medium 
                   rounded-lg text-sm px-5 py-2.5 text-center inline-flex 
                   items-center me-2 mb-2 mx-4"
                  //  onBlur={
                  //   ()=>{
                  //     setTimeout(() => {
                  //       dropdownRef(false);
                  //     }, 2000);
                  //   }
                  //  } // it is already working and given
      >
        Welcome {session.user.email}
        <ChevronDown className="w-4 h-4 ml-2" />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div
          id="dropdown-menu"
          className="absolute left-[125px] mt-2 w-44 z-10 bg-white divide-y divide-gray-100 
                     rounded-lg shadow-sm dark:bg-gray-700"
        >
          <ul className="py-2 text-sm text-gray-700 dark:text-gray-200">
            <li>
              <Link
                href="/dashboard"
                className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
              >
                Dashboard
              </Link>
            </li>
            <li>
              <Link
                href={`/${session.user.name}`}
                className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
              >
                Your Page
              </Link>
            </li>
            <li>
              <Link
                onClick={
                    () => {
                        signOut();
                    }
                }
                href="/signout"
                className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
              >
                Sign out
              </Link>
            </li>
          </ul>
        </div>
      )}
    </div>}
                
                {session && <button type="button" className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2"
                    onClick={() => { signOut() }}>Logout</button>}
                {!session && <Link href={"/login"}>
                    <button type="button" className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2" >Login</button>
                </Link>}
            </div>
        </nav>
    )
}

export default Navbar
