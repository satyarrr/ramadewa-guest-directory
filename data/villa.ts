// ✏️ EDIT SEMUA KONTEN DI SINI — tidak perlu sentuh kode lain.

export const villa = {
  name: "Ramadewa Villa",
  manager: "Kadek",
  wifi: { name: "Ask Villa Manager", password: "" },
  whatsapp: "6281299253581", // format internasional tanpa +
};

export const slides = [
  {
    image: "/images/hero-1.jpg",
    title: "Welcome to Ramadewa Villa",
    subtitle: "Your tropical Balinese sanctuary in Laksmana Estate, Seminyak",
  },
  {
    image: "/images/hero-2.jpg",
    title: "Lush gardens & private pool",
    subtitle: "Unwind in a serene compound steps from Seminyak Beach",
  },
  {
    image: "/images/hero-3.jpg",
    title: "Four private ensuite suites",
    subtitle: "Traditional Balinese charm paired with contemporary comfort",
  },
];

export const about = {
  title: "About Ramadewa Villa",
  paragraphs: [
    "Ramadewa Villa is a luxury four-bedroom private compound tucked away in a quiet lane within Seminyak's prestigious Laksmana Estate. Blending authentic Balinese architecture with modern comfort, each spacious bedroom suite features its own private ensuite bathroom and serene garden views.",
    "At the heart of the villa is a generous private swimming pool surrounded by lush tropical gardens, sun loungers, and high-ceilinged living and dining pavilions decorated with curated Indonesian pieces. A fully equipped modern kitchen, high-speed Wi-Fi, and dedicated villa staff ensure an effortless stay.",
    "You are just a three-to-five-minute walk from Seminyak Beach and Petitenget Beach, with Eat Street (Jalan Kayu Aya), La Lucciola, Ku De Ta, and Motel Mexicola right around the corner. Whenever you need assistance, our Villa Manager, Kadek, is ready to help.",
  ],
  info: [
    { label: "Location", value: "Laksmana Estate, Seminyak" },
    { label: "Check-in", value: "2:00 PM" },
    { label: "Check-out", value: "12:00 PM" },
    { label: "Quiet hours", value: "10:00 PM – 7:00 AM" },
    { label: "Villa Manager", value: "Kadek (+62 812-9925-3581)" },
  ],
  rules: [
    "No smoking inside the bedrooms",
    "Please turn off the AC when you leave the villa",
    "No parties or large events without prior approval",
    "Children must be supervised around the pool",
  ],
};

