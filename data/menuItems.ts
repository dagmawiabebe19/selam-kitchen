export const menuItems = [
  {
    id: 1,
    category: "meat",
    name: "Doro Wot",
    amharic: "ዶሮ ወጥ",
    description:
      "Slow-cooked chicken in rich berbere sauce with a whole egg",
    price: 22,
    image:
      "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=600",
  },
  {
    id: 2,
    category: "meat",
    name: "Tibs",
    amharic: "ጥብስ",
    description:
      "Sautéed beef with onions, tomatoes, jalapeño and rosemary",
    price: 20,
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?w=600",
  },
  {
    id: 3,
    category: "meat",
    name: "Kitfo",
    amharic: "ክትፎ",
    description:
      "Ethiopian steak tartare seasoned with mitmita and kibbeh",
    price: 24,
    image:
      "https://images.unsplash.com/photo-1558030006-450675393462?w=600",
  },
  {
    id: 4,
    category: "vegetarian",
    name: "Misir Wot",
    amharic: "ምስር ወጥ",
    description:
      "Spiced red lentils slow-cooked in berbere and niter kibbeh",
    price: 16,
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600",
  },
  {
    id: 5,
    category: "vegetarian",
    name: "Shiro",
    amharic: "ሽሮ",
    description:
      "Creamy roasted chickpea powder stew with Ethiopian spices",
    price: 15,
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600",
  },
  {
    id: 6,
    category: "vegetarian",
    name: "Gomen",
    amharic: "ጎመን",
    description:
      "Ethiopian collard greens sautéed with garlic and ginger",
    price: 14,
    image:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600",
  },
  {
    id: 7,
    category: "fasting",
    name: "Beyaynetu",
    amharic: "በያይነቱ",
    description:
      "Full fasting platter — misir, shiro, gomen, tikel gomen, and fosolia on injera",
    price: 19,
    image:
      "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=600",
  },
  {
    id: 8,
    category: "fasting",
    name: "Fosolia",
    amharic: "ፎሶሊያ",
    description:
      "Green beans and carrots stir-fried with onion and turmeric",
    price: 13,
    image:
      "https://images.unsplash.com/photo-1497888329096-51c27beff665?w=600",
  },
  {
    id: 9,
    category: "fasting",
    name: "Tikel Gomen",
    amharic: "ጥቅል ጎመን",
    description: "Spiced cabbage and potato — a fasting staple",
    price: 13,
    image:
      "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=600",
  },
  {
    id: 10,
    category: "drinks",
    name: "Tej",
    amharic: "ጠጅ",
    description:
      "Traditional Ethiopian honey wine, lightly sweet and aromatic",
    price: 9,
    image:
      "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=600",
  },
  {
    id: 11,
    category: "drinks",
    name: "Ethiopian Coffee",
    amharic: "የኢትዮጵያ ቡና",
    description:
      "Traditional jebena coffee ceremony — served in three rounds",
    price: 7,
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600",
  },
  {
    id: 12,
    category: "dessert",
    name: "Kategna",
    amharic: "ካተኛ",
    description:
      "Toasted injera brushed with kibbeh and berbere — a perfect finish",
    price: 8,
    image:
      "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600",
  },
];

export type MenuItem = (typeof menuItems)[number];
export type MenuCategory =
  | "meat"
  | "vegetarian"
  | "fasting"
  | "drinks"
  | "dessert";
