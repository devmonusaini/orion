import React from 'react'
import logo from "../assets/logo1.webp"
import { Menu } from 'lucide-react'
const Navbar = ({setNavToggle }) => {
  return (
    <div className='w-full flex justify-center items-center px-4 h-20 bg-background z-50'>
        <div className='w-full flex justify-between items-center flex-row sm:px-5'>
            <button  onClick={() => setNavToggle((prev) => !prev)} className='lg:hidden flex px-3 py-2 text-[14px] text-textColor rounded-lg  hover:opacity-90 shadow-sm shadow-borderColor  bg-[linear-gradient(162deg,var(--bg-board-color)_28.7%,var(--bg-board-color-2,rgba(59,208,216,.2)))] '>
              <Menu />
            </button>
            <div className='lg:flex hidden' >
              <img className='h-10' src={logo} alt="" />
            </div>
            <button className='px-6 py-2 text-[14px] text-textColor rounded-lg  hover:opacity-90 shadow-sm shadow-borderColor  bg-[linear-gradient(162deg,var(--bg-board-color)_28.7%,var(--bg-board-color-2,rgba(59,208,216,.2)))] '>
                Select Wallet
            </button>

        </div>
    </div>
  )
}

export default Navbar