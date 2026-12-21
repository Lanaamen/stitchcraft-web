// ---------- CATEGORIES ----------
// value = what the API uses, label = what people see.
// hint = examples, so it's easy to know where something goes

export const categories = [
  { value: "Clothing", label: "Clothing", hint: "sweaters, cardigans, dresses" },
  { value: "Accessories", label: "Accessories", hint: "hats, mittens, socks, shawls, bags" },
  { value: "Home", label: "Home", hint: "blankets, pillows, baskets" },
  { value: "Toys", label: "Toys", hint: "amigurumi, dolls" },
  { value: "Pets", label: "Pets", hint: "dog sweaters, cat toys" },
  { value: "Other", label: "Other", hint: "granny squares, flowers, anything else" },
];

// Turns a value into the text people see
export function categoryLabel(value: string) {
  return categories.find((c) => c.value === value)?.label ?? value;
}
