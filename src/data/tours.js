// Static mock data — no backend/API. This array is owned by App.jsx and
// drilled down through TourList -> TourCard (and TourDetails) via props.
// Destinations are real places across northern Pakistan. Images are served
// from Unsplash rather than Wikimedia Commons — Commons is currently
// blocked for users browsing from inside Pakistan, even though it's freely
// licensed, so it isn't a reliable hotlink source for this audience.
// Prices are illustrative, in PKR, per person.

export const tours = [
  {
    id: "t01",
    title: "Mahodand Lake & Kalam Valley",
    location: "Kalam, Swat — KPK",
    region: "Khyber Pakhtunkhwa",
    image:
      "https://images.unsplash.com/photo-1500835556837-99ac94a94552?auto=format&fit=crop&w=800&q=80",
    price: 32000,
    duration: 3,
    difficulty: "Easy",
    rating: 4.8,
    reviews: 341,
    description:
      "A jeep trail along the Ushu River to the glacial blue of Mahodand Lake, with a night in Kalam bazaar and a stop at Ushu Forest on the way back.",
  },
  {
    id: "t02",
    title: "Malam Jabba Hill Station",
    location: "Malam Jabba, Swat — KPK",
    region: "Khyber Pakhtunkhwa",
    image:
      "https://images.unsplash.com/photo-1520962880247-cfaf541c8724?auto=format&fit=crop&w=800&q=80",
    price: 28000,
    duration: 3,
    difficulty: "Easy",
    rating: 4.6,
    reviews: 268,
    description:
      "Chairlift rides over pine-covered slopes at Pakistan's best-known hill resort, with day trips through Miandam and Fizagat Park along the Swat River.",
  },
  {
    id: "t03",
    title: "White Palace, Marghazar",
    location: "Marghazar, Swat — KPK",
    region: "Khyber Pakhtunkhwa",
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80",
    price: 18000,
    duration: 2,
    difficulty: "Easy",
    rating: 4.5,
    reviews: 156,
    description:
      "An overnight at the marble White Palace built in 1940 for Swat's first Wali, now a heritage hotel a short drive from Saidu Sharif.",
  },
  {
    id: "t04",
    title: "Fairy Meadows & Nanga Parbat",
    location: "Fairy Meadows, Gilgit-Baltistan",
    region: "Gilgit-Baltistan",
    image:
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80",
    price: 68000,
    duration: 5,
    difficulty: "Challenging",
    rating: 4.9,
    reviews: 189,
    description:
      "Jeep to Tattu, then a pine-forest trek up to Fairy Meadows for a face-to-face view of Nanga Parbat's Rakhiot Face at sunrise.",
  },
  {
    id: "t05",
    title: "Hunza Valley Circuit",
    location: "Karimabad, Hunza — Gilgit-Baltistan",
    region: "Gilgit-Baltistan",
    image:
      "https://images.unsplash.com/photo-1632133914376-83306e8f6eb1?auto=format&fit=crop&w=800&q=80",
    price: 78000,
    duration: 6,
    difficulty: "Moderate",
    rating: 4.9,
    reviews: 412,
    description:
      "Along the Karakoram Highway to Karimabad, with Baltit and Altit forts, apricot orchards, and views of Rakaposhi from the Eagle's Nest viewpoint.",
  },
  {
    id: "t06",
    title: "Skardu & Shangrila",
    location: "Skardu, Gilgit-Baltistan",
    region: "Gilgit-Baltistan",
    image:
      "https://images.unsplash.com/photo-1531065208531-4036c0dba3ca?auto=format&fit=crop&w=800&q=80",
    price: 85000,
    duration: 6,
    difficulty: "Moderate",
    rating: 4.8,
    reviews: 227,
    description:
      "Cold desert dunes at Sarfaranga, a boat out on Shangrila's Lower Kachura Lake, and a day trip toward the Deosai plains.",
  },
  {
    id: "t07",
    title: "Saif-ul-Malook Lake",
    location: "Naran, Kaghan Valley — KPK",
    region: "Khyber Pakhtunkhwa",
    image:
      "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=800&q=80",
    price: 40000,
    duration: 4,
    difficulty: "Moderate",
    rating: 4.7,
    reviews: 298,
    description:
      "A jeep track above Naran to the fairy-tale lake at the foot of Malika Parbat, with the Kaghan Valley's waterfalls on the way up.",
  },
  {
    id: "t08",
    title: "Neelum Valley Trail",
    location: "Neelum Valley, Azad Kashmir",
    region: "Azad Kashmir",
    image:
      "https://images.unsplash.com/photo-1589553416260-f586c8f1514f?auto=format&fit=crop&w=800&q=80",
    price: 55000,
    duration: 5,
    difficulty: "Moderate",
    rating: 4.7,
    reviews: 174,
    description:
      "The Neelum River road from Muzaffarabad up to Sharda and Kel, through pine forest villages known for walnut wood and river trout.",
  },
];

export const regions = [
  "All",
  "Khyber Pakhtunkhwa",
  "Gilgit-Baltistan",
  "Azad Kashmir",
];
export const difficulties = ["All", "Easy", "Moderate", "Challenging"];
