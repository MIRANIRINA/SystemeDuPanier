export type Product = {
  id: string;
  name: string;
  desc: string;
  country: string;
  image: string;
  price: number;
  quantityPack: number;
  strength: number;
  quantityProduct: number;
};

export const products: Product[] = [
  { id: "1", name: "Granell", desc: "Café molido Arama Avellana", country: "Australia", image: "/images1.jpg", price: 3, quantityPack: 10, strength: 7, quantityProduct: 458 },
  { id: "2", name: "Café Royal", desc: "", country: "Allemagne", image:"/images2.jpg", price: 4, quantityPack: 45, strength: 8, quantityProduct: 475 },
  { id: "3", name: "Lavazza", desc: "Super Cremia", country: "Corée du Nord", image: "/images3.jpg", price: 7, quantityPack: 30, strength: 12, quantityProduct: 700 },
  { id: "4", name: "Maximo", desc: "Regular/Classique", country: "America", image: "/images4.jpg", price: 2, quantityPack: 12, strength: 5, quantityProduct: 99 },
  { id: "5", name: "Nativo", desc: "", country: "Brésil", image: "/images5.jpg", price: 4, quantityPack: 8, strength: 9, quantityProduct: 124 },
  { id: "6", name: "Jack Varbre", desc: "Équilibré", country: "France", image: "/images6.jpg", price: 2, quantityPack: 14, strength: 9, quantityProduct: 40 },
  { id: "7", name: "Kawatry", desc: "Mahery", country: "Madagascar", image: "/images7.jpg", price: 3, quantityPack: 8, strength: 8, quantityProduct: 24 },
  { id: "8", name: "Kopiko Blaca", desc: "Cremy Coffee Mix", country: "Mexico", image: "/images8.jpg", price: 5, quantityPack: 14, strength: 0, quantityProduct: 0 },
  { id: "9", name: "Granell", desc: "Coconut coffee", country: "Mayotte", image: "/images9.jpg", price: 1, quantityPack: 18, strength: 0, quantityProduct: 10 },
  { id: "10", name: "Salone Café", desc: "Café Moulu", country: "Madagascar", image: "/images10.jpg", price: 2, quantityPack: 15, strength: 5, quantityProduct: 35 },
];
