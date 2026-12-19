export const site = {
  name: "Theo Tuk Tuk Tours",
  shortName: "Theo",
  tagline: "Tuk Tuk Tours",
  title: "Local Tuk-Tuk Tours in Kandy, Sri Lanka",
  whatsappDisplay: "+94 77 119 2222",
  whatsappNumber: "94771192222",
  tripadvisorUrl:
    "https://www.tripadvisor.com/Attraction_Review-g304138-d32855638-Reviews-Theo_Tuk_Tuk_Tours-Kandy_Kandy_District_Central_Province.html",
  tripadvisorWriteUrl:
    "https://www.tripadvisor.com/UserReviewEdit-g304138-d32855638-Theo_Tuk_Tuk_Tours-Kandy_Kandy_District_Central_Province.html",
  location: "Kandy, Central Province, Sri Lanka",
  headline: "Discover Kandy by tuk-tuk.",
  description:
    "Explore lakeside temples, winding streets and tea hills on a tuk-tuk tour with Theo, your local guide in Kandy.",
  origin: process.env.SITE_URL || "http://localhost:3000",
};

export const offers = [
  {
    slug: "kandy-city-tour",
    category: "Heritage & City",
    title: "Kandy City Tour",
    description:
      "Follow the lake to the Temple of the Sacred Tooth Relic, then look back over the city from Bahirawakanda.",
    destinations: "Temple of the Sacred Tooth Relic, Kandy Lake, Bahirawakanda",
    duration: "Ask Theo",
    capacity: "Ask Theo",
    pickup: "Hotel pickup on request",
    pricing: "Ask for a price",
    image: "/images/kandy/temple-of-the-tooth.jpg",
    imageAlt:
      "Temple of the Sacred Tooth Relic beside the historic moat in Kandy",
    objectPosition: "center center",
  },
  {
    slug: "kandy-nature-tour",
    category: "Gardens & Views",
    title: "Kandy Nature Tour",
    description:
      "Visit the Royal Botanical Gardens in Peradeniya, Udawattakele forest sanctuary and scenic Kandy viewpoints.",
    destinations:
      "Royal Botanical Gardens (Peradeniya), Udawattakele, Kandy Viewpoint",
    duration: "Ask Theo",
    capacity: "Ask Theo",
    pickup: "Hotel pickup on request",
    pricing: "Ask for a price",
    image: "/images/kandy/royal-botanical-gardens.jpg",
    imageAlt:
      "Royal Palm Avenue at Royal Botanical Gardens Peradeniya in Kandy",
    objectPosition: "center 42%",
  },
  {
    slug: "tea-and-countryside-tour",
    category: "Hills & Tea",
    title: "Tea & Countryside Tour",
    description:
      "Take the winding road up to Hanthana for tea gardens, mountain views and a visit to the Ceylon Tea Museum.",
    destinations: "Kandy Tea Plantations, Hanthana Hills, Ceylon Tea Museum",
    duration: "Ask Theo",
    capacity: "Ask Theo",
    pickup: "Hotel pickup on request",
    pricing: "Ask for a price",
    image: "/images/kandy/kandy-tea-plantations.jpg",
    imageAlt:
      "Lush terraced tea plantations on the hills near Kandy, Sri Lanka",
    objectPosition: "center center",
  },
  {
    slug: "custom-tuk-tuk-tour",
    category: "Tailored Route",
    title: "Custom Tuk Tuk Tour",
    description:
      "Pick the sights you most want to see. Theo can help you fit them into a route that works with your start time.",
    destinations:
      "Tailored Kandy landmarks, viewpoints & preferred local stops",
    duration: "Flexible by route",
    capacity: "Ask Theo",
    pickup: "Hotel or meeting point",
    pricing: "Ask for a price",
    image: "/images/kandy/kandy-tuk-tuk.jpg",
    imageAlt: "Classic green local tuk-tuk ready for a custom tour in Kandy",
    objectPosition: "center 55%",
  },
] as const;
