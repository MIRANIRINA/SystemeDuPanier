

"use client";

import Image from "next/image";
import { RiRedPacketFill } from "react-icons/ri";
import { GiWorld } from "react-icons/gi";
import { PiCoffeeBeanFill } from "react-icons/pi";
import { useCart } from "./Context/CartContext";

type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
  quantityPack: number;
  country: string;
  strength: string;
  desc: string;
};

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart, cart } = useCart();

  // Vérifier si le produit est déjà dans le panier
  const itemInCart = cart.find(item => item.id === product.id);

  return (
    <div className="bg-white rounded-lg shadow-md p-4 relative flex flex-col justify-between gap-2">
      <Image
        src={product.image}
        alt={product.name}
        width={200}
        height={200}
        className="w-full object-cover mb-4 rounded-md"
      />
      <p className="text-[12px] text-gray-900 flex items-center gap-2">
        <span className="font-bold flex items-center gap-1">
          <RiRedPacketFill /> <span>Quantité:</span>
        </span>
        <span>Packet de {product.quantityPack}</span>
      </p>
      <p className="text-[12px] text-gray-900 flex items-center gap-2">
        <span className="font-bold flex items-center gap-1">
          <GiWorld /> <span>Origine:</span>
        </span>
        <span>{product.country}</span>
      </p>
      <p className="text-[12px] text-gray-900 flex items-center gap-2">
        <span className="font-bold flex items-center gap-1">
          <PiCoffeeBeanFill /> <span>Puissance:</span>
        </span>
        <span>{product.strength}</span>
      </p>
      <p className="text-[14px] text-gray-400">{product.desc}</p>
      <p className="bg-orange-400 text-white font-bold mt-2 absolute top-2 right-2 p-4 rounded-full">
        {product.price}€
      </p>

      {!itemInCart ? (
        <button
          onClick={() =>
            addToCart({
              id: product.id,
              name: product.name,
              price: product.price,
              image: product.image,
            })
          }
          className="self-end bg-orange-400 hover:bg-orange-600 rounded-md text-white mt-4 py-1"
        >
          Ajouter au panier
        </button>
      ) : (
        <button
          disabled
          className="self-end bg-gray-400 cursor-not-allowed rounded-md text-white mt-4 py-1"
        >
          Déjà dans le panier
        </button>
      )}
    </div>
  );
}
