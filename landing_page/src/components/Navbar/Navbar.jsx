import React from "react";

function Navbar() {
  return (
    <div className="flex justify-between items-start fixed top-0 left-0 w-full z-30 ">
      <img className="w-30 p-4" src="../../public/images/logo_black.png" alt="" />
      <div className="w-[200px] bg-black relative h-12 group overflow-hidden cursor-pointer">
        <div className="absolute top-0 left-0 z-20 w-full flex flex-col items-end px-8 gap-3 justify-center h-full">
          <div className="w-[40%] group-hover:bg-black h-[2px] bg-[#ffffff]"></div>
          <div className="w-[20%] group-hover:bg-black h-[2px] bg-[#ffffff]"></div>
        </div>
        <div className="bg-[#D3FD50] absolute top-0 left-0 w-full h-0 group-hover:h-full transition-all duration-300 ease-in-out z-10"></div>
      </div>
    </div>
  );
}

export default Navbar;
