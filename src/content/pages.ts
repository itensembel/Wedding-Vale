import { servicePages } from "./services";
import type { ContentPage, Faq } from "./types";

/** Shown on the home page and at the top of /faq. */
export const homeFaqs: readonly Faq[] = [
  {
    q: "What does WeddingVale do?",
    a: "WeddingVale is a wedding planning company for Delhi NCR and destination weddings across India. One team handles the complete wedding, from roka to reception: venue, décor, invitations, photography, food, sangeet, bridal makeup, baraat, guest care, gifts and travel.",
  },
  {
    q: "How much does a wedding planner cost in Delhi?",
    a: "The fee depends on your guest count, the number of functions, the location and how much you want us to handle. Send us your date, city and guest count, and we will share one written plan with a clear budget before anything begins. There are no hidden costs later.",
  },
  {
    q: "Can I book only one service, such as décor or catering?",
    a: "Yes. You can choose a single service, a few of them or the complete wedding. Many families start with the venue or décor and add more as plans grow.",
  },
  {
    q: "Which areas do you cover?",
    a: "We plan weddings across Delhi NCR, including Delhi, Noida, Greater Noida, Gurgaon, Ghaziabad and Faridabad, and destination weddings at palaces, beaches and hill stations across India.",
  },
  {
    q: "How early should we book a wedding planner?",
    a: "Six to twelve months before the wedding is comfortable, especially for dates from November to February. If your wedding is sooner, message us anyway. Smaller weddings can be planned in a few weeks when the venue is available.",
  },
  {
    q: "Do you plan small weddings?",
    a: "Yes. Our Classic package is for up to 100 guests. Grand is for up to 300 guests and Royal is for 500 or more, with destination travel and stay.",
  },
];

