import { useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";
import React from "react";

const Navbar = () => {
  const navigate = useNavigate();
  return (
    <>
      <div className="w-full flex justify-between items-center font-semibold">
        <div className="flex items-center gap-2">
          <img onClick={() => navigate(-1)} src={assets.arrow_left} className="w-8 bg-black p-2 rounded-2xl cursor-pointer hover:bg-slate-900" alt="" />
          <img onClick={() => navigate(1)} src={assets.arrow_right} className="w-8 bg-black p-2 rounded-2xl cursor-pointer hover:bg-slate-900" alt="" />
        </div>
        <div className="flex items-center gap-4">
          <p className="bg-rose-700 text-white text-[15px] px-4 py-1 rounded-2xl hidden md:block cursor-pointer hover:bg-rose-500 hover:scale-[1.03]">Explore Premium</p>
          <p className="bg-slate-400 text-black w-7 h-7 rounded-full flex items-center justify-center cursor-pointer">A</p>
        </div>
      </div>
      <div className="flex items-center mt-4 gap-2">
        <p className="bg-white text-black px-4 py-1 rounded-2xl cursor-pointer">All</p>
        <p className="bg-slate-700 text-white px-4 py-1 rounded-2xl cursor-pointer">Music</p>
        <p className="bg-slate-700 text-white px-4 py-1 rounded-2xl cursor-pointer">Podcast</p>
      </div>
    </>
  );
};

export default Navbar;
