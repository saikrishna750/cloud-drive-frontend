import React from "react";
import { Link } from "react-router-dom";
import { GiHamburgerMenu } from "react-icons/gi";
import { ImCross } from "react-icons/im";
import { useState } from "react";
import { IoMdSearch } from "react-icons/io";
import '../index.css'

const Navbar = () => {
    const [isClicked, setIsClicked] = useState(false)

    const displayHam = () => {
        setIsClicked(prev => !prev)
    }

    const closeHam = () => {
        setIsClicked(false)
    }

    return (
            <nav className="bg-[#0b1117] border-b border-gray-800  px-14 h-15 fixed top-0 right-0 left-0 w-screen flex flex-col justify-between items-center ">
                <div className="mt-1 md:mt-2 flex flex-row w-screen items-center justify-between p-1 md:px-10 lg:px-14">
                    <h1 className="ml-2 text-blue-300  text-2xl font-bold">
                        clouddrive
                    </h1>
                    
                    <div className="w-80 p-1 flex bg-[#121922] flex-row items-center rounded-sm border-[1px] border-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500">
                        <IoMdSearch className="text-2xl mx-1 text-gray-300"/>
                        <input type="search" placeholder="search" className="bg-transparent text-white pb-1 hidden md:block w-[100%] outline-none"/>
                    </div>
                    

                    <button onClick={displayHam} className="h mr-2 hamburger md:hidden self-end">
                        <GiHamburgerMenu className="h-[25px] w-[25px] text-white"/>
                    </button>

                    <div className="hidden md:block">
                        <ul className=" text-white flex items-center list-none gap-5">
                            <li className="text-black">
                                <Link to="/" className="hover:text-blue-500 text-lg font-medium text-white">Home</Link>
                            </li>
                            <li className="text-black">
                                <Link to="/profile" className="hover:text-blue-500 font-medium text-lg text-white">Profile</Link>
                            </li>
                        </ul>
                    </div>
                </div>


                {isClicked 
                && ( <div className="bg-neutral-900 w-[80vw] ml-auto rounded-sm border border-gray-600 md:hidden p-4 ">
                    <button onClick={displayHam}>
                        <ImCross className="w-[15px] h-[15px] text-white mb-3"/>
                    </button>
                    <ul className="text-white flex flex-col items-start list-none gap-1">
                        <li className="text-black" onClick={closeHam}>
                            <Link to="/" className="hover:text-orange-500 text-lg text-black">Home</Link>
                        </li>
                        <li className="text-black" onClick={closeHam}>profile
                            <Link to="/profile" className="hover:text-orange-500 text-lg text-black">profile</Link>
                        </li>
                    </ul>
                </div>)}
            </nav>   
    )
}

export default Navbar