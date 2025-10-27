import React from "react";
import {
  ArrowRightLeft,
  Coins,
  Droplets,
  Mail,
  DropletOff,
  Flame,
  Trophy,
} from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";

const Dashboard = ({setNavToggle , navToggle}) => {
  const navItems = [
    { to: "token-creator", icon: <Coins size={16} />, label: "Token Creator" },
    { to: "create-liquidity", icon: <Droplets size={16} />, label: "Create Liquidity" },
    { to: "swap-token", icon: <ArrowRightLeft size={16} />, label: "Swap Token" },
    { to: "remove-liquidity", icon: <DropletOff size={16} />, label: "Remove Liquidity" },
    { to: "burn-token", icon: <Flame size={16} />, label: "Burn Token" },
    { to: "leaderboard", icon: <Trophy size={16} />, label: "Leaderboard" },
  ];

  return (
    <div className="flex h-[calc(100vh-80px)] w-full  text-gray-800 overflow-hidden">
      {/* Sidebar */}
      
      <aside className={`${navToggle === true ?"flex" : "hidden" } lg:w-64 w-screen  bg-background text-white   flex-col justify-between fixed left-0 top-20 h-[calc(100vh-80px)] shadow-lg z-50`}>
        <div className="px-2 py-4 flex flex-col gap-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={()=> {
  if (window.innerWidth <= 1024) {
    setNavToggle(false);
  }}}
              className={({ isActive }) =>
                `w-full flex items-center p-[9.5px] px-4 rounded-lg cursor-pointer transition duration-200 
                ${
                  isActive
                    ? "bg-activeBackground text-textColor " // ✅ Active color fix
                    : "hover:bg-hoverBackground text-textColor2"
                }`
              }
            >
              <span className="flex justify-center items-center w-7 h-7 rounded-lg text-textColor bg-[linear-gradient(162deg,var(--bg-board-color)_28.7%,var(--bg-board-color-2,rgba(59,208,216,.2)))] opacity-70">
                {item.icon}
              </span>
              <span className="ml-3 text-[15px] leading-5">{item.label}</span>
            </NavLink>
          ))}
        </div>

        <div className="p-4 w-full flex justify-center items-center flex-col gap-1">
          <p className="text-[14px] leading-5 text-gray-300">Need Support? Contact Us</p>
          <a href="mailto:example.com" className="text-textColor hover:opacity-80">
            <Mail size={25} strokeWidth={1.5} />
          </a>
        </div>
      </aside>

      {/* Right Section (Topbar + Content) */}
      <div className="lg:ml-64 ml-0 flex flex-col flex-1 h-screen bg-background z-40">
        <main className="min-h-full flex justify-between items-center flex-col overflow-y-auto sm:pt-16 pt-10 sm:px-8 px-5    pb-20 bg-mainBackground lg:rounded-tl-2xl">
          <Outlet />
             <div className="w-full pb-5  border-t-2 border-borderTablecolor">
          <p className="w-full text-center text-textColor4 font-light mt-3 opacity-90 text-sm">
            Need support? Contact us:{" "}
            <a href="mailto:support@oriontools.io">support@oriontools.io</a>
          </p>
        </div>
        </main>
        
      </div>
    </div>
  );
};

export default Dashboard;
