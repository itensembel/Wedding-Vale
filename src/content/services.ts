import type { ContentPage } from "./types";

export const servicePages: readonly ContentPage[] = [
  {
    path: "services/wedding-venue-booking",
    name: "Wedding venue booking",
    title: "Wedding Venue Booking in Delhi NCR | WeddingVale",
    description:
      "Find and book the right wedding venue in Delhi NCR: banquet halls, farmhouses, lawns, hotels and palaces, shortlisted to your guest count and budget.",
    eyebrow: "Venue booking",
    h1: ["Wedding venues in Delhi NCR,", "chosen for your guest list."],
    answer:
      "WeddingVale shortlists and books wedding venues in Delhi NCR and across India: banquet halls, farmhouses, lawns, hotels, resorts and palaces. You tell us your date, guest count and budget. We check availability, compare what each venue really includes, and visit with you before anything is paid.",
    image: { src: "/images/reception-lake.webp", alt: "Lakeside wedding reception venue lit up at dusk" },
    includes: [
      { title: "A shortlist that fits", text: "Only venues that suit your guest count, budget, area and date." },
      { title: "Site visits", text: "We walk the venue with you and look at parking, rooms, power backup and entry points." },
      { title: "Clear comparison", text: "Rent, food, décor rules, taxes and timings side by side, so there is no surprise later." },
      { title: "Booking and paperwork", text: "Dates, payment stages and what is included, all in writing." },
      { title: "Layout planning", text: "Stage, mandap, dining and entry placed for easy movement and good photos." },
      { title: "Weather plan", text: "A covered option for lawns and farmhouses in rain, heat or winter fog." },
    ],
    sections: [
      {
        heading: "Banquet hall, farmhouse or hotel: which is right for you?",
        body: [
          "A banquet hall is the simplest choice for one or two functions. Air conditioning, power and kitchens are already there, and weather is never a worry.",
          "A farmhouse or lawn gives you open space for a large mandap, a baraat entry and separate function areas. It needs more setup: lighting, generators, washrooms and a rain plan.",
          "A hotel or resort works best when many guests are travelling in, because the rooms, food and functions stay in one place.",
        ],
      },
      {
        heading: "What to ask before you book a wedding venue",
        body: ["Ask these questions at every visit and note the answers. They decide the real cost, not the rent alone."],
        list: [
          "How many guests fit comfortably when seated, with the stage and dining set up?",
          "Is outside catering or décor allowed, and is there a fee for it?",
          "What are the music and closing timings?",
          "Are power backup, parking, valet and taxes included?",
          "How many hours do we get for setup before the function?",
          "What happens if the date has to change?",
        ],
      },
    ],
    faqs: [
      {
        q: "How early should I book a wedding venue in Delhi?",
        a: "Six to twelve months ahead is safe for peak dates from November to February. Popular farmhouses and hotels go first on auspicious dates. If your date is close, share it anyway: weekday and smaller venues often open up.",
      },
      {
        q: "Can you find a wedding venue for 100 guests?",
        a: "Yes. For up to 100 guests we look at boutique banquets, small farmhouses, hotel halls and restaurant lawns. A smaller space feels full and warm, while a big hall can feel empty.",
      },
      {
        q: "Do you also book venues outside Delhi?",
        a: "Yes. We book palaces, beach resorts and hill resorts for destination weddings across India, along with rooms and travel for your guests.",
      },
      {
        q: "Can I use WeddingVale only for the venue?",
        a: "Yes. You can take one service or the complete wedding. Many families start with the venue and add décor or food later.",
      },
    ],
    related: ["services/wedding-decoration", "services/wedding-catering", "wedding-planner-delhi-ncr", "destination-weddings"],
    reading: [
      "best-wedding-places-in-delhi-banquet-halls-lawns-and-farmhouses",
      "how-to-choose-the-right-wedding-venue-in-delhi-a-simple-guide",
      "how-to-plan-a-small-wedding-in-delhi-simple-and-beautiful",
    ],
    service: "Wedding venue booking",
    message: "Namaste WeddingVale! I'm looking for a wedding venue.",
  },
  {
    path: "services/wedding-decoration",
    name: "Wedding décor & florals",
    title: "Wedding Decorators in Delhi NCR: Mandap & Stage | WeddingVale",
    description:
      "Wedding decorators in Delhi NCR for mandaps, stages, entry gates, floral décor, lighting and table styling. One theme, planned around your venue and outfits.",
    eyebrow: "Décor & florals",
    h1: ["Wedding decoration,", "in fresh flowers and light."],
    answer:
      "WeddingVale designs and sets up wedding decoration across Delhi NCR and at destination venues: the mandap, stage, entry gate, aisle, ceiling, lighting and tables. We plan the colours around your outfits, venue and time of day, then share the design and budget before work begins.",
    image: { src: "/images/stage-florals.webp", alt: "Wedding stage decorated with pink flowers and hanging florals" },
    includes: [
      { title: "Mandap decoration", text: "Floral, draped or open-air mandaps, built around the fire and family seating." },
      { title: "Stage and backdrop", text: "Designed for the varmala, the reception line and every family photo." },
      { title: "Entry gate and walkway", text: "The first look your guests get, with flowers, lights and signage." },
      { title: "Lighting", text: "Fairy lights, chandeliers and warm washes that look right on camera." },
      { title: "Table styling", text: "Centrepieces, candles, linen and place settings for dinner." },
      { title: "Furniture and props", text: "Couple sofa, guest chairs, tables and décor props that match the theme." },
    ],
    sections: [
      {
        heading: "How we plan your wedding theme",
        body: [
          "We start with three things: the venue, the time of the function and what the couple will wear. A maroon lehenga needs a softer stage. A daytime lawn needs shade and colour, not chandeliers.",
          "You then see a moodboard and a layout. Once you approve it, the same plan goes to the flower, fabric, lighting and furniture teams, so nothing clashes on the day.",
        ],
      },
      {
        heading: "How to keep décor beautiful within a budget",
        body: ["Spend where people look and where photos happen. These choices make the biggest difference."],
        list: [
          "Put the most into the mandap and stage, which appear in almost every photo.",
          "Choose flowers that are in season. Marigold and rajnigandha give a full look for less.",
          "Use lighting to fill large spaces instead of more flowers.",
          "Reuse pieces between functions, such as moving florals from the mandap to the reception.",
          "Keep to two or three main colours.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does wedding decoration cost in Delhi?",
        a: "It depends on the venue size, the number of functions, the flowers and the structures you choose. Fresh flowers, large ceilings and custom stages raise the cost most. Send us your date, venue and guest count, and we will share a written estimate for your wedding.",
      },
      {
        q: "Do you decorate for haldi, mehndi and sangeet too?",
        a: "Yes. Each function gets its own look, from marigold haldi setups to a lit sangeet stage. See our haldi and mehndi decoration page for ideas.",
      },
      {
        q: "Can you work at a venue that has its own decorator?",
        a: "Often, yes. Some venues allow outside decorators and some charge a fee or keep a fixed list. We check the rule with the venue before you pay for either.",
      },
      {
        q: "Do you use fresh or artificial flowers?",
        a: "Both. Fresh flowers go where guests come close, such as the mandap and tables. Good artificial flowers can work on high ceilings or in strong heat. We tell you which is used where.",
      },
    ],
    related: ["services/haldi-mehndi-decoration", "services/wedding-car-decoration", "services/wedding-venue-booking", "packages"],
    reading: [
      "wedding-decor-colours-that-look-rich-in-photos",
      "top-wedding-decoration-trends-in-2026-ideas-to-make-your-big-day-unforgettable",
      "best-wedding-furniture-chairs-sofas-and-props-that-make-your-wedding-look-royal",
    ],
    service: "Wedding decoration",
    message: "Namaste WeddingVale! I'd like to talk about wedding decoration.",
  },
  {
    path: "services/haldi-mehndi-decoration",
    name: "Haldi & mehndi decoration",
    title: "Haldi & Mehndi Decoration in Delhi NCR | WeddingVale",
    description:
      "Haldi and mehndi decoration at home or at a venue in Delhi NCR: marigold backdrops, floral swings, drapes, low seating, haldi bowls and mehndi artists.",
    eyebrow: "Haldi & mehndi",
    h1: ["Haldi and mehndi decoration,", "at home or at the venue."],
    answer:
      "WeddingVale sets up haldi and mehndi decoration at homes, terraces, lawns and banquets across Delhi NCR. We bring marigold backdrops, floral swings, drapes, low seating, haldi bowls and props, and we can arrange mehndi artists, a dholki, food and photography for the same function.",
    image: { src: "/images/haldi.webp", alt: "Haldi decoration with yellow drapes, marigold strings and low seating" },
    includes: [
      { title: "Haldi backdrop", text: "Marigold strings, yellow and white drapes, and a seat or swing for the couple." },
      { title: "Haldi essentials", text: "Brass bowls, trays, towels and petals, kept ready before guests arrive." },
      { title: "Mehndi lounge", text: "Bright drapes, low cushions and enough seats for everyone in the queue." },
      { title: "Mehndi artists", text: "Arranged by guest count, so the bride is not left waiting." },
      { title: "Music and food", text: "A dholki or speaker setup, with chaat and drinks that are easy to eat with mehndi on." },
      { title: "Photo corner", text: "One well-lit spot, planned for family and reels." },
    ],
    sections: [
      {
        heading: "Haldi decoration at home",
        body: [
          "A living room, balcony or terrace is enough. Pick one wall for the backdrop, clear the space in front of it and lay a washable sheet, because haldi stains.",
          "Morning light is the most flattering for yellow. On a terrace, plan for shade. In a small flat, a floor-seating setup looks fuller than a large stage.",
        ],
      },
      {
        heading: "Haldi and mehndi themes that photograph well",
        body: ["Strong colour and simple shapes work best on camera."],
        list: [
          "Marigold and white: classic, bright and quick to set up.",
          "Pastel haldi: peach, mint and white flowers for a softer look.",
          "Rajasthani mehndi: umbrellas, bandhani drapes and brass lamps.",
          "Floral swing: one jhoola as the main seat, with hanging strings behind.",
          "Green and pink mehndi lounge: banana leaves, bougainvillea and low cushions.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can you do haldi decoration at home?",
        a: "Yes. We set up at homes, terraces and society lawns in Delhi NCR. Send a photo of the space and the rough size of the wall, and we will suggest what fits.",
      },
      {
        q: "Can haldi and mehndi be held on the same day?",
        a: "Yes, and many families do it to save time and cost. Hold haldi in the morning, leave time to wash and change, then start mehndi in the afternoon. The same structure can be redressed in new colours.",
      },
      {
        q: "How many mehndi artists do I need?",
        a: "It depends on how detailed the guest designs are. Keep one artist only for the bride, whose mehndi can take several hours, and add artists for guests by headcount. We work this out with you.",
      },
      {
        q: "How far ahead should I book haldi decoration?",
        a: "Two to four weeks is comfortable. In peak season from November to February, book as soon as your date is fixed.",
      },
    ],
    related: ["services/wedding-decoration", "services/sangeet-dj-choreography", "services/bridal-makeup", "wedding-planner-delhi-ncr"],
    reading: ["10-haldi-decor-ideas-we-love", "haldi-and-mehndi-decor-ideas-that-look-beautiful-in-photos"],
    service: "Haldi and mehndi decoration",
    message: "Namaste WeddingVale! I'd like haldi or mehndi decoration.",
  },
  {
    path: "services/wedding-invitations",
    name: "Wedding invitations",
    title: "Wedding Cards & Video Invitations in Delhi | WeddingVale",
    description:
      "Wedding cards and digital video invitations in Delhi: gold-foil printed cards, wax seals, a couple monogram and hashtag, and WhatsApp-ready invitation videos.",
    eyebrow: "Invitations",
    h1: ["Wedding cards and", "video invitations."],
    answer:
      "WeddingVale designs printed wedding cards and digital video invitations as one matching set. Choose gold-foil cards on textured paper with a wax seal, a cinematic invitation video sized for WhatsApp and Instagram, or both, all carrying your own monogram and hashtag.",
    image: { src: "/images/candle-table.webp", alt: "Wedding table styled with flowers, candles and stationery" },
    includes: [
      { title: "Printed wedding cards", text: "Rich textured paper, hand-finished foil and a wax seal." },
      { title: "Video invitations", text: "Short films with your names, functions, dates and venue map link." },
      { title: "Couple monogram", text: "Designed once, then used on cards, signs and favours." },
      { title: "Wedding hashtag", text: "Easy to spell, easy to remember and ready for social media." },
      { title: "Function inserts", text: "Separate cards for haldi, mehndi, sangeet, wedding and reception." },
      { title: "Matching signage", text: "Welcome boards, seating charts and menu cards in the same design." },
    ],
    sections: [
      {
        heading: "Printed card or digital invitation?",
        body: [
          "Printed cards still matter for elders and close family, where giving the card is part of the ritual. Digital invitations are faster, easy to forward and simple to update if a time changes.",
          "Most families now do both: a smaller run of printed cards for close relatives, and one video for everyone on WhatsApp.",
        ],
      },
      {
        heading: "When to send wedding invitations",
        body: ["Work backwards from the wedding date."],
        list: [
          "Three to six months before: a save-the-date for guests who must travel.",
          "Two months before: finalise the wording, functions and print quantity.",
          "Four to six weeks before: hand out or courier the printed cards.",
          "Two to three weeks before: send the video invitation on WhatsApp.",
          "Three days before: a reminder with the map link and timings.",
        ],
      },
    ],
    faqs: [
      {
        q: "What should a wedding invitation include?",
        a: "The names of the couple and their families, each function with its date and time, the venue with a map link, a contact number for guests and the dress colour if there is one. Check the spelling of every name twice.",
      },
      {
        q: "What size should a WhatsApp wedding invitation video be?",
        a: "A vertical 9:16 video of 30 to 60 seconds works best. It fills the phone screen, plays well as a status and is short enough to be watched to the end.",
      },
      {
        q: "How many wedding cards should I print?",
        a: "Count households, not guests. Then add about ten percent for last-minute names and keepsakes.",
      },
      {
        q: "Can the invitation match our décor?",
        a: "Yes. When we plan both, the card, video, signs and décor share the same colours and monogram.",
      },
    ],
    related: ["services/wedding-decoration", "services/wedding-return-gifts", "services/guest-hospitality", "packages"],
    reading: ["the-ultimate-indian-wedding-planning-checklist-everything-you-need-to-know"],
    service: "Wedding invitation design",
    message: "Namaste WeddingVale! I'd like wedding cards or a video invitation.",
  },
  {
    path: "services/wedding-photography",
    name: "Wedding photography & films",
    title: "Wedding Photographers in Delhi NCR: Photo & Film | WeddingVale",
    description:
      "Wedding photography in Delhi NCR: candid and traditional photos, a cinematic wedding film, drone shots and a same-day teaser, planned around your rituals.",
    eyebrow: "Photography & films",
    h1: ["Wedding photography", "that feels like the day."],
    answer:
      "WeddingVale arranges wedding photography and films in Delhi NCR and at destination venues: candid and traditional photos, a cinematic film, drone shots and a same-day teaser. Because we also plan the wedding, the photo team knows the ritual timings, the light and the family list in advance.",
    image: { src: "/images/beach-arch.webp", alt: "Beach wedding flower arch and petal aisle, ready for photos" },
    includes: [
      { title: "Candid photography", text: "Real moments, taken without stopping the function." },
      { title: "Traditional coverage", text: "Every ritual and every family group, with nobody missed." },
      { title: "Cinematic wedding film", text: "A story-led film with music, vows and voices." },
      { title: "Drone shots", text: "The baraat, the mandap and the venue from above, where flying is allowed." },
      { title: "Same-day teaser", text: "A short clip to play or share while the celebration is still on." },
      { title: "Shot list planning", text: "Must-have people and moments, written down before the day." },
    ],
    sections: [
      {
        heading: "Candid or traditional photography?",
        body: [
          "Traditional photography covers rituals and posed family groups. Candid photography catches expressions, tears and laughter. They need different positions and different timing, so one person cannot do both well at the same moment.",
          "For a full wedding, take both. For a small function such as a roka or haldi, one good candid photographer is usually enough.",
        ],
      },
      {
        heading: "How to choose a wedding photographer",
        body: ["Look past the highlights reel. Ask for these before you decide."],
        list: [
          "One full wedding album, not only the best twenty photos.",
          "Samples shot at night and in low light.",
          "The names of the people who will actually come.",
          "Delivery dates for photos, film and album, in writing.",
          "Backup cameras and how your files are stored.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a wedding photographer cost in Delhi?",
        a: "The price depends on the number of functions, the team size, and whether you want a film, drone and album. Tell us your functions and dates, and we will share options at different budgets.",
      },
      {
        q: "Is drone photography allowed at weddings in Delhi?",
        a: "Large parts of Delhi are restricted airspace, so drones often need permission or cannot fly at all. We check your venue's location first and plan other wide shots if flying is not possible.",
      },
      {
        q: "When should I book my wedding photographer?",
        a: "Four to eight months ahead for dates from November to February. Good teams take only a few weddings on the same date.",
      },
      {
        q: "Do you arrange pre-wedding shoots?",
        a: "Ask us when you share your dates. We can plan the shoot along with your wedding coverage and suggest places that suit the season.",
      },
    ],
    related: ["services/bridal-makeup", "services/wedding-decoration", "destination-weddings", "packages"],
    reading: [
      "how-to-choose-the-right-wedding-photographer-a-simple-guide-for-couples",
      "wedding-decor-colours-that-look-rich-in-photos",
    ],
    service: "Wedding photography and films",
    message: "Namaste WeddingVale! I'd like to ask about wedding photography.",
  },
  {
    path: "services/wedding-catering",
    name: "Wedding catering",
    title: "Wedding Caterers in Delhi NCR & Live Counters | WeddingVale",
    description:
      "Wedding catering in Delhi NCR, from welcome drinks to desserts, with live counters, Jain and regional menus, tastings and quantities planned to your guests.",
    eyebrow: "Food & live counters",
    h1: ["Wedding catering", "your guests will talk about."],
    answer:
      "WeddingVale plans wedding catering in Delhi NCR from welcome drinks to dessert, including live counters. We build the menu around your families and functions, arrange a tasting, fix the per-plate details in writing and manage the service on the day, so hosts are not checking the kitchen.",
    image: { src: "/images/candle-table.webp", alt: "Candlelit wedding dinner table with flowers and glassware" },
    includes: [
      { title: "Menu planning", text: "A balanced menu for each function, not the same buffet five times." },
      { title: "Live counters", text: "Chaat, tandoor, pasta, dosa, jalebi and more, placed to avoid queues." },
      { title: "Tasting", text: "Try the main dishes before you confirm." },
      { title: "Special diets", text: "Jain, vegan, no onion-garlic, low-spice and children's options." },
      { title: "Service team", text: "Trained servers, clean crockery and refills on time." },
      { title: "Quantity planning", text: "Worked out by guest count and time of day, to cut waste." },
    ],
    sections: [
      {
        heading: "How to plan a wedding menu",
        body: [
          "Fewer dishes, cooked well and served hot, beat a very long buffet. Start with what your elders expect, then add one or two counters that feel special.",
          "Match the food to the function. Haldi suits a light brunch, mehndi suits finger food, sangeet needs snacks that can be eaten standing, and the wedding night needs a full dinner that opens on time.",
        ],
      },
      {
        heading: "What decides the per-plate cost",
        body: ["Two quotes with the same price can be very different. Compare these points."],
        list: [
          "The number of starters, mains, breads, desserts and live counters.",
          "Vegetarian or non-vegetarian, and special ingredients.",
          "The minimum guest count you must pay for.",
          "Whether crockery, staff, water and taxes are included.",
          "Any fee the venue charges for an outside caterer.",
        ],
      },
    ],
    faqs: [
      {
        q: "How many live counters do I need at a wedding?",
        a: "A useful starting point is one busy counter for every 75 to 100 guests, spread around the space. Two counters side by side create one long queue.",
      },
      {
        q: "Can you arrange a pure vegetarian or Jain wedding menu?",
        a: "Yes. Tell us early so that the kitchen, utensils and serving counters can be kept separate where your family needs it.",
      },
      {
        q: "When do I give the final guest count to the caterer?",
        a: "Usually seven to ten days before the function. Keep a small margin, because many families see extra guests at the reception.",
      },
      {
        q: "Can you cater for a small wedding?",
        a: "Yes. For smaller weddings we suggest a shorter menu with better ingredients, or a seated meal instead of a buffet.",
      },
    ],
    related: ["services/wedding-venue-booking", "services/guest-hospitality", "services/wedding-decoration", "packages"],
    reading: ["wedding-budget-guide-how-to-plan-without-stress", "how-to-plan-a-sangeet-night-guests-will-love"],
    service: "Wedding catering",
    message: "Namaste WeddingVale! I'd like to discuss wedding catering.",
  },
  {
    path: "services/sangeet-dj-choreography",
    name: "Sangeet, DJ & choreography",
    title: "Sangeet Planner, Wedding DJ & Choreographer | WeddingVale",
    description:
      "Plan your sangeet in Delhi NCR with one team: stage, sound, lights, wedding DJ, anchor and a choreographer who gets the whole family ready to perform.",
    eyebrow: "Sangeet, DJ & sound",
    h1: ["Sangeet night,", "on a real stage."],
    answer:
      "WeddingVale plans sangeet nights in Delhi NCR and at destination weddings, with the stage, sound, moving lights, DJ and a choreographer for the family performances. We also write the running order, so songs, speeches, dinner and the open dance floor each get their time.",
    image: { src: "/images/sangeet.webp", alt: "Family dancing on a lit sangeet stage" },
    includes: [
      { title: "Choreographer", text: "Steps to suit every age, with practice sessions for family groups." },
      { title: "Wedding DJ", text: "Your must-play list, clean mixes and performance tracks tested in advance." },
      { title: "Stage and LED", text: "Sized for your largest group performance." },
      { title: "Sound and lights", text: "Clear sound for speeches and proper light for dancing." },
      { title: "Running order", text: "A minute-by-minute plan for performers, anchor and kitchen." },
      { title: "Backstage help", text: "Someone to line people up, hold props and cue the music." },
    ],
    sections: [
      {
        heading: "A sangeet timeline that works",
        body: ["Keep performances to about 60 to 90 minutes. After that, guests want to dance."],
        list: [
          "7:30 pm: guests arrive, with drinks and starters.",
          "8:30 pm: couple entry and a short welcome.",
          "8:45 pm: family performances, with the shortest first.",
          "10:00 pm: the couple's performance, then the open dance floor.",
          "10:15 pm: dinner opens while the DJ continues, as the venue's rules allow.",
        ],
      },
      {
        heading: "How long does sangeet choreography take?",
        body: [
          "Most families need three to four weeks. Two or three sessions per song are enough for simple group dances. Couples usually want a few more.",
          "Pick songs with a clear beat, cut each track to about two minutes, and practise once on the real stage before guests arrive.",
        ],
      },
    ],
    faqs: [
      {
        q: "What time does wedding music have to stop in Delhi?",
        a: "Outdoor loudspeakers are generally not allowed after 10 pm under India's noise rules, unless there is a special relaxation. Indoor halls may run later, depending on the venue. We confirm the rule for your venue and plan the night around it.",
      },
      {
        q: "Do you provide a choreographer for the family?",
        a: "Yes. The choreographer works with couples, parents, cousins and friends, and keeps the steps simple for people who do not usually dance.",
      },
      {
        q: "Can we have a sangeet at home?",
        a: "Yes. A terrace or society lawn works well with a small stage, compact sound and good lighting. Check your society's music timings first.",
      },
      {
        q: "DJ or live band for a wedding?",
        a: "A DJ is more flexible for performances and dancing. A live singer or dhol suits the couple entry, mehndi or dinner. Many families use both, at different points in the evening.",
      },
    ],
    related: ["services/baraat", "services/haldi-mehndi-decoration", "services/wedding-catering", "packages"],
    reading: ["how-to-plan-a-sangeet-night-guests-will-love"],
    service: "Sangeet planning, wedding DJ and choreography",
    message: "Namaste WeddingVale! I'd like to plan a sangeet.",
  },
  {
    path: "services/bridal-makeup",
    name: "Bridal makeup & styling",
    title: "Bridal Makeup Artist in Delhi NCR & Styling | WeddingVale",
    description:
      "Bridal makeup in Delhi NCR for every function: makeup, hair and saree or dupatta draping for the bride and her family, with trials and on-time arrival.",
    eyebrow: "Bridal makeup & styling",
    h1: ["Bridal makeup,", "hair and draping."],
    answer:
      "WeddingVale arranges bridal makeup artists in Delhi NCR and at destination weddings, covering makeup, hair and draping for the bride and her closest circle. We match the artist to your skin, outfits and functions, plan a trial and fix the timings, so the bride is ready before the baraat arrives.",
    image: { src: "/images/mehndi.webp", alt: "Colourful mehndi lounge prepared for the bride and her family" },
    includes: [
      { title: "Bridal makeup", text: "Looks planned for each function, from a light haldi to the wedding night." },
      { title: "Hair styling", text: "Buns, braids and open styles, with fresh flowers if you like." },
      { title: "Draping", text: "Lehenga dupatta, saree and regional drapes, pinned to last." },
      { title: "Family makeup", text: "Mothers, sisters and bridesmaids, scheduled around the bride." },
      { title: "Trial session", text: "Test the look with your real outfit colours." },
      { title: "At your venue", text: "The team comes to your home, hotel or venue." },
    ],
    sections: [
      {
        heading: "Which bridal makeup lasts longest?",
        body: [
          "Airbrush makeup is light and even, and holds well in heat. HD makeup blends softly and suits dry skin. The artist's skill and skin preparation matter more than the name of the technique.",
          "Delhi weather matters too. In summer, ask for sweat-resistant products. In winter, ask for more moisture so the base does not crack.",
        ],
      },
      {
        heading: "A simple timeline for the bride",
        body: ["Leave more time than you think you need."],
        list: [
          "Three months before: shortlist the artist and settle your skincare.",
          "One month before: do the trial, and take photos in daylight and at night.",
          "One week before: avoid any new facial or product.",
          "On the day: keep three to four hours for makeup, hair and draping.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does bridal makeup cost in Delhi?",
        a: "It depends on the artist's experience, the number of functions and how many family members need makeup. Share your functions and budget, and we will suggest artists who fit.",
      },
      {
        q: "How early should I book a bridal makeup artist?",
        a: "Four to six months ahead for winter dates. Popular artists take only one or two brides on an auspicious day.",
      },
      {
        q: "Will the makeup artist come to my home or venue?",
        a: "Yes. The team can travel to your home, hotel or venue in Delhi NCR, and to destination weddings with the rest of our crew.",
      },
      {
        q: "Do I need a makeup trial?",
        a: "It is a good idea. A trial shows how the base looks on your skin after a few hours and in photos, while there is still time to change it.",
      },
    ],
    related: ["services/wedding-photography", "services/haldi-mehndi-decoration", "wedding-planner-delhi-ncr", "packages"],
    reading: ["winter-wedding-in-delhi-simple-ideas-for-a-warm-and-beautiful-celebration"],
    service: "Bridal makeup and styling",
    message: "Namaste WeddingVale! I'd like to ask about bridal makeup.",
  },
  {
    path: "services/baraat",
    name: "Baraat arrangement",
    title: "Baraat Band, Dhol & Ghodi in Delhi NCR | WeddingVale",
    description:
      "Baraat arrangement in Delhi NCR: band, dhol, lights, the groom's ride and safas, with the route, permissions and milni timing planned to the minute.",
    eyebrow: "Baraat arrangement",
    h1: ["A baraat with band,", "dhol and lights."],
    answer:
      "WeddingVale arranges the complete baraat in Delhi NCR: band, dhol, lights, safas and the groom's ride, whether that is a ghodi or a vintage car. We plan the route and assembly point with the venue, so the procession arrives on time and the milni begins when both families are ready.",
    image: { src: "/images/palace-lake.webp", alt: "Palace wedding venue lit up at sunset, ready for the baraat" },
    includes: [
      { title: "Band and dhol", text: "Players booked for the full procession, with your song list." },
      { title: "The groom's ride", text: "A decorated ghodi, vintage car or open car, checked beforehand." },
      { title: "Lights", text: "Light carriers and power for evening processions." },
      { title: "Safa tying", text: "Turbans for the groom's side, tied before the walk begins." },
      { title: "Route planning", text: "Assembly point, distance, road crossings and parking." },
      { title: "Milni and welcome", text: "Garlands, aarti and drinks ready at the gate." },
    ],
    sections: [
      {
        heading: "How long should a baraat be?",
        body: [
          "Plan for 45 to 60 minutes over a short distance, about 200 to 500 metres. Longer routes tire elders and children, and delay the varmala.",
          "Always keep a buffer. If the muhurat is fixed, we work backwards from it to set the time the band should start.",
        ],
      },
      {
        heading: "Baraat checklist",
        body: ["Settle these at least two weeks before the wedding."],
        list: [
          "The route, agreed with the venue and any permission your area needs.",
          "Water and a resting seat for elders.",
          "One family member who decides when to move ahead.",
          "Safas counted and delivered to the assembly point.",
          "A car following behind for anyone who cannot walk.",
          "Music timings, because outdoor music usually has to stop by 10 pm.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can you arrange only the baraat band?",
        a: "Yes. You can book just the band and dhol, or add the ghodi, lights, safas and welcome.",
      },
      {
        q: "Do we need permission for a baraat in Delhi?",
        a: "It depends on the route and the local police area, especially on public roads. The venue usually knows the local practice. We help you check it early and keep the procession clear of traffic.",
      },
      {
        q: "What if the groom does not want a ghodi?",
        a: "Vintage cars, open jeeps, a decorated e-rickshaw or simply walking in with the dhol all work well. The venue's entry gate decides what fits.",
      },
      {
        q: "What time should the baraat start?",
        a: "Usually 60 to 90 minutes before the varmala. We set the exact time from your muhurat, the distance and the venue's music rules.",
      },
    ],
    related: ["services/sangeet-dj-choreography", "services/wedding-car-decoration", "services/guest-hospitality", "wedding-planner-delhi-ncr"],
    reading: ["roka-to-reception-every-wedding-ceremony-explained-in-simple-words"],
    service: "Baraat arrangement",
    message: "Namaste WeddingVale! I'd like to arrange a baraat.",
  },
  {
    path: "services/guest-hospitality",
    name: "Guest hospitality",
    title: "Wedding Guest Hospitality & RSVP Team | WeddingVale",
    description:
      "Wedding hospitality services in Delhi NCR and beyond: airport pickups, hotel check-ins, welcome kits, a guest help desk and room lists, handled for you.",
    eyebrow: "Guest welcome",
    h1: ["Wedding guest hospitality,", "from airport to room."],
    answer:
      "WeddingVale runs wedding hospitality for families in Delhi NCR and at destination weddings. Our team manages airport and station pickups, hotel check-ins, welcome kits and a help desk, so your guests always know where to go and your family is not answering calls all day.",
    image: { src: "/images/reception-lake.webp", alt: "Lakeside venue prepared to welcome wedding guests" },
    includes: [
      { title: "Guest list and RSVP", text: "Who is coming, when they land and what they need." },
      { title: "Airport and station pickups", text: "Cars matched to arrival times, with a name board." },
      { title: "Hotel check-in", text: "Rooms allotted in advance, with keys ready." },
      { title: "Welcome kits", text: "Snacks, water, an itinerary and a small gift in each room." },
      { title: "Help desk", text: "A staffed desk at the hotel for every question." },
      { title: "Shuttles", text: "Transfers between hotel and venue for each function." },
    ],
    sections: [
      {
        heading: "What does a wedding hospitality team do?",
        body: [
          "A wedding hospitality team looks after guests from arrival to departure. They keep one master list with names, flights, room numbers, food needs and contact numbers, and update it as plans change.",
          "On the day, they greet guests, solve small problems and move people between functions on time. The family can host instead of coordinating.",
        ],
      },
      {
        heading: "What to put in a welcome kit",
        body: ["Useful beats expensive. Guests reach for these first."],
        list: [
          "A printed plan with function timings, dress colours and helpline numbers.",
          "Water, dry snacks and something sweet from your home town.",
          "Basic medicines, safety pins and wet wipes.",
          "A shawl in the hills, or a fan and sunscreen at the beach.",
          "A handwritten note from the couple.",
        ],
      },
    ],
    faqs: [
      {
        q: "When do I need a hospitality team for my wedding?",
        a: "If more than about 50 guests are travelling or staying in a hotel, a dedicated team is worth it. For a local wedding, a help desk on the main day may be enough.",
      },
      {
        q: "Can you handle RSVPs?",
        a: "Yes. We can call or message your guest list, record travel details and share a clear count with the caterer and hotel.",
      },
      {
        q: "Do you arrange guest travel to destination weddings?",
        a: "Yes. We arrange travel and rooms for guests, along with local transfers, for weddings anywhere in India.",
      },
      {
        q: "How do you look after elderly guests?",
        a: "We mark them on the guest list, keep ground-floor or lift-access rooms, arrange wheelchairs if needed and seat them close to the function.",
      },
    ],
    related: ["destination-weddings", "services/wedding-return-gifts", "services/wedding-venue-booking", "services/wedding-catering"],
    reading: ["destination-wedding-in-india-best-places-and-simple-planning-tips"],
    service: "Wedding guest hospitality",
    message: "Namaste WeddingVale! I need help with wedding guest hospitality.",
  },
  {
    path: "services/wedding-return-gifts",
    name: "Wedding return gifts",
    title: "Wedding Return Gifts & Hampers for Guests | WeddingVale",
    description:
      "Wedding return gifts for guests, from simple favours to premium hampers. We help you choose, pack, label and hand them out at your wedding in Delhi NCR.",
    eyebrow: "Return gifts",
    h1: ["Wedding return gifts,", "packed and handed out."],
    answer:
      "WeddingVale puts together wedding return gifts and hampers for guests: choosing the gift, packing it, labelling it with your names or monogram and handing it out at the venue. We work to your budget per guest, and can prepare a separate hamper for close family.",
    image: { src: "/images/candle-table.webp", alt: "Styled wedding table where guests receive their favours" },
    includes: [
      { title: "Gift ideas by budget", text: "A few good options at your price per guest, not a huge catalogue." },
      { title: "Custom packaging", text: "Boxes, potlis or baskets in your wedding colours." },
      { title: "Labels and tags", text: "Your names, date and monogram, with a short thank-you note." },
      { title: "Family hampers", text: "A richer set for close relatives and the other family." },
      { title: "Packing and delivery", text: "Counted, packed and brought to the venue or hotel." },
      { title: "Hand-out team", text: "Given to guests as they leave, with a list so nobody is missed." },
    ],
    sections: [
      {
        heading: "Return gift ideas guests actually use",
        body: ["Pick something small, useful and easy to carry."],
        list: [
          "Dry fruits, mithai or artisanal chocolate in a reusable box.",
          "A small brass or silver-plated diya or bowl.",
          "Scented candles or attar.",
          "A potted plant or seed kit.",
          "Tea, coffee or spice sets from your home state.",
          "Bangles, potlis or stoles for mehndi guests.",
        ],
      },
      {
        heading: "How many return gifts should I order?",
        body: [
          "Order one per household for the wedding and reception, and one per person for small functions such as mehndi. Add about ten percent extra.",
          "Avoid heavy or breakable gifts if many guests are flying home.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is a good budget for wedding return gifts?",
        a: "Many families look for gifts under ₹200, ₹500 or ₹1,000 per household. Decide the total first, divide it by the number of families, then choose the best item at that price. We can suggest options for each range.",
      },
      {
        q: "When should I order wedding return gifts?",
        a: "Four to six weeks before the wedding, or earlier if you want names printed or engraved.",
      },
      {
        q: "Can you personalise the gifts?",
        a: "Yes. We can add your names, date, monogram or a thank-you note on the box, tag or gift itself, depending on the item.",
      },
      {
        q: "Do return gifts go to every guest?",
        a: "Usually to every household. Close family often get a separate hamper, and mehndi or sangeet guests may get a small favour of their own.",
      },
    ],
    related: ["services/guest-hospitality", "services/wedding-invitations", "services/wedding-decoration", "packages"],
    reading: ["wedding-budget-guide-how-to-plan-without-stress"],
    service: "Wedding return gifts and hampers",
    message: "Namaste WeddingVale! I'd like to ask about wedding return gifts.",
  },
  {
    path: "services/wedding-car-decoration",
    name: "Wedding car decoration",
    title: "Wedding Car Decoration with Flowers in Delhi | WeddingVale",
    description:
      "Wedding car decoration in Delhi NCR with fresh flowers for the baraat, vidaai and couple exit. Simple or grand designs, fixed safely without harming the paint.",
    eyebrow: "Car decoration",
    h1: ["Wedding car decoration", "with fresh flowers."],
    answer:
      "WeddingVale decorates wedding cars in Delhi NCR with fresh flowers for the baraat, the vidaai and the couple's exit. Designs run from a simple bonnet garland to a fully dressed car, matched to your wedding colours and fixed so the windscreen, mirrors and lights stay clear.",
    image: { src: "/images/stage-florals.webp", alt: "Fresh pink wedding flowers used across the stage and car décor" },
    includes: [
      { title: "Fresh flower design", text: "Roses, marigold, orchids or seasonal flowers in your colours." },
      { title: "Baraat car", text: "A bold look for the groom's arrival." },
      { title: "Vidaai car", text: "Soft florals and petals for the bride's farewell." },
      { title: "Name board", text: "The couple's names or monogram, if you want them." },
      { title: "Paint-safe fixing", text: "Ribbons, soft ties and removable grips, not strong tape." },
      { title: "At your place", text: "Done at home or at the venue, timed to stay fresh." },
    ],
    sections: [
      {
        heading: "Simple or full car decoration?",
        body: [
          "A simple design uses a bonnet arrangement, a ribbon and small bunches on the door handles. It is quick, elegant and suits dark cars very well.",
          "A full design adds roof strings, side garlands and a rear arrangement. It looks grand in photos, but needs a slower drive.",
        ],
      },
      {
        heading: "Tips to keep the car fresh and safe",
        body: ["A little planning avoids drooping flowers and scratches."],
        list: [
          "Wash and dry the car first, and share its model and colour.",
          "Decorate two to three hours before use, and later still in summer.",
          "Park in the shade after decorating.",
          "Keep the windscreen, mirrors, lights and number plate clear.",
          "Drive slowly, and remove everything the same night.",
        ],
      },
    ],
    faqs: [
      {
        q: "How long does wedding car decoration take?",
        a: "A simple design takes about 45 to 60 minutes. A full floral car can take two hours or more.",
      },
      {
        q: "Will the decoration damage my car's paint?",
        a: "It should not, when it is done with ribbons, soft ties and removable grips on a clean, dry car. We avoid strong tape on painted panels.",
      },
      {
        q: "Which flowers are best for car decoration?",
        a: "Roses, orchids, carnations and marigold hold up well outdoors. Very delicate flowers wilt fast in heat and wind.",
      },
      {
        q: "Can you decorate the car at the venue?",
        a: "Yes. For the vidaai, the car is usually decorated at the venue while the pheras are going on, so the flowers are still fresh.",
      },
    ],
    related: ["services/baraat", "services/wedding-decoration", "services/haldi-mehndi-decoration", "wedding-planner-delhi-ncr"],
    reading: ["roka-to-reception-every-wedding-ceremony-explained-in-simple-words"],
    service: "Wedding car decoration",
    message: "Namaste WeddingVale! I'd like wedding car decoration.",
  },
];
