
export const generateRandomPrice = () => {
  return Math.floor(Math.random() * (3000 - 1000 + 1)) + 1000;
};

export const DRESS_NAMES = [
  "Summer Breeze Gown",
  "Floral Bloom Dress",
  "Evening Elegance",
  "Urban Chic Midi",
  "Classic Linen Wrap",
  "Bohemian Rhapsody",
  "Vintage Lace Mini",
  "Modern Silk Slip"
];

export const getRandomName = () => {
  return DRESS_NAMES[Math.floor(Math.random() * DRESS_NAMES.length)];
};
