import type { offers } from "./site";

export type Tour = (typeof offers)[number];

const temple = {
  slug: "temple-of-the-sacred-tooth-relic",
  title: "Temple of the Sacred Tooth Relic",
  description:
    "Follow the moat and the white cloud wall to the octagonal tower beside Kandy’s old royal palace.",
  image: "temple-gate.webp",
  alt: "The octagonal tower and white cloud wall at the temple entrance",
  tour: "kandy-city-tour",
};
const lake = {
  slug: "kandy-lake",
  title: "Kandy Lake",
  description:
    "Walk a stretch of the shaded lakeside path and look across the water to the temple roofs.",
  image: "kandy-lake.jpg",
  alt: "Temple roofs among the trees on the far side of Kandy Lake",
  tour: "kandy-city-tour",
};
const gardens = {
  slug: "royal-botanical-gardens",
  title: "Royal Botanical Gardens",
  description:
    "Leave the tuk-tuk at the gate in Peradeniya and explore the orchid collection and long avenues of royal palms on foot.",
  image: "royal-botanical-gardens.jpg",
  alt: "A path lined with royal palms in Peradeniya",
  tour: "kandy-nature-tour",
};
const buddha = {
  slug: "bahirawakanda-buddha-statue",
  title: "Bahirawakanda",
  description:
    "Spot the white Buddha above Kandy, then take the climbing streets to the hilltop temple for a view back across town.",
  image: "bahirawakanda-buddha.jpg",
  alt: "Bahirawakanda’s white Buddha on the hill above Kandy Lake",
  tour: "kandy-city-tour",
};
const viewpoint = {
  slug: "kandy-viewpoint",
  title: "Kandy Viewpoint",
  description:
    "See the curve of the lake from Arthur’s Seat, with the city centre on one shore and green hills rising behind it.",
  image: "kandy-viewpoint.jpg",
  alt: "The lake, rooftops and distant hills seen from Arthur’s Seat",
  tour: "kandy-nature-tour",
};
const tea = {
  slug: "tea-plantations",
  title: "Kandy’s tea estates",
  description:
    "Watch the city streets give way to rows of tea bushes. Ask Theo where to pause for photographs along the hill roads.",
  image: "tea-estate.webp",
  alt: "Morning sun breaking through the trees on a Kandy tea estate",
  tour: "tea-and-countryside-tour",
};
export const kandyDestinations = [
  temple,
  gardens,
  tea,
  lake,
  buddha,
  viewpoint,
] as const;

export const itineraries: Record<
  Tour["slug"],
  { stops: { title: string; description: string }[]; photos: (typeof temple)[] }
> = {
  "kandy-city-tour": {
    stops: [
      lake,
      temple,
      {
        title: "Royal quarter",
        description:
          "Follow the palace walls back towards the old streets around Queen’s Hotel.",
      },
      buddha,
    ],
    photos: [lake, buddha],
  },
  "kandy-nature-tour": {
    stops: [
      gardens,
      {
        title: "Udawattakele Forest Sanctuary",
        description:
          "Make time for a walk under the forest canopy above the temple district.",
      },
      viewpoint,
    ],
    photos: [
      {
        ...gardens,
        image: "peradeniya-lawns.jpg",
        alt: "Sun on the lawns at Peradeniya",
      },
      viewpoint,
    ],
  },
  "tea-and-countryside-tour": {
    stops: [
      {
        title: "Hanthana hills",
        description:
          "Head out of Kandy on the road up towards the mountain ridge.",
      },
      tea,
      {
        title: "Ceylon Tea Museum",
        description:
          "Explore the story of Ceylon tea and the machinery once used to process the leaves.",
      },
    ],
    photos: [
      {
        ...tea,
        title: "Hanthana hills",
        image: "hanthana-kandy.jpg",
        alt: "Clouds over Hanthana’s green mountain ridge",
      },
      tea,
    ],
  },
  "custom-tuk-tuk-tour": {
    stops: [temple, gardens, viewpoint],
    photos: [temple, gardens],
  },
};
export const faqItems = [
  [
    "How long does a tour take?",
    "It depends on the stops you choose and how long you want to spend at each one. Tell Theo when you need to be back and ask for a time estimate before you decide.",
  ],
  [
    "Can Theo pick me up at my hotel?",
    "Request pickup from your Kandy hotel, villa or guesthouse. A neighbourhood or Google Maps link works too. Theo will confirm the meeting point, time and any extra charge for travel outside the centre.",
  ],
  [
    "Can I change the route or drop-off point?",
    "Choose the Custom Tuk Tuk Tour or add your preferred stops to any enquiry. You can request a different finish, such as Kandy Railway Station or a restaurant by the lake.",
  ],
  [
    "How many people fit in a tuk-tuk?",
    "Share the exact number of travellers and any luggage you’ll be carrying. Theo will confirm how many can travel comfortably and whether your group needs another tuk-tuk.",
  ],
  [
    "What does the price include?",
    "Ask for the total for your group and a breakdown of pickup and entrance fees. Check whether you’ll need to buy tickets separately at the temple, gardens or other stops.",
  ],
  [
    "How do I confirm and pay?",
    "Agree on the route, pickup time, total fare and payment method directly with Theo. Sending an enquiry leaves the trip unconfirmed until you hear back. There’s no payment on this site.",
  ],
  [
    "What should I bring?",
    "Bring water, comfortable shoes and a light rain layer. Pack clothing that covers your knees and shoulders if you plan to visit a temple.",
  ],
  [
    "What if it rains or I need to cancel?",
    "Message Theo as soon as your plans change. Ask about a different start time, sheltered stops or rescheduling. Check cancellation terms with Theo before confirming your tour.",
  ],
] as const;
