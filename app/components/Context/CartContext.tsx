// "use client"

// import {createContext, useContext, useState, ReactNode} from "react"
// import { ProductsTypes } from "@/app/Types/productsTypes"


// interface ProductsContextType {
//     products: ProductsTypes[];
//     addToCart: (product: ProductsTypes) => void;
//     decrementQuantity: (productId: number) => void;
//     incrementQuantity: (productId: number) => void;
//     removeFromCart: (productId: number) => void;
// }

// interface ProductsProviderProps {
//     children: ReactNode;
// }

// const ProductsContext = createContext<ProductsContextType | undefined>(undefined)

// export const ProductsProvider : React.FC<ProductsProviderProps> = ({children}) => {

//     const [products, setProducts] = useState<ProductsTypes[]>([])

//     const addToCart = (products: ProductsTypes) => {

//         const existingProductIndex = products.findIndex((p: ProductsTypes) => p.id === products.id);
//         if(existingProductIndex !== -1) {
//             const updatedProducts = [...products];
//             updatedProducts[existingProductIndex].quantityProduct += 1 ;
//             setProducts(updatedProducts)
//         }
//     }
//     const decrementQuantity = (productId: number) => {
//         const updatedProducts = products.map(product => {
//             if(product.id === productId){
//                 if(product.quantityProduct > 1){
//                     return {...product, quantityProduct: product.quantityProduct - 1}
//                 }else {
//                     return null
//                 }
//             }
//             return product;
//         }).filter(product => product !== null) as ProductsTypes[];
//         setProducts(updatedProducts)
//     }

//     const incrementQuantity = (productId: number) => {
//         setProducts(prevProducts => prevProducts.map((product:ProductsTypes)  => product.id === productId ? {...product, quantityProduct: product.quantityProduct + 1} : product))
//     }

//     const removeFromCart = (productId: number) => {
//         setProducts(products.filter(product => product.id !== productId))
//     }

//     return (
//         <ProductsContext.Provider value={{products, addToCart, removeFromCart, decrementQuantity,incrementQuantity}}>
//             {children}
//         </ProductsContext.Provider>
//     )
// }


// export const useProductsContext = () => {
//     const context = useContext(ProductsContext);
//     if(!context) {
//         throw new Error('Erreur')
//     }
//     return context;
// }

"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";
import { toast } from "react-toastify";

export type CartItem = {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
};

type CartContextType = {
  cart: CartItem[];
  addToCart: (item: Omit<CartItem, "quantity">) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  getCartCount: () => number;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (item: Omit<CartItem, "quantity">) => {
    setCart((prev) => {
      const existing = prev.find((p) => p.id === item.id);
      if (existing) {
        toast.info(`${item.name} quantité augmentée`, { autoClose: 2000 });
        return prev.map((p) => (p.id === item.id ? { ...p, quantity: p.quantity + 1 } : p));
      }
      toast.success(`${item.name} ajouté au panier`, { autoClose: 2000 });
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
    toast.error("Produit retiré du panier", { autoClose: 2000 });
  };

  const clearCart = () => {
    setCart([]);
    toast.info("Panier vidé", { autoClose: 2000 });
  };

  const getCartCount = () => cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, getCartCount }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart doit être utilisé dans CartProvider");
  return context;
};