// Peta di-embed dari Google Maps lewat kata pencarian — tidak butuh API key.
// Ganti `query` dengan nama tempat + area, misalnya "Warung Eny Seminyak".
export const nearby = {
  title: "Recommendations nearby",
  tabs: [
    {
      id: "restaurant",
      label: "Restaurants",
      categories: [
        "Indonesian",
        "Asian",
        "Japanese",
        "Indian",
        "Italian",
        "Western",
        "Seafood",
      ],
    },
    {
      id: "cafe",
      label: "Coffee & Cafes",
      categories: ["Coffee", "Brunch", "Tea & dessert"],
    },
    {
      id: "nightlife",
      label: "Bars & Beach Clubs",
      categories: ["Beach club", "Bar", "Club"],
    },
  ],
  places: {
    restaurant: [
      // Indonesian
      {
        name: "Kaum",
        category: "Indonesian",
        note: "Dishes from across the archipelago, made for sharing, inside Potato Head",
        query: "Kaum Potato Head Seminyak",
      },
      {
        name: "Bambu Restaurant",
        category: "Indonesian",
        note: "Classic Indonesian dishes in a lush tropical pavilion",
        query: "Bambu Restaurant Petitenget Seminyak",
      },
      {
        name: "Merah Putih",
        category: "Indonesian",
        note: "Modern Indonesian with bold street-food flavours",
        query: "Merah Putih Petitenget Seminyak",
      },
      {
        name: "Sangsaka",
        category: "Indonesian",
        note: "Refined tasting menus with wood-fire cooking",
        query: "Sangsaka Restaurant Seminyak",
      },
      {
        name: "Warung Eropa",
        category: "Indonesian",
        note: "Balinese eatery famous for its crispy duck",
        query: "Warung Eropa Petitenget Seminyak",
      },
      {
        name: "Ayam Kedewatan",
        category: "Indonesian",
        note: "Spicy signature chicken with rich sambal and rice",
        query: "Ayam Kedewatan Seminyak",
      },
      {
        name: "Warung Nia",
        category: "Indonesian",
        note: "Local favourite for BBQ pork ribs and Balinese dishes",
        query: "Warung Nia Seminyak",
      },
      {
        name: "Biku",
        category: ["Indonesian", "Asian"],
        note: "Tea house in a Javanese joglo, with Indonesian comfort food and high tea",
        query: "Biku Seminyak",
      },

      // Asian
      {
        name: "Ginger Moon",
        category: "Asian",
        note: "Modern Asian share plates: duck buns, noodles, and cocktails",
        query: "Ginger Moon Seminyak",
      },
      {
        name: "Ling-Ling's",
        category: ["Asian", "Japanese"],
        note: "Colourful Korean-Japanese fusion, good for dinner with friends",
        query: "Ling-Ling's Petitenget Seminyak",
      },

      // Seafood
      {
        name: "Shrimpis",
        category: "Seafood",
        note: "Shrimp-focused menu, from grilled to butter-garlic",
        query: "Shrimpis Seminyak",
      },

      // Japanese
      {
        name: "Rayjin Teppanyaki",
        category: "Japanese",
        note: "Teppanyaki grill with premium cuts, sushi, and small plates",
        query: "Rayjin Teppanyaki Seminyak",
      },
      {
        name: "Kajin",
        category: "Japanese",
        note: "Intimate izakaya-style sushi bar with fresh sashimi",
        query: "Kajin Japanese Contemporary Sushi Seminyak",
      },
      {
        name: "Okuzono",
        category: "Japanese",
        note: "Charcoal-grilled dishes and sushi in a calm, minimalist setting",
        query: "Okuzono Japanese Seminyak",
      },
      {
        name: "Kenji Ramen",
        category: "Japanese",
        note: "Cosy ramen bar with rich broth, quick and satisfying",
        query: "Kenji Ramen Petitenget Seminyak",
      },
      {
        name: "Gyukatsu Tenjin",
        category: "Japanese",
        note: "Crispy beef cutlets cooked medium-rare on hot stones",
        query: "Gyukatsu Tenjin Seminyak",
      },

      // Indian
      {
        name: "Queen's Tandoor",
        category: "Indian",
        note: "Long-standing North Indian favourite: butter chicken, biryani, fresh naan",
        query: "Queen's Tandoor Seminyak",
      },
      {
        name: "Spice Mantraa",
        category: "Indian",
        note: "Modern Indian with bold curries, kebabs, and cocktails",
        query: "Spice Mantraa Petitenget Seminyak",
      },

      // Italian
      {
        name: "Mauri",
        category: "Italian",
        note: "Italian fine dining with local ingredients, ideal for a special evening",
        query: "Mauri Restaurant Seminyak",
      },
      {
        name: "Zia Tina",
        category: "Italian",
        note: "Home-style Italian with fresh pasta and wood-fired pizza",
        query: "Zia Tina Seminyak",
      },
      {
        name: "La Lucciola",
        category: ["Italian", "Seafood"],
        note: "Beachfront Italian-Mediterranean, best for sunset dinner",
        query: "La Lucciola Petitenget Seminyak",
      },
      {
        name: "Da Maria",
        category: "Italian",
        note: "Trattoria-style pizza and pasta that turns into a lively night",
        query: "Da Maria Seminyak",
      },

      // Western
      {
        name: "Boy'N'Cow",
        category: "Western",
        note: "Upscale steakhouse with dry-aged beef and a cocktail lounge",
        query: "Boy'N'Cow Seminyak",
      },
      {
        name: "The Forge Bali",
        category: "Western",
        note: "Gastropub with hearty comfort food, craft beer, and sports on screen",
        query: "The Forge Bali Seminyak",
      },
    ],

    cafe: [
      {
        name: "Revolver Espresso",
        category: "Coffee",
        note: "Seminyak's iconic coffee spot: dark, cool, and serious about beans",
        query: "Revolver Espresso Seminyak",
      },
      {
        name: "Expat. Roasters",
        category: "Coffee",
        note: "Specialty coffee with precise brewing in a clean, modern space",
        query: "Expat Roasters Seminyak",
      },
      {
        name: "Pison",
        category: ["Coffee", "Brunch"],
        note: "All-day cafe with strong coffee, creative brunch, and live music some nights",
        query: "Pison Petitenget Seminyak",
      },
      {
        name: "Coffee Cartel",
        category: ["Coffee", "Brunch"],
        note: "Artisan coffee and creative, health-smart breakfasts",
        query: "Coffee Cartel Seminyak",
      },
      {
        name: "Cafe Organic",
        category: "Brunch",
        note: "Plant-based cafe known for smoothie bowls and fresh salads",
        query: "Cafe Organic Petitenget Seminyak",
      },
      {
        name: "Sisterfields",
        category: ["Brunch", "Coffee"],
        note: "Relaxed all-day cafe loved for brunch and good coffee",
        query: "Sisterfields Seminyak",
      },
      {
        name: "Livingstone Cafe & Bakery",
        category: ["Brunch", "Coffee"],
        note: "Industrial-chic bakery with croissants, hearty breakfasts, and coffee",
        query: "Livingstone Cafe Bakery Petitenget Seminyak",
      },
      {
        name: "Kim Soo",
        category: ["Brunch", "Tea & dessert"],
        note: "Lifestyle boutique with a cafe: brunch, tacos, and homemade cakes",
        query: "Kim Soo Kayu Aya Seminyak",
      },
      {
        name: "32do",
        category: ["Tea & dessert", "Coffee"],
        note: "Korean-inspired cafe with pastries, desserts, and coffee",
        query: "32do Bali Seminyak",
      },
      {
        name: "John Hardy Signature Tea",
        category: "Tea & dessert",
        note: "Afternoon tea with pastries and premium teas in the John Hardy boutique",
        query: "John Hardy Signature Tea Seminyak",
      },
    ],

    nightlife: [
      {
        name: "Potato Head",
        category: ["Beach club", "Bar"],
        note: "Oceanfront venue for sunset views, music, and creative cocktails",
        query: "Potato Head Beach Club Seminyak",
      },
      {
        name: "Ku De Ta",
        category: ["Beach club", "Bar"],
        note: "Iconic oceanfront spot for sunset dining and DJs",
        query: "Ku De Ta Seminyak",
      },
      {
        name: "Mrs Sippy",
        category: "Beach club",
        note: "Pool club with diving platforms, cocktails, and day-to-night DJs",
        query: "Mrs Sippy Bali Seminyak",
      },
      {
        name: "ShiShi",
        category: "Club",
        note: "Multi-level venue with a lively club upstairs",
        query: "ShiShi Bar Petitenget Seminyak",
      },
      {
        name: "LMirror Lounge & Club",
        category: "Club",
        note: "Gothic-style club with striking interiors and international DJs",
        query: "LMirror Lounge Club Seminyak",
      },
      {
        name: "La Favela",
        category: ["Club", "Bar"],
        note: "Jungle-themed maze of vintage decor, hidden rooms, and dance floors",
        query: "La Favela Seminyak",
      },
      {
        name: "The Iron Fairies",
        category: "Bar",
        note: "Fairy-tale bar with live music and creative cocktails",
        query: "The Iron Fairies Bali Seminyak",
      },
      {
        name: "Motel Mexicola",
        category: "Bar",
        note: "Colourful Mexican cantina with tacos, tequila, and dancing",
        query: "Motel Mexicola Seminyak",
      },
    ],
  } as Record<
    string,
    {
      name: string;
      note: string;
      query: string;
      category?: string | string[];
      link?: string;
    }[]
  >,
};
