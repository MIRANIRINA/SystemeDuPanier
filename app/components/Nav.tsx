//  "use client"

// import React, { useState } from 'react'
// import { IoHomeOutline } from "react-icons/io5";
// import { FaShoppingCart } from "react-icons/fa";
// import Link from 'next/link';
// import CartModal from './CartModal';

// export default function Nav() {

//   const [cartModalOpen, setCartModalOpen] = useState(false)

//   const handleCartModal = () => {
//     setCartModalOpen(!cartModalOpen)
//   }

//   return (
//     <nav className="relative top-0 left-0 z-[100] w-full h-[50px] shadow-md bg-gray-700 flex justify-between items-center px-5 text-white">
      
//       <Link href="/" className="text-xl">
//         <IoHomeOutline />
//       </Link>

//       <div className="flex items-center gap-2">
//         <button 
//           onClick={handleCartModal}
//         className="gap-2 flex items-center justify-center rounded-full w-8 h-8 hover:bg-gray-400 relative cursor-pointer">
//           <span className="absolute -top-1 -right-1 bg-red-500 rounded-full p-1 text-[11px] flex items-center justify-center h-4 w-4">
//             0
//           </span>
//           <FaShoppingCart />
//         </button>

//         <CartModal cartModalOpen={cartModalOpen} handleCartModal={handleCartModal}/>
//       </div>
//     </nav>
//   )
// }


"use client";

import React, { useState } from "react";
import { IoHomeOutline } from "react-icons/io5";
import { FaShoppingCart } from "react-icons/fa";
import Link from "next/link";
import CartModal from "./CartModal";
import { useCart } from "./Context/CartContext";

export default function Nav() {
  const [cartModalOpen, setCartModalOpen] = useState(false);
  const { getCartCount } = useCart();

  const handleCartModal = () => setCartModalOpen(!cartModalOpen);

  return (
    <nav className="sticky top-0 z-50 shadow-md bg-gray-700 flex justify-between items-center px-5 h-[50px] text-white">
      <Link href="/" className="text-xl"><IoHomeOutline /></Link>

      <div className="flex items-center gap-2">
        <Link href="/orders" className="text-sm hover:underline">Mes Commandes</Link>

        <button
          onClick={handleCartModal}
          className="gap-2 flex items-center justify-center rounded-full w-8 h-8 hover:bg-gray-400 relative cursor-pointer"
        >
          {getCartCount() > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 rounded-full p-1 text-[11px] flex items-center justify-center h-4 w-4">
              {getCartCount()}
            </span>
          )}
          <FaShoppingCart />
        </button>

        <CartModal cartModalOpen={cartModalOpen} handleCartModal={handleCartModal} />
      </div>
    </nav>
  );
}
