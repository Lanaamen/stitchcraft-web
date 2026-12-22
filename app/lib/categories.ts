// ---------- CATEGORIES ----------
// value = what the API uses, label = what people see,
// hint = examples so it's easy to pick, icon = my drawing for it

export const categories = [
  { value: "Clothing", label: "Clothing", hint: "sweaters, cardigans, dresses", icon: "/images/icons/clothing.png" },
  { value: "Accessories", label: "Accessories", hint: "hats, mittens, socks, shawls, bags", icon: "/images/icons/accessories.png" },
  { value: "Home", label: "Home", hint: "blankets, pillows, baskets", icon: "/images/icons/home.png" },
  { value: "Toys", label: "Toys", hint: "amigurumi, dolls", icon: "/images/icons/toys.png" },
  { value: "Pets", label: "Pets", hint: "dog sweaters, cat toys", icon: "/images/icons/pets.png" },
  { value: "Other", label: "Other", hint: "granny squares, flowers, anything else", icon: "/images/yarn-colored.png" },
];

// Turns a value into the text people see
export function categoryLabel(value: string) {
  return categories.find((c) => c.value === value)?.label ?? value;
}

// The drawing for a category, the pink yarn ball if something is missing
export function categoryIcon(value: string) {
  return categories.find((c) => c.value === value)?.icon ?? "/images/yarn-colored.png";
}
