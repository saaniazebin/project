import React from 'react'
import one from "../assets/Logo.png"
const Menu = () => {
  return (
    <div className="max-w-[1320px] mx-auto bg-black-300">
       <div className="flex justify-between items-center">
         <div>
            <img src={one} alt="" />
         </div>
         <div className="flex gap-[60px] text-center">
            <a href="#">Home</a>
            <a href="#">Features</a>
            <a href="#">Pricing</a>
            <a href="#">Service</a>
            <a href="#">Home</a>
         </div>
       </div>


    </div>
  )
}

export default Menu