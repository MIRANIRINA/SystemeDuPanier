

"use client"; 

import "./globals.css";
import { CartProvider } from "./components/Context/CartContext";
import Nav from "./components/Nav";
import ToastProvider from "./components/ToastProvider";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <CartProvider>
          <Nav />
          <main>{children}</main>
        </CartProvider>

        <ToastProvider />
      </body>
    </html>
  );
}

