

"use client";

import { useCart, CartItem } from "./Context/CartContext";
import Image from "next/image";
import { toast } from "react-toastify";
import { CiCircleRemove } from "react-icons/ci";


export default function CartModal({ cartModalOpen, handleCartModal }: { cartModalOpen: boolean; handleCartModal: () => void }) {
  const { cart, removeFromCart, clearCart, increment, decrement, totalPrice } = useCart();

  if (!cartModalOpen) return null;

  const handleCheckout = () => {
    if (cart.length === 0) return toast.error("Votre panier est vide ❌");
    const orders = JSON.parse(localStorage.getItem("orders") || "[]");
    orders.push({ id: Date.now(), items: cart, total: totalPrice, date: new Date().toLocaleString("fr-FR") });
    localStorage.setItem("orders", JSON.stringify(orders));
    toast.success("Commande passée avec succès 🚀");
    clearCart();
    handleCartModal();
  };

  return (
    <div className="absolute top-12 right-2 bg-white text-black w-80 shadow-lg rounded-lg p-4 z-[200]">
      <h2 className="font-bold text-lg mb-3">Votre Panier</h2>
      {cart.length === 0 ? <p className="text-gray-500">Votre panier est vide</p> : (
        <div className="flex flex-col gap-3">
          {cart.map((item: CartItem) => (
            <div key={item.id} className="flex items-center justify-between border-b pb-2">
              <Image src={item.image!} alt={item.name} width={40} height={40} className="rounded" />
              <div className="flex-1 px-2">
                <p className="font-semibold">{item.name}</p>
                <p className="text-sm text-gray-500">{item.quantity} x {item.price}€</p>
              </div>
              <div className="flex items-center gap-1">
                <button onClick={() => decrement(item.id)} className="px-2 bg-red-300 hover:bg-red-500 rounded">-</button>
                <button onClick={() => increment(item.id)} className="px-2 bg-green-300 hover:bg-green-500 rounded">+</button>
              </div>
              <button onClick={() => removeFromCart(item.id)} className="text-red-500 font-bold"><CiCircleRemove size={30}/></button>
            </div>
          ))}
          <div className="flex justify-between font-bold border-t pt-2">
            <span>Total :</span>
            <span>{totalPrice}€</span>
          </div>
          <div className="flex gap-2 mt-3">
            <button onClick={clearCart} className="flex-1 bg-red-500 hover:bg-red-700 text-white py-1 rounded">Vider</button>
            <button onClick={handleCheckout} className="flex-1 bg-green-500 hover:bg-green-700 text-white py-1 rounded">Commander</button>
          </div>
        </div>
      )}
    </div>
  );
}
