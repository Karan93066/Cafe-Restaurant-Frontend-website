import { FaInstagram, FaFacebookF, FaPinterestP, FaXTwitter } from "react-icons/fa6";
// FaTripadvisor was removed from the FA6 free icon set, so it's pulled from
// the legacy "fa" (Font Awesome 5) set, which react-icons still ships.
import { FaTripadvisor } from "react-icons/fa";

/**
 * Single source of truth for every piece of dynamic content on the site.
 * Components should always read from this file instead of hard-coding copy,
 * prices, images, or links, so the entire site can be re-themed or re-branded
 * by editing this object alone.
 */
export const siteConfig = {
  name: "Ember & Oak",
  legalName: "Ember & Oak Cafe & Kitchen LLC",
  shortName: "Ember & Oak",
  tagline: "Wood-Fired Flavor, Poured With Soul",
  description:
    "Ember & Oak is a premium cafe & kitchen in San Francisco serving wood-fired, seasonal plates, slow-brewed coffee and handcrafted cocktails in a warm, intimate dining room.",
  url: "https://www.emberandoak.com",
  locale: "en_US",
  establishedYear: 2014,
  priceRange: "$$$",
  cuisines: ["Contemporary American", "Wood-Fired", "Cafe"],
  keywords: [
    "premium restaurant San Francisco",
    "wood fired kitchen",
    "fine dining cafe",
    "specialty coffee bar",
    "farm to table restaurant",
    "best brunch San Francisco",
    "craft cocktail bar",
    "private dining events",
  ],
  ogImage:
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&h=630&auto=format&fit=crop",
  twitterHandle: "@emberandoak",
  themeColor: {
    light: "#F3ECE2",
    dark: "#160F0B",
  },

  contact: {
    phoneDisplay: "+1 (415) 555-0142",
    phoneHref: "tel:+14155550142",
    whatsappHref: "https://wa.me/14155550142",
    email: "reservations@emberandoak.com",
    address: {
      line1: "248 Hawthorne Lane",
      line2: "Pacific Heights",
      city: "San Francisco",
      state: "CA",
      zip: "94115",
      country: "USA",
      full: "248 Hawthorne Lane, Pacific Heights, San Francisco, CA 94115",
      lat: 37.7925,
      lng: -122.4382,
      directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=37.7925,-122.4382",
      embedUrl: "https://maps.google.com/maps?q=37.7925,-122.4382&z=15&output=embed",
    },
  },

  hours: [
    { day: "Monday", opens: "08:00", closes: "21:00", label: "8:00 AM – 9:00 PM" },
    { day: "Tuesday", opens: "08:00", closes: "21:00", label: "8:00 AM – 9:00 PM" },
    { day: "Wednesday", opens: "08:00", closes: "21:00", label: "8:00 AM – 9:00 PM" },
    { day: "Thursday", opens: "08:00", closes: "22:00", label: "8:00 AM – 10:00 PM" },
    { day: "Friday", opens: "08:00", closes: "23:00", label: "8:00 AM – 11:00 PM" },
    { day: "Saturday", opens: "09:00", closes: "23:00", label: "9:00 AM – 11:00 PM" },
    { day: "Sunday", opens: "09:00", closes: "20:00", label: "9:00 AM – 8:00 PM" },
  ],

  social: [
    { name: "Instagram", href: "https://instagram.com/emberandoak", icon: FaInstagram },
    { name: "Facebook", href: "https://facebook.com/emberandoak", icon: FaFacebookF },
    { name: "X", href: "https://x.com/emberandoak", icon: FaXTwitter },
    { name: "TripAdvisor", href: "https://tripadvisor.com/emberandoak", icon: FaTripadvisor },
    { name: "Pinterest", href: "https://pinterest.com/emberandoak", icon: FaPinterestP },
  ],

  nav: [
    { label: "Home", href: "/" },
    { label: "Menu", href: "/menu" },
    { label: "About", href: "/about" },
    { label: "Gallery", href: "/gallery" },
    { label: "Reservations", href: "/reservations" },
    { label: "Contact", href: "/contact" },
  ],

  ctas: {
    reservation: { label: "Reserve a Table", href: "/reservations" },
    menu: { label: "View Menu", href: "/menu" },
    gallery: { label: "View Full Gallery", href: "/gallery" },
    about: { label: "Read Our Story", href: "/about" },
  },

  hero: {
    eyebrow: "Est. 2014 · Farm to Table",
    lines: ["Wood-Fired Flavor,", "Poured With Soul."],
    emphasisWord: "Soul.",
    subtitle:
      "An intimate cafe & kitchen serving seasonal plates, slow-brewed coffee and handcrafted cocktails in the heart of San Francisco.",
    images: [
      {
        src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2000&auto=format&fit=crop",
        alt: "Warmly lit dining room at Ember & Oak",
      },
      {
        src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=2000&auto=format&fit=crop",
        alt: "Moody bar nook glowing at dusk",
      },
      {
        src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2000&auto=format&fit=crop",
        alt: "Table set for an intimate dinner",
      },
    ],
  },

  stats: [
    { id: 1, label: "Years of Craft", value: 12, suffix: "+" },
    { id: 2, label: "Signature Dishes", value: 48, suffix: "" },
    { id: 3, label: "Happy Guests", value: 25000, suffix: "+" },
    { id: 4, label: "Awards Won", value: 9, suffix: "" },
  ],

  about: {
    eyebrow: "Our Story",
    title: "A Table Built On Fire, Patience & Flavor",
    subtitle: "Twelve years of fire, family, and food that means something.",
    paragraphs: [
      "Ember & Oak began in 2014 as a single wood-fired oven and a handful of regulars who kept returning for the smoke and the company. There was no grand plan, just a belief that real fire makes food taste like it means something.",
      "Today the kitchen still runs on the same principle: source honestly, cook over real oak flame, and never rush a plate that deserves patience. Every menu changes with the seasons, but the fire in the dining room never goes out.",
      "What started as one oven has grown into a full kitchen and bar, but the rule hasn't changed: nothing leaves the pass that the cooks wouldn't serve their own families. That's still the only review that matters to us.",
    ],
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1400&auto=format&fit=crop",
    bannerImage:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2400&auto=format&fit=crop",
    bannerImageAlt: "Wood-fired oven glowing in the Ember & Oak kitchen",
    chef: {
      name: "Adrian Moreau",
      role: "Executive Chef & Founder",
      image:
        "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=900&auto=format&fit=crop",
      quote:
        "Fire forgives nothing and rewards everything. That tension is the whole point of this kitchen.",
      bio:
        "Adrian learned to cook standing on a milk crate beside his grandmother's wood stove outside Lyon, and never really left the fire. After a decade working pastry-to-savory across European kitchens, he landed in San Francisco with one idea: open a place where the oven is the centerpiece, not an afterthought.",
      credentials: [
        "Trained in classical French technique across kitchens in Lyon and Paris",
        "Sous Chef, Maison Brûlée — San Francisco (2010–2014)",
        "Founder & Executive Chef, Ember & Oak (2014–Present)",
        "Named one of the Bay Area's '30 Chefs to Watch'",
      ],
    },
  },

  features: [
    {
      title: "Wood-Fired Kitchen",
      description: "Every main is finished over an open oak flame for natural char and depth.",
      icon: "Flame",
    },
    {
      title: "Locally Sourced",
      description: "Produce and proteins are sourced from growers and purveyors within 100 miles.",
      icon: "Leaf",
    },
    {
      title: "Award-Winning Team",
      description: "Recognized by regional culinary guilds for nine consecutive years running.",
      icon: "ChefHat",
    },
    {
      title: "Specialty Coffee Bar",
      description: "Single-origin beans roasted weekly and pulled by baristas who treat espresso as a craft.",
      icon: "Coffee",
    },
  ],

  menu: {
    eyebrow: "The Menu",
    title: "Seasonal Plates, Cooked Over Real Fire",
    subtitle: "A living menu that shifts with the seasons, always finished over oak.",
    bannerImage: "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?q=80&w=2400&auto=format&fit=crop",
    bannerImageAlt: "Wood-fired Margherita pizza fresh from the oven",
    categories: [
      {
        id: "breakfast",
        name: "Breakfast & Brunch",
        description: "Slow mornings starting with wood-fired warmth and a proper cup of coffee.",
        icon: "Coffee",
        items: [
          {
            id: "wood-fired-shakshuka",
            name: "Wood-Fired Shakshuka",
            description: "Simmered tomatoes, charred peppers and baked eggs, finished with smoked paprika oil and torn herbs.",
            price: 16,
            image: "https://images.unsplash.com/photo-1551218808-94e220e084d2?q=80&w=800&auto=format&fit=crop",
            tags: ["Vegetarian", "Spicy"],
            popular: true,
          },
          {
            id: "brioche-french-toast",
            name: "Brioche French Toast",
            description: "Thick-cut brioche caramelized in brown butter, topped with mascarpone and warm maple.",
            price: 15,
            image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800&auto=format&fit=crop",
            tags: ["Sweet"],
            popular: false,
          },
          {
            id: "avocado-burrata-toast",
            name: "Avocado & Burrata Toast",
            description: "Sourdough, crushed avocado, creamy burrata, chili crunch and a citrus drizzle.",
            price: 14,
            image: "https://images.unsplash.com/photo-1481833761820-0509d3217039?q=80&w=800&auto=format&fit=crop",
            tags: ["Vegetarian"],
            popular: true,
          },
          {
            id: "smoked-salmon-bagel",
            name: "Smoked Salmon Bagel",
            description: "House-cured salmon, whipped herb cream cheese, pickled onion and capers on a toasted bagel.",
            price: 17,
            image: "https://images.unsplash.com/photo-1432139509613-5c4255815697?q=80&w=800&auto=format&fit=crop",
            tags: ["Pescatarian"],
            popular: false,
          },
        ],
      },
      {
        id: "starters",
        name: "Starters & Small Plates",
        description: "Shareable bites built for the table, big on flavor, built for lingering.",
        icon: "Soup",
        items: [
          {
            id: "charred-octopus",
            name: "Charred Octopus",
            description: "Fire-kissed octopus over smoked paprika potatoes with a lemon-caper salsa verde.",
            price: 19,
            image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=800&auto=format&fit=crop",
            tags: ["Gluten-Free", "Chef's Pick"],
            popular: true,
          },
          {
            id: "burrata-heirloom-tomato",
            name: "Burrata & Heirloom Tomato",
            description: "Creamy burrata, heirloom tomatoes, basil oil and aged balsamic.",
            price: 16,
            image: "https://images.unsplash.com/photo-1551218808-94e220e084d2?q=80&w=800&auto=format&fit=crop",
            tags: ["Vegetarian"],
            popular: false,
          },
          {
            id: "crispy-pork-belly",
            name: "Crispy Pork Belly Bites",
            description: "Slow-braised pork belly, flash-fried and glazed with a tamarind-chili reduction.",
            price: 17,
            image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=800&auto=format&fit=crop",
            tags: ["Gluten-Free"],
            popular: true,
          },
          {
            id: "truffle-arancini",
            name: "Truffle Arancini",
            description: "Crisp risotto fritters with black truffle, taleggio and a saffron aioli.",
            price: 15,
            image: "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?q=80&w=800&auto=format&fit=crop",
            tags: ["Vegetarian"],
            popular: false,
          },
        ],
      },
      {
        id: "mains",
        name: "Wood-Fired Mains",
        description: "The heart of the kitchen, finished over real oak flame.",
        icon: "Flame",
        items: [
          {
            id: "dry-aged-ribeye",
            name: "Dry-Aged Ribeye",
            description: "14-day dry-aged ribeye finished over oak with bone marrow butter and charred shallot.",
            price: 48,
            image: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?q=80&w=800&auto=format&fit=crop",
            tags: ["Gluten-Free", "Chef's Pick"],
            popular: true,
          },
          {
            id: "whole-roasted-branzino",
            name: "Whole Roasted Branzino",
            description: "Whole branzino roasted over open flame with fennel, citrus and chili oil.",
            price: 36,
            image: "https://images.unsplash.com/photo-1432139509613-5c4255815697?q=80&w=800&auto=format&fit=crop",
            tags: ["Gluten-Free", "Pescatarian"],
            popular: false,
          },
          {
            id: "wood-fired-margherita",
            name: "Wood-Fired Margherita Pizza",
            description: "San Marzano tomato, fresh mozzarella, basil and a blistered sourdough crust.",
            price: 22,
            image: "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?q=80&w=800&auto=format&fit=crop",
            tags: ["Vegetarian"],
            popular: true,
          },
          {
            id: "braised-short-rib",
            name: "Braised Short Rib",
            description: "48-hour braised short rib over smoked cauliflower puree with red wine jus.",
            price: 34,
            image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800&auto=format&fit=crop",
            tags: ["Gluten-Free"],
            popular: false,
          },
        ],
      },
      {
        id: "desserts",
        name: "Desserts",
        description: "A quiet, sweet finish to a meal built around fire and patience.",
        icon: "CakeSlice",
        items: [
          {
            id: "basque-burnt-cheesecake",
            name: "Basque Burnt Cheesecake",
            description: "Caramelized crust, impossibly creamy center, served with macerated berries.",
            price: 12,
            image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800&auto=format&fit=crop",
            tags: ["Vegetarian"],
            popular: true,
          },
          {
            id: "dark-chocolate-fondant",
            name: "Dark Chocolate Fondant",
            description: "Warm molten chocolate cake with salted caramel ice cream and cocoa nib crunch.",
            price: 13,
            image: "https://images.unsplash.com/photo-1432139509613-5c4255815697?q=80&w=800&auto=format&fit=crop",
            tags: ["Vegetarian"],
            popular: false,
          },
          {
            id: "salted-caramel-tart",
            name: "Salted Caramel Tart",
            description: "Buttery shortbread, salted caramel custard and a torched meringue finish.",
            price: 11,
            image: "https://images.unsplash.com/photo-1551218808-94e220e084d2?q=80&w=800&auto=format&fit=crop",
            tags: ["Vegetarian"],
            popular: false,
          },
          {
            id: "affogato",
            name: "Affogato",
            description: "House-made vanilla gelato drowned in a shot of single-origin espresso.",
            price: 9,
            image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=800&auto=format&fit=crop",
            tags: ["Vegetarian", "Gluten-Free"],
            popular: false,
          },
        ],
      },
      {
        id: "drinks",
        name: "Coffee & Craft Drinks",
        description: "Single-origin coffee by day, considered cocktails by night.",
        icon: "Wine",
        items: [
          {
            id: "single-origin-espresso",
            name: "Single-Origin Espresso",
            description: "Rotating single-origin beans, roasted weekly and pulled to order.",
            price: 4.5,
            image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=800&auto=format&fit=crop",
            tags: ["Vegan"],
            popular: false,
          },
          {
            id: "velvet-honey-latte",
            name: "Velvet Honey Latte",
            description: "Steamed milk, espresso and wildflower honey over a cinnamon dusting.",
            price: 6,
            image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=800&auto=format&fit=crop",
            tags: ["Vegetarian"],
            popular: true,
          },
          {
            id: "smoked-old-fashioned",
            name: "Smoked Old Fashioned",
            description: "Bourbon, smoked maple, bitters and orange oil, finished tableside with cedar smoke.",
            price: 16,
            image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=800&auto=format&fit=crop",
            tags: ["Spirit-Forward"],
            popular: true,
          },
          {
            id: "botanical-spritz",
            name: "Botanical Spritz",
            description: "Gin, elderflower, prosecco and fresh thyme over hand-cut ice.",
            price: 14,
            image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=800&auto=format&fit=crop",
            tags: ["Spirit-Forward"],
            popular: false,
          },
        ],
      },
    ],
  },

  gallery: [
    {
      id: "gallery-1",
      src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&h=800&auto=format&fit=crop",
      alt: "Main dining room bathed in warm evening light",
      category: "Interior",
      width: 1200,
      height: 800,
    },
    {
      id: "gallery-2",
      src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=900&h=1200&auto=format&fit=crop",
      alt: "Bar nook with low amber lighting",
      category: "Interior",
      width: 900,
      height: 1200,
    },
    {
      id: "gallery-3",
      src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1000&h=1000&auto=format&fit=crop",
      alt: "Table set for an intimate dinner",
      category: "Interior",
      width: 1000,
      height: 1000,
    },
    {
      id: "gallery-4",
      src: "https://images.unsplash.com/photo-1551218808-94e220e084d2?q=80&w=900&h=1150&auto=format&fit=crop",
      alt: "Chef's seasonal tasting plate",
      category: "Food",
      width: 900,
      height: 1150,
    },
    {
      id: "gallery-5",
      src: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?q=80&w=1200&h=800&auto=format&fit=crop",
      alt: "Dry-aged steak finished tableside",
      category: "Food",
      width: 1200,
      height: 800,
    },
    {
      id: "gallery-6",
      src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1000&h=1000&auto=format&fit=crop",
      alt: "Hand-rolled pasta in brown butter",
      category: "Food",
      width: 1000,
      height: 1000,
    },
    {
      id: "gallery-7",
      src: "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?q=80&w=900&h=1300&auto=format&fit=crop",
      alt: "Wood-fired Margherita fresh from the oven",
      category: "Food",
      width: 900,
      height: 1300,
    },
    {
      id: "gallery-8",
      src: "https://images.unsplash.com/photo-1481833761820-0509d3217039?q=80&w=1200&h=900&auto=format&fit=crop",
      alt: "Heirloom tomato and burrata salad",
      category: "Food",
      width: 1200,
      height: 900,
    },
    {
      id: "gallery-9",
      src: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=900&h=1200&auto=format&fit=crop",
      alt: "Latte art at the espresso bar",
      category: "Drinks",
      width: 900,
      height: 1200,
    },
    {
      id: "gallery-10",
      src: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=1100&h=850&auto=format&fit=crop",
      alt: "Smoked Old Fashioned served tableside",
      category: "Drinks",
      width: 1100,
      height: 850,
    },
  ],

  testimonials: [
    {
      id: "t1",
      name: "Sophia Bennett",
      role: "Local Food Critic",
      rating: 5,
      comment:
        "Every dish here feels intentional, from the char on the octopus to the warmth of the room itself. It's the kind of place you bring people you actually like.",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b531c9?q=80&w=300&auto=format&fit=crop",
    },
    {
      id: "t2",
      name: "Daniel Reyes",
      role: "Regular Guest",
      rating: 5,
      comment:
        "The wood-fired ribeye alone is worth the trip, but it's the staff who make us come back every month.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop",
    },
    {
      id: "t3",
      name: "Amara Whitfield",
      role: "Travel & Lifestyle Writer",
      rating: 4.8,
      comment:
        "A rare spot that nails brunch and dinner with the same care. The honey latte alone deserves its own fan club.",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop",
    },
    {
      id: "t4",
      name: "James Caldwell",
      role: "Anniversary Guest",
      rating: 5,
      comment:
        "We celebrated ten years here and the team treated it like their own milestone. Unforgettable evening from start to dessert.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300&auto=format&fit=crop",
    },
    {
      id: "t5",
      name: "Priya Anand",
      role: "Food & Wine Enthusiast",
      rating: 5,
      comment:
        "The cocktail list is as thoughtful as the menu. The Smoked Old Fashioned might be the best version I've had in the city.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=300&auto=format&fit=crop",
    },
    {
      id: "t6",
      name: "Marcus Tillman",
      role: "Neighborhood Regular",
      rating: 4.9,
      comment:
        "Consistently excellent. I've never had an off night here, and the brunch line on Sundays says I'm not alone.",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=300&auto=format&fit=crop",
    },
  ],

  reservation: {
    partySizes: ["1", "2", "3", "4", "5", "6"],
    largPartyThreshold: 7,
    timeSlots: [
      "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM",
      "5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM",
    ],
    occasions: ["None", "Birthday", "Anniversary", "Date Night", "Business Meal", "Family Gathering", "Other"],
    policy:
      "Reservations are held for 15 minutes past the booked time. For parties of 7 or more, please contact us directly via WhatsApp or phone.",
    depositNote: "No credit card required to book. We simply ask for 24-hour notice on cancellations.",
  },

  reservationPage: {
    eyebrow: "Book a Table",
    title: "Reserve Your Evening",
    subtitle: "Secure your seat by the fire. Walk-ins are always welcome, but the best spots go fast.",
    bannerImage: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2400&auto=format&fit=crop",
    bannerImageAlt: "Candlelit table set for an intimate dinner at Ember & Oak",
    sideImage: "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1200&auto=format&fit=crop",
    sideImageAlt: "Evening service at the bar",
    whatsappNote: "Prefer messaging? Tap the WhatsApp button and we will confirm your booking within the hour.",
  },

  contactPage: {
    eyebrow: "Get In Touch",
    title: "We'd Love To Hear From You",
    subtitle: "Questions, press enquiries, private events, or just a note — the team reads every message.",
    bannerImage: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2400&auto=format&fit=crop",
    bannerImageAlt: "The warmly lit dining room at Ember & Oak",
    subjects: [
      "General Enquiry",
      "Private Dining & Events",
      "Press & Media",
      "Careers",
      "Feedback",
      "Other",
    ],
    faqs: [
      {
        q: "Do you take walk-ins?",
        a: "Yes — walk-ins are always welcome at the bar and any open tables. We recommend booking ahead for weekends and Friday evenings.",
      },
      {
        q: "Do you cater to dietary requirements?",
        a: "Absolutely. Our kitchen handles vegetarian, vegan, gluten-free and most allergen requests. Please mention yours in your reservation notes or message us beforehand.",
      },
      {
        q: "Can I host a private event?",
        a: "We offer full private dining for groups of 10–40. Send us a message using the 'Private Dining & Events' subject and we'll get back within 24 hours.",
      },
      {
        q: "Is there parking nearby?",
        a: "Street parking is available on Hawthorne Lane. The nearest garage is Sutter-Stockton, a 6-minute walk. We recommend ride-share for weekend evenings.",
      },
    ],
  },

  /* Homepage section copy — eyebrow/title/subtitle for each homepage block. */
  featuredDishes: {
    eyebrow: "Chef's Selection",
    title: "Dishes Worth The Trip",
    subtitle: "A handful of plates our regulars order again and again.",
  },

  whyChooseUs: {
    eyebrow: "Why Ember & Oak",
    title: "Cooking With Intention",
    subtitle: "Four principles that haven't changed since the day the first oven was lit.",
  },

  team: [
    {
      id: "team-1",
      name: "Adrian Moreau",
      role: "Executive Chef & Founder",
      bio: "Trained in Lyon and Paris, Adrian brought a decade of European kitchen experience to San Francisco and never looked back. He still tastes every sauce personally before service.",
      image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=600&auto=format&fit=crop",
    },
    {
      id: "team-2",
      name: "Priya Nair",
      role: "Head of Pastry",
      bio: "Priya spent four years at a celebrated Parisian patisserie before joining Ember & Oak at opening. Her desserts consistently outsell everything else on the menu.",
      image: "https://images.unsplash.com/photo-1607631568010-a87245c0daf8?q=80&w=600&auto=format&fit=crop",
    },
    {
      id: "team-3",
      name: "Marco Silva",
      role: "Bar Director",
      bio: "A former bartender at three James Beard-nominated bars, Marco created the cocktail program from scratch in 2015 and has won two Bay Area spirits awards since.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600&auto=format&fit=crop",
    },
    {
      id: "team-4",
      name: "Yumi Tanaka",
      role: "Front of House Manager",
      bio: "Yumi sets the tone every single evening. She memorises returning guests' preferences and runs a floor that feels unhurried even when fully booked.",
      image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=600&auto=format&fit=crop",
    },
    {
      id: "team-5",
      name: "Daniel Osei",
      role: "Sous Chef",
      bio: "Daniel came up through the Ember & Oak line and earned his sous chef role in 2019. He drives the daily specials, pushing the kitchen to stay curious every service.",
      image: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?q=80&w=600&auto=format&fit=crop",
    },
    {
      id: "team-6",
      name: "Camille Renard",
      role: "Sommelier",
      bio: "Certified by the Court of Master Sommeliers, Camille built a wine list that punches well above the restaurant's price range — her natural wine pairings are a destination in themselves.",
      image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?q=80&w=600&auto=format&fit=crop",
    },
  ],

  awards: [
    {
      id: "award-1",
      year: "2024",
      title: "Best New Menu, San Francisco Chronicle",
      body: "San Francisco Chronicle",
      description: "Awarded for the autumn seasonal tasting menu, praised for its restraint and technical precision.",
    },
    {
      id: "award-2",
      year: "2023",
      title: "One Michelin Star",
      body: "Michelin Guide",
      description: "Recognised for consistent excellence, creativity and a dining experience that rewards return visits.",
    },
    {
      id: "award-3",
      year: "2022",
      title: "Outstanding Bar Program",
      body: "Bay Area Bar Awards",
      description: "Marco Silva's wood-smoke-influenced cocktail menu cited as one of the most creative in the Bay Area.",
    },
    {
      id: "award-4",
      year: "2021",
      title: "Best Chef, Bay Area",
      body: "Eater SF Awards",
      description: "Adrian Moreau recognised for sustained culinary vision through an especially challenging year for hospitality.",
    },
    {
      id: "award-5",
      year: "2019",
      title: "Top 10 New Restaurants",
      body: "Bon Appétit",
      description: "Named among the country's most exciting dining destinations for the third consecutive year.",
    },
    {
      id: "award-6",
      year: "2017",
      title: "Best Wood-Fired Kitchen",
      body: "SF Weekly",
      description: "The wood-fired oven program highlighted as a benchmark for fire-driven cooking on the West Coast.",
    },
  ],

  timeline: [
    {
      id: "tl-1",
      year: "2014",
      title: "The First Fire",
      description: "Adrian converts a former print shop on Hawthorne Lane, installs a single wood-fired oven, and opens with a twelve-item menu. The first night sells out.",
    },
    {
      id: "tl-2",
      year: "2015",
      title: "Bar Program Launches",
      description: "Marco Silva joins and builds a cocktail menu from scratch. The bar becomes a destination in its own right within six months.",
    },
    {
      id: "tl-3",
      year: "2016",
      title: "First Major Press",
      description: "The San Francisco Chronicle names Ember & Oak one of the city's 'essential restaurants'. Reservations fill out three weeks in advance overnight.",
    },
    {
      id: "tl-4",
      year: "2018",
      title: "Kitchen Expansion",
      description: "A second oven and a dedicated pastry station are added. Priya Nair's dessert program launches, quickly becoming the most-photographed part of the meal.",
    },
    {
      id: "tl-5",
      year: "2020",
      title: "Adapting Through Uncertainty",
      description: "The team pivots to a weekly wood-fired takeaway box during closures, delivering 600 meals a week at cost to keep kitchen staff employed.",
    },
    {
      id: "tl-6",
      year: "2021",
      title: "Full Dining Room Returns",
      description: "Reopening is met with an outpouring of support. The tasting menu sells out for eight weeks straight. Adrian Moreau wins Eater SF's Best Chef award.",
    },
    {
      id: "tl-7",
      year: "2023",
      title: "Michelin Star",
      description: "Ember & Oak receives its first Michelin star — an acknowledgement that the original goal of making food taste like it means something has been achieved.",
    },
    {
      id: "tl-8",
      year: "2024",
      title: "A Decade and Counting",
      description: "Ten years after the first fire, the same oven still runs every service. The menu changes constantly. The room fills every night. The work continues.",
    },
  ],

  galleryPreview: {
    eyebrow: "Inside The Room",
    title: "A Glimpse Before You Arrive",
    subtitle: "The dining room, the bar, and the plates that keep people coming back.",
  },

  galleryPage: {
    eyebrow: "The Gallery",
    title: "A Closer Look Around The Room",
    subtitle: "Every corner, every plate, every pour — browse the moments that make a night at Ember & Oak.",
    bannerImage: "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=2400&auto=format&fit=crop",
    bannerImageAlt: "Moody bar nook glowing at dusk",
  },

  testimonialsSection: {
    eyebrow: "Guest Stories",
    title: "What Tonight's Table Might Sound Like",
    subtitle: "Real words from regulars, first-timers, and everyone in between.",
  },

  reservationCta: {
    eyebrow: "Reserve Your Evening",
    title: "Your Table Is Waiting By The Fire",
    subtitle: "Walk-ins are welcome, but the best seats go to those who plan ahead.",
    image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1800&auto=format&fit=crop",
    imageAlt: "Candlelit bar nook in the evening",
    test:"test"
  },

  mapPreview: {
    eyebrow: "Find Us",
    title: "Pacific Heights, San Francisco",
    subtitle: "Tucked on Hawthorne Lane, a short walk from the park.",
  },

  footer: {
    newsletter: {
      title: "Stay in the loop",
      subtitle: "Seasonal menus, private events and the occasional secret tasting, straight to your inbox.",
      placeholder: "Enter your email",
      cta: "Subscribe",
    },
    legalLinks: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
    ],
  },
};

export default siteConfig;
