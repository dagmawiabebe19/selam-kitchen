const unsplash = (id: string, w = 600) =>
  `https://images.unsplash.com/photo-${id}?w=${w}`;

export type MenuCategory = "appetizers" | "vegetarian" | "chicken_lamb" | "beef" | "drinks";

export interface MenuItem {
  name: string;
  description: string;
  price: string;
  image: string;
}

export const menuByCategory: Record<MenuCategory, MenuItem[]> = {
  appetizers: [
    { name: "Sambusa", description: "Crispy pastry filled with spiced lentils or beef. Served with dipping sauce.", price: "$8", image: unsplash("1567188040759-fb8a883dc6d8") },
    { name: "Shero, Tomato & Onion", description: "Ground chickpeas with fresh tomato and onion. Mild or hot.", price: "$8", image: unsplash("1546069901-ba9599a7e63c") },
    { name: "Spring Rolls", description: "Veggie spring rolls, crispy fried. Served with dipping sauce.", price: "$8", image: unsplash("1497888329096-51c27beff665") },
    { name: "Tomato Salad", description: "Chopped tomato, onion, green chili in olive oil and lemon dressing.", price: "$10", image: unsplash("1540189543-6e6f9926065e") },
    { name: "House Salad", description: "Tomato, lettuce, olive oil in house dressing.", price: "$10", image: unsplash("1512621776951-a57141f2eefd") },
  ],
  vegetarian: [
    { name: "Vegetarian Platter (1 person)", description: "A sampling of 8 vegetarian stews: Split Peas, Red Lentils, Shiro, Cabbage, Kale, Beet, Potato and Carrot. Served on injera.", price: "$18", image: unsplash("1476224203421-9ac39bcb3327") },
    { name: "Shuro with Kale", description: "Dried and ground chickpeas mixed with spices, served with kale and injera.", price: "$17", image: unsplash("1540420773420-3366772f4999") },
    { name: "Beets", description: "Fresh beets and potatoes cooked with onions and tomatoes.", price: "$15", image: unsplash("1455619452474-d2be8b1e70cd") },
    { name: "Split Peas", description: "Steamed peas with onions. Served with injera.", price: "$16", image: unsplash("1546069901-ba9599a7e63c") },
    { name: "Cabbage Wat", description: "Steamed cabbage with onions. Served with injera.", price: "$15", image: unsplash("1540420773420-3366772f4999") },
    { name: "Red Lentils Wat", description: "Stewed red lentils. Served with injera.", price: "$16", image: unsplash("1546069901-ba9599a7e63c") },
    { name: "Kale", description: "Steamed and delicately seasoned with garlic and ginger. Served with injera.", price: "$16", image: unsplash("1540420773420-3366772f4999") },
    { name: "Shuro Wat", description: "Dried and ground chickpeas mixed with delicious spices. Served with injera.", price: "$16", image: unsplash("1512621776951-a57141f2eefd") },
  ],
  chicken_lamb: [
    { name: "Chicken Tibs", description: "Chicken breast stewed in berbere, onion, garlic and ginger sauce. Served with injera.", price: "$23", image: unsplash("1567188040759-fb8a883dc6d8") },
    { name: "Special Ethio Chicken", description: "Two chicken legs slow-cooked with caramelized onions, berbere, garlic and ginger. Served with two boiled eggs and injera.", price: "$25", image: unsplash("1567188040759-fb8a883dc6d8") },
    { name: "Spicy Lamb Stewed", description: "Tender lamb slow cooked in a berbere, onion, garlic and ginger sauce.", price: "$23", image: unsplash("1544025162-d76694265947") },
    { name: "Lamb Stew", description: "Slow cooked lamb with curry, ginger and aromatic butter.", price: "$23", image: unsplash("1544025162-d76694265947") },
    { name: "Key Tibs", description: "Mild spicy slow cooked lamb with curry, ginger, garlic and aromatic butter.", price: "$25", image: unsplash("1544025162-d76694265947") },
    { name: "Special Lamb Tibs", description: "Lamb slow cooked with onions, ginger, garlic, jalapeños and aromatic butter.", price: "$23", image: unsplash("1544025162-d76694265947") },
    { name: "Half and Half Wat", description: "A platter of half spicy and half mild lamb stew.", price: "$25", image: unsplash("1544025162-d76694265947") },
    { name: "Rib Tibs (Chacha)", description: "Barbecue cubed tender lamb ribs mixed with onion, garlic, ginger and jalapeño.", price: "$25", image: unsplash("1544025162-d76694265947") },
  ],
  beef: [
    { name: "Special Lalibela Kitfo", description: "Ethiopia's version of steak tartare. Ground beef marinated in a spicy, buttery aromatic sauce. Raw or medium cooked.", price: "$23", image: unsplash("1558030006-450675393462") },
    { name: "Gored Gored", description: "Rare beef marinated in awaze and aromatic butter.", price: "$25", image: unsplash("1558030006-450675393462") },
    { name: "Kitfo Dulet", description: "Ground beef with red onion, jalapeño, ginger and garlic. Served with injera.", price: "$24", image: unsplash("1558030006-450675393462") },
    { name: "Quanta Firfir", description: "Air dried beef simmered with injera in berbere sauce. Served with yogurt.", price: "$25", image: unsplash("1558030006-450675393462") },
    { name: "Zilzil Tibs", description: "Slices of beef cooked with onions, zucchini, carrots and green pepper.", price: "$25", image: unsplash("1558030006-450675393462") },
    { name: "Titanic Tibs", description: "Beef barbecued with onions, garlic, ginger and jalapeño. Served with injera.", price: "$23", image: unsplash("1558030006-450675393462") },
    { name: "Family Platter (for 2)", description: "Spicy chicken stew, lamb stew, key wot and four vegetable dishes: spicy lentils, spinach, yellow split peas and cabbage. Served with injera.", price: "$54", image: unsplash("1567188040759-fb8a883dc6d8") },
    { name: "Lalibela Special (for 2)", description: "All inclusive: appetizer, 2 glasses of wine, dessert. Spicy chicken, lamb, ground beef, beet, red lentil, cabbage on injera.", price: "$74", image: unsplash("1567188040759-fb8a883dc6d8") },
  ],
  drinks: [
    { name: "Ethiopian Honey Wine (Tej)", description: "A mild, sweet wine made from honey and hops.", price: "Glass $12 / Bottle $40", image: unsplash("1510812431401-41d2bd2722f3") },
    { name: "Ethiopian Coffee Ceremony", description: "Whole pot for 2. Freshly roasted, ground and brewed tableside.", price: "$20", image: unsplash("1495474472287-4d71bcdd2085") },
    { name: "Espresso", description: "", price: "$3.50", image: unsplash("1495474472287-4d71bcdd2085") },
    { name: "Cappuccino", description: "", price: "$4", image: unsplash("1495474472287-4d71bcdd2085") },
    { name: "Fresh Ginger Tea", description: "", price: "$4", image: unsplash("1556679343-c1786e0a4602") },
    { name: "Mango Juice", description: "", price: "$4", image: unsplash("1600279464891-64dcfa58ee91") },
    { name: "Apple Juice", description: "", price: "$4", image: unsplash("1600279464891-64dcfa58ee91") },
    { name: "Heineken", description: "", price: "$7", image: unsplash("1608278898738-15a34cc7e8f4") },
    { name: "Corona", description: "", price: "$7", image: unsplash("1608278898738-15a34cc7e8f4") },
    { name: "Merlot (glass)", description: "", price: "$12", image: unsplash("1510812431401-41d2bd2722f3") },
  ],
};

export const menuCategories: MenuCategory[] = [
  "appetizers",
  "vegetarian",
  "chicken_lamb",
  "beef",
  "drinks",
];
