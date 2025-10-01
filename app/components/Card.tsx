// import { RiRedPacketFill } from "react-icons/ri";
// import { products } from "../datas/products";
// import Image from "next/image";
// import { GiWorld } from "react-icons/gi";
// import { PiCoffeeBeanFill } from "react-icons/pi";


// export default function Card() {
//   return (
//     <div className="grid grid-cols-3 md:grid-cols-3 lg:grid-cols-4">

//       {products.map((item,index) => (
//           <div key={index}  className="bg-white ronded-lg shadow-md p-4 relative z-[50px] flex flex-col justify-between gap-2">
//                 <Image src={item.image} alt={item.name} width={20} height={20} className="w-full object-cover mb-4 rounded-md" />
//                 <p className="text-[12px] text-gray-900 flex items-center gap-2">
//                     <span className="font-bold flex items-center gap-1"><RiRedPacketFill/><span>Quantité:</span></span>
//                     <span>Packet de {item.quantityPack}</span>
//                 </p>
//                 <p className="text-[12px] text-gray-900 flex items-center gap-2">
//                     <span className="font-bold flex items-center gap-1"><GiWorld /><span>Origine:</span></span>
//                     <span>{item.country}</span>
//                 </p>
//                 <p className="text-[12px] text-gray-900 flex items-center gap-2">
//                     <span className="font-bold flex items-center gap-1"><PiCoffeeBeanFill/><span> Puissance:</span></span>
//                     <span>{item.strength}</span>
//                 </p>
//                 <p className="text-[14px] text-gray-400">{item.desc}</p>
//                 <p className="bg-orange-400 text-white font-bold mt-2 absolute top-2 right-2 p-4 rounded-full">{item.price}€</p>
//                 <button className="slef-end bg-orange-400 hover:bg-orange-600 rounded-md text-white">Ajouter au panier</button>
//             </div>
//             ))}
//     </div>
//     )
// }



"use client";

import Image from "next/image";
import { RiRedPacketFill } from "react-icons/ri";
import { GiWorld } from "react-icons/gi";
import { PiCoffeeBeanFill } from "react-icons/pi";
import { products } from "../datas/products";
import { useCart } from "./Context/CartContext";


export default function Card() {
  const { addToCart } = useCart();

  return (
    <div className="grid grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4">
      {products.map((item) => (
        <div key={item.id} className="bg-white rounded-lg shadow-md p-4 relative flex flex-col justify-between gap-2">
          <Image src={item.image} alt={item.name} width={200} height={200} className="w-full object-cover mb-4 rounded-md" />
          <p className="text-[12px] text-gray-900 flex items-center gap-2">
            <span className="font-bold flex items-center gap-1"><RiRedPacketFill /><span>Quantité:</span></span>
            <span>Packet de {item.quantityPack}</span>
          </p>
          <p className="text-[12px] text-gray-900 flex items-center gap-2">
            <span className="font-bold flex items-center gap-1"><GiWorld /><span>Origine:</span></span>
            <span>{item.country}</span>
          </p>
          <p className="text-[12px] text-gray-900 flex items-center gap-2">
            <span className="font-bold flex items-center gap-1"><PiCoffeeBeanFill /><span>Puissance:</span></span>
            <span>{item.strength}</span>
          </p>
          <p className="text-[14px] text-gray-400">{item.desc}</p>
          <p className="bg-orange-400 text-white font-bold mt-2 absolute top-2 right-2 p-4 rounded-full">{item.price}€</p>
          <button
            onClick={() => addToCart({ id: item.id, name: item.name, price: item.price, image: item.image })}
            className="self-end bg-orange-400 hover:bg-orange-600 rounded-md text-white mt-4 py-1"
          >
            Ajouter au panier
          </button>
        </div>
      ))}
    </div>
  );
}
