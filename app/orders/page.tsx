"use client";
import { useEffect, useState } from "react";
import Nav from "../components/Nav";

type Order = {
  id: number;
  items: { id: number; name: string; price: number; quantity: number }[];
  total: number;
  date: string;
};

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    const storedOrders = localStorage.getItem("orders");
    if (storedOrders) {
      setOrders(JSON.parse(storedOrders));
    }
  }, []);

  return (
    <main>
      <Nav />
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">Historique des Commandes</h1>

        {orders.length === 0 ? (
          <p>Vous n'avez pas encore passé de commande.</p>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order.id} className="bg-white shadow p-4 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-600 text-sm">{order.date}</span>
                  <span className="font-bold text-orange-500">{order.total}€</span>
                </div>
                <ul className="list-disc pl-5 text-sm text-gray-700">
                  {order.items.map((item) => (
                    <li key={item.id}>
                      {item.name} x{item.quantity} → {item.price * item.quantity}€
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