const mainPages: readonly ContentPage[] = [
  {
    path: "services",
    name: "All services",
    title: "Wedding Planning Services in Delhi NCR | WeddingVale",
    description:
      "Every wedding service from one team in Delhi NCR: venue, décor, haldi and mehndi, catering, photography, sangeet, makeup, baraat, guest care, gifts and travel.",
    eyebrow: "Wedding services",
    h1: ["Every wedding service,", "from one team."],
    answer:
      "WeddingVale offers complete wedding planning services in Delhi NCR and for destination weddings across India. Book the full wedding from roka to reception, or only the services you need. Either way you get one team, one written plan and one phone number.",
    image: { src: "/images/stage-florals.webp", alt: "Pink floral wedding stage designed for a reception" },
    includes: [],
    sections: [
      {
        heading: "Full planning or a single service?",
        body: [
          "Full planning suits families with several functions, guests travelling in or little time to manage vendors. We handle the budget, bookings, timeline and every team on the day.",
          "A single service suits you if most things are already booked. We take care of that one part and coordinate with your other vendors.",
        ],
      },
      {
        heading: "How working with us goes",
        body: ["Five clear stages, so you always know what comes next."],
        list: [
          "Booking day: a first call about your dates, guests and the feeling you want.",
          "Theme and budget: colours, moodboards and one honest budget, agreed together.",
          "Vendors and venue: we book, brief and manage everyone.",
          "Rituals week: haldi to sangeet, each function set up and run on time.",
          "Wedding day: you take the pheras, and we handle everything else.",
        ],
      },
    ],
    faqs: [
      {
        q: "Which wedding services does WeddingVale provide?",
        a: "Venue booking, wedding décor, haldi and mehndi setups, invitations, photography and films, catering, sangeet with DJ and choreography, bridal makeup, baraat, guest hospitality, return gifts, car decoration, and travel and stay for destination weddings.",
      },
      {
        q: "Can you work with vendors we have already booked?",
        a: "Yes. Share their names and numbers, and we will add them to the same plan and timeline.",
      },
      {
        q: "Is there one person I can call?",
        a: "Yes. You get one point of contact from the first call to the vidaai, instead of a separate number for every vendor.",
      },
    ],
    related: ["wedding-planner-delhi-ncr", "destination-weddings", "packages", "faq"],
    reading: ["the-ultimate-indian-wedding-planning-checklist-everything-you-need-to-know"],
    service: "Wedding planning",
    message: "Namaste WeddingVale! I'd like to know about your wedding services.",
  },
  {
    path: "wedding-planner-delhi-ncr",
    name: "Wedding planner in Delhi NCR",
    title: "Wedding Planner in Delhi NCR, Noida & Gurgaon | WeddingVale",
    description:
      "Looking for a wedding planner in Delhi NCR? WeddingVale plans weddings in Delhi, Noida and Gurgaon, from venue and décor to food, sangeet and vidaai.",
    eyebrow: "Delhi · Noida · Gurgaon",
    h1: ["Wedding planner", "in Delhi NCR."],
    answer:
      "WeddingVale is a wedding planner serving Delhi NCR, including Noida, Greater Noida, Gurgaon, Ghaziabad and Faridabad. We plan the complete wedding, from roka to reception, with one team and one clear budget. We have worked on 500+ weddings and are a unit of Ensembel Events, which has done 1,000+ events.",
    image: { src: "/images/reception-lake.webp", alt: "Evening wedding reception venue planned by a Delhi wedding planner" },
    includesTitle: "What we plan for you",
    includes: [
      { title: "Venue", text: "Banquets, farmhouses, lawns and hotels, matched to your guest list." },
      { title: "Décor", text: "Mandap, stage, entry, lighting and tables in one theme." },
      { title: "Food", text: "Menus, tastings and live counters." },
      { title: "Functions", text: "Haldi, mehndi, sangeet, baraat, pheras, vidaai and reception." },
      { title: "Photos and makeup", text: "Photo and film teams, bridal makeup, hair and draping." },
      { title: "Guests", text: "Pickups, hotel check-ins, gifts and a help desk." },
    ],
    sections: [
      {
        heading: "Planning a wedding in Delhi",
        body: [
          "South Delhi and Chhatarpur are known for farmhouses with room for large mandaps and a proper baraat. West Delhi, Kirti Nagar and GT Karnal Road have many banquet halls that suit indoor weddings.",
          "Traffic is the detail most families forget. On a big wedding date, a 15 km drive can take well over an hour. We set guest timings, baraat routes and vendor entry around it.",
        ],
      },
      {
        heading: "Planning a wedding in Noida and Greater Noida",
        body: [
          "Noida and Greater Noida have newer banquets and hotels, wider roads and easier parking. They work well when guests are coming from East Delhi, Ghaziabad or along the Yamuna Expressway.",
          "Many weddings here use one hotel for rooms and functions, which keeps guest travel simple.",
        ],
      },
      {
        heading: "Planning a wedding in Gurgaon",
        body: [
          "Gurgaon has a strong mix of five-star hotels, golf resorts and farmhouses near Sohna Road and Manesar. It is close to Delhi airport, which helps when families are flying in.",
          "Resorts towards Manesar give you a destination feel without a flight, and are a good choice for a two-day wedding.",
        ],
      },
      {
        heading: "The best months for a Delhi wedding",
        body: [
          "November and February are the most comfortable months. December and January are the busiest and can bring dense fog, so outdoor functions need heaters, a covered area and extra travel time.",
          "April to June suits indoor venues or late evening lawns. July to September often costs less, but needs a full rain plan.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a wedding planner charge in Delhi?",
        a: "Planners in Delhi usually charge a fixed fee or a percentage of the total wedding budget. The amount depends on the guest count, number of functions and services. We share a written plan with a clear budget once we know your date, venue area and guest count.",
      },
      {
        q: "Is it worth hiring a wedding planner in Delhi?",
        a: "It helps most when you have several functions, more than 100 guests or relatives travelling in. A planner compares vendors, avoids double booking, keeps the budget in one place and runs the day, so your family can attend the wedding instead of managing it.",
      },
      {
        q: "Do you plan weddings in Noida and Gurgaon?",
        a: "Yes. We plan weddings in Noida, Greater Noida, Gurgaon, Ghaziabad and Faridabad, as well as all parts of Delhi.",
      },
      {
        q: "How do I contact WeddingVale?",
        a: "Call or WhatsApp +91 98104 56558 with your wedding date, area and guest count.",
      },
    ],
    related: ["services", "packages", "services/wedding-venue-booking", "services/wedding-decoration"],
    reading: [
      "how-to-choose-the-perfect-wedding-venue-in-delhi",
      "winter-wedding-in-delhi-simple-ideas-for-a-warm-and-beautiful-celebration",
      "how-to-plan-a-small-wedding-in-delhi-simple-and-beautiful",
    ],
    service: "Wedding planning in Delhi NCR",
    message: "Namaste WeddingVale! I'm looking for a wedding planner in Delhi NCR.",
  },
  {
    path: "destination-weddings",
    name: "Destination weddings",
    title: "Destination Wedding Planner in India | WeddingVale",
    description:
      "Destination wedding planner for palaces, beaches and hill stations in India. Venue, décor, functions, guest travel and stay, all arranged by one team.",
    eyebrow: "Destination weddings",
    h1: ["Destination weddings", "across India."],
    answer:
      "WeddingVale plans destination weddings across India: royal palaces in Rajasthan, beaches in Goa and hill stations such as Mussoorie, Nainital, Shimla and Manali. We arrange the venue, décor, food, functions, and travel and stay for every guest, so your family deals with one team instead of ten.",
    image: { src: "/images/palace-lake.webp", alt: "Lakeside palace wedding venue lit up at sunset" },
    includes: [
      { title: "Choosing the place", text: "Compared by season, guest count, travel time and budget." },
      { title: "Venue and rooms", text: "Rooms and function areas booked together, on clear terms." },
      { title: "Guest travel", text: "Flights, trains, coaches and local transfers coordinated." },
      { title: "Stay and hospitality", text: "Room lists, check-ins, welcome kits and a help desk." },
      { title: "Décor and functions", text: "Haldi to reception, designed around the location." },
      { title: "On-site team", text: "With you before the first guest arrives, until the last one leaves." },
    ],
    sections: [
      {
        heading: "Palace, beach or hills?",
        body: ["Each one suits a different kind of wedding. This is the short version."],
        list: [
          "Palaces (Udaipur, Jaipur, Jodhpur): grand, traditional and best from October to March.",
          "Beaches (Goa): relaxed, colourful and best from November to February.",
          "Hills (Mussoorie, Nainital, Shimla, Manali): cool, scenic, and best from March to June and September to November.",
        ],
      },
      {
        heading: "What decides the cost of a destination wedding",
        body: [
          "Rooms and food are the largest part, because both are paid per guest. This is why the guest list matters more than any other choice.",
          "After that come the season, the number of nights, décor transport and guest travel. A two-night weekday wedding with 100 guests can cost far less than a three-night weekend with 250 guests at the same hotel.",
        ],
      },
      {
        heading: "How to plan a destination wedding, step by step",
        body: ["Follow this order. Each step depends on the one before it."],
        list: [
          "Fix the guest count, even roughly.",
          "Choose the season, then the city.",
          "Book the hotel or palace, with rooms and function areas in one contract.",
          "Send save-the-dates four to six months ahead.",
          "Plan functions, décor and food around the venue.",
          "Collect travel details and prepare the room list.",
          "Arrive at least one day before your guests.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a destination wedding cost in India?",
        a: "It depends mainly on the guest count, number of nights, hotel category and season, because rooms and meals are charged per guest. Share your guest count and preferred place, and we will prepare a written budget with options.",
      },
      {
        q: "How many guests are ideal for a destination wedding?",
        a: "Between 80 and 200 guests is comfortable at most resorts and palaces. It is large enough to feel festive and small enough for everyone to stay in one place.",
      },
      {
        q: "How far ahead should we plan a destination wedding?",
        a: "Eight to twelve months ahead for peak season, because one booking blocks an entire hotel. Four to six months can work for smaller weddings or weekdays.",
      },
      {
        q: "Which destination is closest to Delhi?",
        a: "Jaipur, Mussoorie and Nainital can all be reached from Delhi by road in roughly five to eight hours, so they are popular with Delhi families who do not want everyone to fly.",
      },
    ],
    related: ["destination-weddings/palace", "destination-weddings/beach", "destination-weddings/hill-station", "services/guest-hospitality"],
    reading: ["destination-wedding-in-india-best-places-and-simple-planning-tips", "wedding-budget-guide-how-to-plan-without-stress"],
    service: "Destination wedding planning",
    message: "Namaste WeddingVale! We're planning a destination wedding.",
  },
  {
    path: "destination-weddings/palace",
    name: "Palace weddings",
    title: "Palace Wedding in Udaipur, Jaipur & Jodhpur | WeddingVale",
    description:
      "Plan a palace wedding in Udaipur, Jaipur or Jodhpur. Heritage venues, royal décor, baraat and full guest travel and stay, planned by WeddingVale.",
    eyebrow: "Royal palace weddings",
    h1: ["Palace weddings in", "Udaipur, Jaipur & Jodhpur."],
    answer:
      "WeddingVale plans palace weddings in Rajasthan, mainly in Udaipur, Jaipur and Jodhpur. We match your guest count to heritage hotels, palaces and forts, then handle the booking, décor, baraat, functions, and travel and stay for your guests. The best season is October to March.",
    image: { src: "/images/palace-lake.webp", alt: "Palace on a lake at sunset, set for a royal wedding" },
    includes: [
      { title: "Heritage venue booking", text: "Palaces, havelis and forts, checked for rooms and rules." },
      { title: "Royal décor", text: "Florals, drapes and lamps that respect the building." },
      { title: "Baraat", text: "Boats, vintage cars, horses and folk musicians, where the venue allows." },
      { title: "Guest travel", text: "Flights, trains, coaches and airport pickups." },
      { title: "Rooms and check-in", text: "A room list for every family and a help desk on site." },
      { title: "Every function", text: "Mehndi in a courtyard, sangeet on a terrace, pheras by the water." },
    ],
    sections: [
      {
        heading: "Destination wedding in Udaipur",
        body: [
          "Udaipur is the city of lakes, and the most romantic choice for a palace wedding. Couples love lakeside pheras, boat arrivals and sunset receptions.",
          "Lake-facing properties fill up early for winter weekends, and some can only be reached by boat, which affects décor and guest timings. Hotels a little away from the lake give more space for the same budget. The city has its own airport with flights from Delhi.",
        ],
      },
      {
        heading: "Destination wedding in Jaipur",
        body: [
          "Jaipur has the widest range, from grand palaces to heritage havelis and large resorts, so it works for both 100 and 500 guests. It is also the easiest from Delhi: roughly five hours by road, with frequent trains and flights.",
          "Choose Jaipur if you have a large guest list, want to keep travel short and need a wide choice of prices.",
        ],
      },
      {
        heading: "Destination wedding in Jodhpur",
        body: [
          "Jodhpur is dramatic and quieter, with the fort above and blue houses below. Sandstone courtyards need less décor, because the building does much of the work.",
          "It suits couples who want a smaller, more private wedding with a strong Marwari feel.",
        ],
      },
      {
        heading: "Before you book a palace",
        body: ["Heritage venues have rules that modern hotels do not. Ask about these first."],
        list: [
          "The minimum number of rooms and nights you must book.",
          "Where décor can be fixed, and whether nails, candles or fireworks are allowed.",
          "Music timings, especially outdoors.",
          "Steps, lifts and access for elders.",
          "Whether other guests will be staying at the same time.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a palace wedding cost?",
        a: "The palace category, number of rooms, nights and season decide most of the cost. A heritage haveli or a palace-style resort can cost much less than a famous palace. Send us your guest count and dates for a written budget.",
      },
      {
        q: "Is Udaipur or Jaipur better for a destination wedding?",
        a: "Choose Udaipur for lake views, romance and a guest list under about 250. Choose Jaipur for easier travel from Delhi, larger guest counts and a wider range of prices.",
      },
      {
        q: "What is the best time for a wedding in Rajasthan?",
        a: "October to March, when days are pleasant and evenings are cool. December and January nights are cold, so plan heaters and shawls for outdoor functions.",
      },
    ],
    related: ["destination-weddings", "destination-weddings/beach", "destination-weddings/hill-station", "services/baraat"],
    reading: ["destination-wedding-in-india-best-places-and-simple-planning-tips"],
    service: "Palace wedding planning",
    message: "Namaste WeddingVale! We're dreaming of a palace wedding.",
  },
  {
    path: "destination-weddings/beach",
    name: "Beach weddings",
    title: "Beach Wedding in Goa: Destination Planner | WeddingVale",
    description:
      "Plan a beach wedding in Goa: resorts, sunset pheras, petal aisles, permissions, music timings, and guest travel and stay, all arranged by WeddingVale.",
    eyebrow: "Beach weddings",
    h1: ["Beach weddings", "in Goa."],
    answer:
      "WeddingVale plans beach weddings in Goa and other coastal destinations in India, with vows by the sea, a flower mandap and a petal aisle. We arrange the resort, permissions, décor that can handle wind, food and music, along with travel and stay for every guest. November to February is the best season.",
    image: { src: "/images/beach-arch.webp", alt: "Flower arch on a beach with a petal aisle for a sunset wedding" },
    includes: [
      { title: "Beach resort booking", text: "Rooms and function lawns close to the sand." },
      { title: "Permissions", text: "Checked with the resort before any beach setup is planned." },
      { title: "Wind-proof décor", text: "A strong mandap, weighted florals and covered candles." },
      { title: "Sunset timing", text: "Pheras planned around the light and your muhurat." },
      { title: "Guest travel", text: "Airport pickups, hotel check-ins and shuttles." },
      { title: "Parties by the pool", text: "Mehndi brunch, sundowner sangeet and an after-party indoors." },
    ],
    sections: [
      {
        heading: "North Goa or South Goa?",
        body: [
          "South Goa has long, quiet beaches and large resorts, so it suits families who want privacy and all functions in one place.",
          "North Goa is livelier and closer to nightlife, with more boutique venues. It suits smaller groups and younger guests. Goa has two airports, Dabolim and Mopa, so choose flights after you choose the side.",
        ],
      },
      {
        heading: "What to plan for in a beach wedding",
        body: ["The sea is beautiful and unpredictable. These points save the day."],
        list: [
          "Check the tide and sunset time for your exact date.",
          "Book a covered backup space, even in the dry season.",
          "Choose heels, sarees and décor that work on sand and in wind.",
          "Keep water, fans and shade for daytime functions.",
          "Outdoor music usually stops at 10 pm, so plan an indoor after-party.",
          "Avoid June to September, when the monsoon brings heavy rain.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a destination wedding in Goa cost?",
        a: "The resort category, guest count, nights and season decide most of the cost. December, around Christmas and New Year, is the most expensive time. Share your guest count and dates, and we will send a written budget.",
      },
      {
        q: "Do you need permission for a beach wedding in Goa?",
        a: "Usually, yes. Setups on a public beach can need approval from local authorities, and coastal rules limit structures. A resort lawn facing the sea is simpler. We check this before confirming the venue.",
      },
      {
        q: "Can we have Hindu wedding rituals on the beach?",
        a: "Yes. The havan fire needs wind protection and the venue's approval, and the mandap must be anchored well. We plan both along with the pandit's requirements.",
      },
    ],
    related: ["destination-weddings", "destination-weddings/palace", "destination-weddings/hill-station", "services/guest-hospitality"],
    reading: ["destination-wedding-in-india-best-places-and-simple-planning-tips"],
    service: "Beach wedding planning",
    message: "Namaste WeddingVale! We're dreaming of a beach wedding.",
  },
  {
    path: "destination-weddings/hill-station",
    name: "Hill station weddings",
    title: "Hill Station Weddings: Mussoorie, Shimla | WeddingVale",
    description:
      "Plan a hill station wedding near Delhi in Mussoorie, Nainital, Shimla or Manali. Mountain-view mandaps, resorts, guest travel and stay in one plan.",
    eyebrow: "Hill station weddings",
    h1: ["Hill station weddings", "near Delhi."],
    answer:
      "WeddingVale plans hill station weddings in Mussoorie, Nainital, Shimla and Manali, with open-air mandaps, mountain views and cosy evening functions. We book the resort, arrange coaches and rooms for guests, bring in the décor team and keep a covered backup ready, because hill weather changes quickly.",
    image: { src: "/images/hill-mandap.webp", alt: "Open-air flower mandap with snowy mountains behind it" },
    includes: [
      { title: "Resort booking", text: "Rooms, lawns and an indoor hall in the same property." },
      { title: "Mountain-view mandap", text: "Open-air décor that matches the hills." },
      { title: "Guest transport", text: "Trains, coaches and smaller cars for narrow roads." },
      { title: "Warmth", text: "Heaters, bonfires, shawls and hot drinks for evenings." },
      { title: "Weather backup", text: "A covered plan ready for rain, wind or snow." },
      { title: "On-site team", text: "Vendors and materials moved up well before guests arrive." },
    ],
    sections: [
      {
        heading: "Destination wedding in Mussoorie",
        body: [
          "Mussoorie is the easiest hill choice for many Delhi families: about 290 km by road, with Dehradun's airport and railway station below. It has everything from heritage hotels to large resorts.",
          "Weekends and summer holidays bring heavy traffic on the last stretch, so we plan arrivals for the morning.",
        ],
      },
      {
        heading: "Destination wedding in Nainital",
        body: [
          "Nainital offers lake views and a slower pace. Resorts around Bhimtal, Naukuchiatal and Mukteshwar often have more space and parking than the town itself. Kathgodam is the nearest railway station.",
        ],
      },
      {
        heading: "Destination wedding in Shimla",
        body: [
          "Shimla has colonial buildings, pine forests and a chance of snow in deep winter. Many good properties are outside the main town, in places such as Mashobra and Kufri. It is about 350 km from Delhi by road.",
        ],
      },
      {
        heading: "Destination wedding in Manali",
        body: [
          "Manali has the most dramatic mountains and riverside venues. It is the longest journey of the four, more than 500 km from Delhi, so it suits smaller groups who can stay three nights.",
        ],
      },
      {
        heading: "The best months for a hill wedding",
        body: ["Choose the month by the weather you want."],
        list: [
          "March to June: pleasant days, green hills and the highest demand.",
          "July and August: heavy rain and a risk of landslides, best avoided.",
          "September to November: clear skies and the best mountain views.",
          "December to February: cold, with possible snow. Plan indoor functions.",
        ],
      },
    ],
    faqs: [
      {
        q: "Which hill station is best for a wedding near Delhi?",
        a: "Mussoorie and Nainital are the most practical for Delhi guests because the drive is shorter and there are many resorts. Choose Shimla for old-world charm, and Manali for dramatic mountains and a small guest list.",
      },
      {
        q: "How much does a wedding in Mussoorie cost?",
        a: "Rooms and meals make up most of it, so guest count and number of nights matter most. Dates in May, June and on long weekends cost more. Send us your guest count for a written budget.",
      },
      {
        q: "How many guests can a hill resort take?",
        a: "Many hill resorts are comfortable for 80 to 150 guests. Larger weddings are possible, but guests may need to stay in two or three nearby hotels, with shuttles.",
      },
      {
        q: "What if it rains or snows on the wedding day?",
        a: "We only suggest venues with an indoor hall or a covered lawn, and we plan both layouts in advance, so the ceremony can move without delay.",
      },
    ],
    related: ["destination-weddings", "destination-weddings/palace", "destination-weddings/beach", "services/guest-hospitality"],
    reading: ["destination-wedding-in-india-best-places-and-simple-planning-tips"],
    service: "Hill station wedding planning",
    message: "Namaste WeddingVale! We're dreaming of a hill station wedding.",
  },
  {
    path: "packages",
    name: "Wedding packages",
    title: "Wedding Planner Packages & Cost in Delhi | WeddingVale",
    description:
      "Compare WeddingVale packages: Classic for up to 100 guests, Grand for up to 300 and Royal for 500+. See what is included and what decides the cost.",
    eyebrow: "Packages & cost",
    h1: ["Wedding packages", "for every guest list."],
    answer:
      "WeddingVale has three wedding packages: Classic for up to 100 guests, Grand for up to 300 guests and Royal for 500 or more guests. Each is a starting point, shaped around your functions and budget. You receive one written plan with clear costs before any work begins.",
    image: { src: "/images/stage-florals.webp", alt: "Floral wedding stage from a full planning package" },
    includes: [],
    sections: [
      {
        heading: "What decides the cost of a wedding planner?",
        body: ["Two weddings with the same guest count can cost very different amounts. These are the main reasons."],
        list: [
          "Guest count, which drives food, seating, rooms and gifts.",
          "The number of functions and days.",
          "The venue and season. Winter weekends and auspicious dates cost more.",
          "Décor: fresh flowers, custom stages and high ceilings.",
          "Whether the wedding is in Delhi NCR or at a destination.",
          "How many services you want us to manage.",
        ],
      },
      {
        heading: "How to divide a wedding budget",
        body: [
          "Venue and food usually take the largest share, followed by décor, then photography, outfits, music, gifts and travel. Keep aside about ten percent for last-minute needs.",
          "Write down your three most important things first. Put the money there and keep the rest simple.",
        ],
      },
      {
        heading: "What we promise on cost",
        body: [
          "One honest plan, shared before we begin, with no hidden cost later. If something changes, you hear the new cost and approve it before we go ahead.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is included in the Classic wedding package?",
        a: "Classic is for up to 100 guests. It covers planning from roka to reception, with décor, food and photography, and one planner throughout.",
      },
      {
        q: "What is included in the Grand and Royal packages?",
        a: "Grand is for up to 300 guests, with every function styled, a sangeet stage and DJ, and a guest welcome desk. Royal is for 500 or more guests, is destination ready, and adds travel and stay for guests with a full on-site team.",
      },
      {
        q: "We have between 300 and 500 guests. Which package fits?",
        a: "We customise. A good starting point is Grand, with the guest services you need from Royal added on.",
      },
      {
        q: "Can I get a price before meeting?",
        a: "Yes. Send your date, city, guest count and functions on WhatsApp at +91 98104 56558, and we will guide you on a realistic budget.",
      },
    ],
    related: ["services", "wedding-planner-delhi-ncr", "destination-weddings", "faq"],
    reading: ["wedding-budget-guide-how-to-plan-without-stress", "how-to-plan-a-small-wedding-in-delhi-simple-and-beautiful"],
    service: "Wedding planning packages",
    message: "Namaste WeddingVale! Please share details of your wedding packages.",
  },
  {
    path: "about",
    name: "About WeddingVale",
    title: "About WeddingVale | Wedding Planners in Delhi NCR",
    description:
      "WeddingVale is a wedding planning company for Delhi NCR and destination weddings, and a unit of Ensembel Events. 500+ weddings, planned from roka to reception.",
    eyebrow: "About us",
    h1: ["One caring team", "for your whole wedding."],
    answer:
      "WeddingVale is a wedding planning company for Delhi NCR and destination weddings across India. We plan complete Indian weddings, from roka to reception. We have worked on 500+ weddings, and we are a unit of Ensembel Events, which has done 1,000+ events.",
    image: { src: "/images/candle-table.webp", alt: "Candlelit wedding table styled by the WeddingVale team" },
    includesTitle: "What families can expect",
    includes: [
      { title: "Clear budget", text: "One honest plan, shared before we begin. No hidden cost later." },
      { title: "Luxury look", text: "Careful styling in every frame, from the gate to the last table." },
      { title: "On-time work", text: "Every ritual on schedule, so the muhurat is never rushed." },
    ],
    sections: [
      {
        heading: "Why we plan the complete wedding",
        body: [
          "Most families juggle a dozen vendors: venue, decorator, caterer, photographer, DJ, makeup artist and more. Each has their own timing, and the family ends up coordinating all of them.",
          "We bring it under one team and one phone number. The decorator knows when the photographer needs the stage, the kitchen knows when the pheras end, and you stay with your family.",
        ],
      },
      {
        heading: "Rituals come first",
        body: [
          "Décor and music matter, but a wedding is built on its rituals. We plan the day around the muhurat, keep every pooja item ready and leave enough time for each ceremony, from the roka to the vidaai.",
        ],
      },
      {
        heading: "Where we work",
        body: [
          "We plan weddings in Delhi, Noida, Greater Noida, Gurgaon, Ghaziabad and Faridabad, and destination weddings in palaces, on beaches and in the hills across India.",
        ],
      },
    ],
    faqs: [
      {
        q: "Who runs WeddingVale?",
        a: "WeddingVale is a unit of Ensembel Events, an event company that has done 1,000+ events.",
      },
      {
        q: "Is WeddingVale the same as other companies with similar names?",
        a: "Several businesses use similar names. Our official website is weddingvale.in, our phone and WhatsApp number is +91 98104 56558, and we are @weddingvaledelhi on Instagram and Facebook.",
      },
      {
        q: "Can we meet before booking?",
        a: "Yes. Message us with your date and city, and we will set up a call or a meeting at a time that suits your family.",
      },
    ],
    related: ["services", "wedding-planner-delhi-ncr", "packages", "contact"],
    reading: ["the-art-of-an-indian-wedding-creating-a-celebration-filled-with-love-tradition-e"],
    message: "Namaste WeddingVale! I'd like to know more about your team.",
  },
  {
    path: "faq",
    name: "Wedding planning FAQ",
    title: "Wedding Planner FAQ: Cost, Booking & More | WeddingVale",
    description:
      "Clear answers about wedding planners in Delhi: cost, when to book, small weddings, destination weddings, and what WeddingVale handles for you.",
    eyebrow: "Questions & answers",
    h1: ["Wedding planning", "questions, answered."],
    answer:
      "Here are clear answers to what families ask us most about cost, timing, services and destination weddings. If your question is not here, message WeddingVale on WhatsApp at +91 98104 56558 and a planner will reply.",
    image: { src: "/images/mehndi.webp", alt: "Colourful mehndi function with drapes and low seating" },
    includes: [],
    sections: [],
    faqs: [
      ...homeFaqs,
      {
        q: "What is the difference between a wedding planner and a decorator?",
        a: "A decorator handles the look: mandap, stage, flowers and lights. A wedding planner handles the whole event, including the budget, venue, vendors, timeline, guests and running the day. WeddingVale does both.",
      },
      {
        q: "What are the functions in an Indian wedding?",
        a: "The common functions are roka, sagai, haldi, mehndi, sangeet, baraat, varmala, pheras, vidaai and reception. Families choose the ones that match their tradition, and many combine two functions in one day.",
      },
      {
        q: "How do we start planning a wedding?",
        a: "Start with three numbers: your budget, your guest count and two or three possible dates. The venue comes next, because it fixes the date. After that, book the photographer, décor, food and makeup.",
      },
      {
        q: "Can you help with a wedding at short notice?",
        a: "Often, yes. If a venue is available, a smaller wedding can be planned in a few weeks. Share your date and guest count as early as you can.",
      },
      {
        q: "Do you plan weddings for families living outside India?",
        a: "Yes. We can plan over calls and WhatsApp, share options and layouts online, and keep everything ready before you land.",
      },
    ],
    related: ["services", "packages", "destination-weddings", "contact"],
    reading: [
      "the-ultimate-indian-wedding-planning-checklist-everything-you-need-to-know",
      "roka-to-reception-every-wedding-ceremony-explained-in-simple-words",
    ],
    message: "Namaste WeddingVale! I have a question about planning a wedding.",
  },
];

export const contentPages: readonly ContentPage[] = [...mainPages, ...servicePages];

export const getContentPage = (path: string) => contentPages.find((p) => p.path === path);

/** The page behind each tile in the home page's services grid. */
export const serviceTileLinks: Record<string, string> = {
  venue: "/services/wedding-venue-booking",
  decor: "/services/wedding-decoration",
  invite: "/services/wedding-invitations",
  camera: "/services/wedding-photography",
  food: "/services/wedding-catering",
  music: "/services/sangeet-dj-choreography",
  makeup: "/services/bridal-makeup",
  baraat: "/services/baraat",
  guests: "/services/guest-hospitality",
  gift: "/services/wedding-return-gifts",
  car: "/services/wedding-car-decoration",
  travel: "/destination-weddings",
};
export { servicePages };
