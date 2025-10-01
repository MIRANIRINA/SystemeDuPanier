import React from 'react'
import { MdKeyboardArrowDown } from 'react-icons/md'

export default function Header() {
  return (
    <header className='w-full h-screen bg-cover bg-center' style={{backgroundImage:"url('public/premium_photo.jpeg')"}}>
        <div className='w-full h-full bg-black bg-opacity-50 flex items-center justify-center flex-col'>
            <h1 className='text-white font-bold text-4xl md:text-6xl lg:text-8xl'>COFFEE<span className='text-amber-300'>SHOP</span></h1>
            <p className='text-white font-bold m-2 text-center text-[12px] md:text-[14px] lg:text-[16px]'>Eveillez vos sens avec nos arômes exquis : Le café qui réveille les passions</p>
            <a href="#produits" className='text-white text-4xl cursor-pointer hover:text-amber-300 hover:scale-100 transition-all'><MdKeyboardArrowDown/></a>
        </div>
    </header>
  ) 
}
