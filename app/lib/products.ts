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
  {
    id: "1",
    name: "Granell",
    desc: "Café molido Arama Avellana",
    country: "Australia",
    image: "/images/image1.jpeg",
    price: 3,
    quantityPack: 10,
    strength: 7,
    quantityProduct: 458,
  },
  {
    id: "2",
    name: "Café Royal",
    desc: "",
    country: "Allemagne",
    image: "/images/image2.jpeg",
    price: 4,
    quantityPack: 45,
    strength: 8,
    quantityProduct: 475,
  },
  {
    id: "3",
    name: "Lavazza",
    desc: "Super Cremia",
    country: "Corée du Nord",
    image: "/images/image3.jpeg",
    price: 7,
    quantityPack: 30,
    strength: 12,
    quantityProduct: 700,
  },
  {
    id: "4",
    name: "Maximo",
    desc: "Regular/Classique",
    country: "America",
    image: "/images/image4.jpeg",
    price: 2,
    quantityPack: 12,
    strength: 5,
    quantityProduct: 99,
  },
  {
    id: "5",
    name: "Nativo",
    desc: "",
    country: "Brésil",
    image: "/images/image5.jpeg",
    price: 4,
    quantityPack: 8,
    strength: 9,
    quantityProduct: 124,
  },
  {
    id: "6",
    name: "Jack Varbre",
    desc: "Équilibré",
    country: "France",
    image: "/images/image6.jpeg",
    price: 2,
    quantityPack: 14,
    strength: 9,
    quantityProduct: 40,
  },
  {
    id: "7",
    name: "Kawatry",
    desc: "Mahery",
    country: "Madagascar",
    image: "/images/image7.jpeg",
    price: 3,
    quantityPack: 8,
    strength: 8,
    quantityProduct: 24,
  },
  {
    id: "8",
    name: "Kopiko Blaca",
    desc: "Cremy Coffee Mix",
    country: "Mexico",
    image: "/images/image8.jpeg",
    price: 5,
    quantityPack: 14,
    strength: 0,
    quantityProduct: 0,
  },
  {
    id: "9",
    name: "Granell",
    desc: "Coconut coffee",
    country: "Mayotte",
    image: "/images/image9.jpeg",
    price: 1,
    quantityPack: 18,
    strength: 0,
    quantityProduct: 10,
  },
  {
    id: "10",
    name: "Salone Café",
    desc: "Café Moulu",
    country: "Madagascar",
    image: "/images/image10.jpeg",
    price: 2,
    quantityPack: 15,
    strength: 5,
    quantityProduct: 35,
  },
];
