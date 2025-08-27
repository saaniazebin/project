import React from 'react'
import one from "../assets/man.png"
const Banner = () => {
  return (
    <div className='max-w-[1320px] mx-auto flex pt-64 pb-120'>
        <div className='w-1/2'>
        <h1 className='text-5xl font-semibold pb-24 '>Title Copy Goes Here Be Awesome</h1>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat.</p>
       <div>
        <button className='pt-6 pr-12 pb-6 pl-12 bg-blue-200 color-white mt-5'>Get started</button>
       </div>
       
        </div>
        <div className='w-1/2 ml-80'>
        <img src={one} alt="" />
        </div>
    </div>
  )
}

export default Banner