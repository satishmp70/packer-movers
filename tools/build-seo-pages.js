/**
 * Builds the area landing pages (packers-and-movers-<area>.html), the service
 * pages, the all-India page and the "Mumbai to <city>" route pages, plus
 * llms.txt and the route entries in sitemap.xml. Area and service content is
 * below; route content is in tools/routes-data.js. Reuses the site's shared
 * shell (head assets, header, footer, scripts) from an existing page.
 *
 *   node tools/build-seo-pages.js .   then   node tools/prerender.js .
 *
 * Edit the AREAS / SERVICES data here (routes: tools/routes-data.js), not the generated HTML.
 * Only state facts the business has confirmed: no invented reviews, counts or prices.
 */
const fs = require("fs"), path = require("path"), vm = require("vm");
process.chdir(process.argv[2] || ".");
const SITE = "https://konnectpackers.com";
const MAIN_TEL = "7775999941";

// Branch details come from config.js so there is one source of truth.
const ctx = { window: {} }; ctx.window = ctx; vm.createContext(ctx);
vm.runInContext(fs.readFileSync("assets/js/config.js", "utf8"), ctx);
// The route price tables use the same formula as the on-page calculator.
vm.runInContext(fs.readFileSync("assets/js/modules/calculator.js", "utf8"), ctx);
const ROUTE_DATA = Object.fromEntries(require("./routes-data.js").map(r => [r.id, r]));
const ROUTES = ctx.KM.config.routes.map(([id, name]) => {
  if (!ROUTE_DATA[id]) throw new Error("No content in tools/routes-data.js for route: " + id);
  return { ...ROUTE_DATA[id], name, url: "/packers-and-movers-mumbai-to-" + id };
});
const ALL_INDIA = "/packers-and-movers-mumbai-to-all-over-india";
const BRANCH = Object.fromEntries(ctx.KM.config.branches.map(b => [b.id, b]));

const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const fmtTel = t => `+91 ${t.slice(0, 5)} ${t.slice(5)}`;
const ICON = { home: "fa-house-chimney", packing: "fa-box-open", office: "fa-building", bike: "fa-motorcycle", car: "fa-car-side", loading: "fa-dolly" };

/* ------------------------------------------------------------------ SERVICES */
const SERVICES = [
  {
    id: "home", slug: "home-shifting-mumbai", anchor: "home-shifting", name: "Home Shifting",
    title: "Home Shifting Services in Mumbai – House Shifting | Konnect",
    desc: "Home and house shifting in Mumbai, Thane & Navi Mumbai: packing, loading, transport and unpacking by one team. Local & all-India moves.",
    h1: ["Home Shifting Services", "in Mumbai"],
    lead: "Complete house shifting by one accountable team: we pack, load, move, unload and unpack, within Mumbai or to any city in India.",
    img: ["home-shifting.svg", "Home shifting in Mumbai – house with packed boxes"],
    intro: [
      "Moving house is a big event, so it pays to use a mover with an established record. Konnect Packers And Movers has handled household shifting for more than 20 years, from single-room moves to large family homes.",
      "Local household shifting within Mumbai is the most common and least expensive kind of move, and most local moves are finished in a day. For moves to another city we provide door-to-door delivery anywhere in India through our transport network."
    ],
    includes: ["Pre-move survey and a written quote", "Packing with bubble wrap, cartons and stretch film", "Furniture dismantling and reassembly", "Loading, transport and unloading by trained staff", "Unpacking and placement at your new home", "Bike and car transport on the same move, if needed"],
    steps: [
      ["Survey & quote", "Tell us what you are moving, the floors and lift access at both ends, and the date. We give a clear quote with no hidden charges."],
      ["Packing day", "Our team brings all packing material. Fragile items, electronics and furniture are packed separately and labelled by room."],
      ["Loading & transport", "Goods are loaded in order so they can be unloaded room by room, and moved in a closed vehicle."],
      ["Unload & unpack", "We unload, reassemble furniture and unpack, so you can settle in on the same day for local moves."]
    ],
    faq: [
      ["How much does home shifting cost in Mumbai?", "Total household relocation typically costs Rs. 10,000 – Rs. 44,000, depending on the volume of goods, distance, floor and lift access. Use our cost calculator on the pricing page, or call 77759 99941 for an exact quote."],
      ["How long does a local house shift take?", "Most local moves within Mumbai are packed, moved and unloaded in a single day. Larger homes may need a separate packing day."],
      ["Do you shift households to other cities?", "Yes. We provide domestic household shifting across India with door-to-door delivery, and can move your bike or car along with your goods."],
      ["How should I prepare before the movers arrive?", "Book your society's lift and loading time if needed, keep jewellery, cash and documents with you, empty and defrost the fridge a day before, and set aside anything you do not want packed."]
    ]
  },
  {
    id: "packing", slug: "packing-and-unpacking-mumbai", anchor: "packing", name: "Packing & Unpacking",
    title: "Packing and Unpacking Services in Mumbai | Konnect Packers",
    desc: "Packing and unpacking in Mumbai: bubble wrap, cartons, crates for fragile items and furniture wrapping. We bring all material. Usually done in a day.",
    h1: ["Packing & Unpacking Services", "in Mumbai"],
    lead: "Our packers arrive with all the equipment and packing material, pack every item for the journey, and unpack it at your new place.",
    img: ["packing.svg", "Open box with items, bubble wrap and packing tape"],
    intro: [
      "Good packing decides whether your things arrive intact. Our experts bring every material needed, go through your items and their quantity with you, and agree a convenient date.",
      "Packing and unpacking is usually completed in a single day. You can book it as part of a full move, or on its own if you are arranging transport separately."
    ],
    includes: ["Bubble wrap, corrugated sheets and cartons", "Separate packing for glassware, crockery and electronics", "Furniture wrapping and dismantling", "Wardrobe and clothes packing", "Clear labelling by room and contents", "Unpacking and removal of packing waste"],
    steps: [
      ["Inventory", "We go through your items and their quantity with you so the right amount of material is brought."],
      ["Fragile first", "Glassware, crockery, mirrors, TVs and appliances are packed individually with extra cushioning."],
      ["Furniture & bulky items", "Beds and wardrobes are dismantled where needed and wrapped to protect against scratches."],
      ["Label & unpack", "Every carton is labelled by room, so unpacking at the new place is quick and organised."]
    ],
    faq: [
      ["Do I need to provide packing material?", "No. Our team brings all the equipment and packing material needed."],
      ["Can I book only packing, without transport?", "Yes. Packing and unpacking can be booked on its own or as part of a complete shifting service."],
      ["How do you pack fragile items?", "Fragile items are wrapped individually in bubble wrap, cushioned inside sturdy cartons and marked fragile so they are handled with care during loading."],
      ["How long does packing take?", "Packing for most homes is completed in a single day. We agree the date and timing with you in advance."]
    ]
  },
  {
    id: "loading", slug: "loading-and-unloading-mumbai", anchor: "loading", name: "Loading & Unloading",
    title: "Loading and Unloading Services in Mumbai | Konnect Packers",
    desc: "Loading and unloading in Mumbai by trained staff: careful lifting, stair and lift handling, ordered loading and safe unloading. Local and cross-city.",
    h1: ["Loading & Unloading Services", "in Mumbai"],
    lead: "Loading and unloading is where most damage happens, so we leave it to trained hands who lift, carry and stack your goods the right way.",
    img: ["loading.svg", "Movers loading packed boxes into a truck"],
    intro: [
      "Heavy furniture, appliances and cartons have to come down stairs or service lifts, through narrow society gates and into the truck without a scratch. Our trained loaders do this every day across Mumbai, Thane and Navi Mumbai.",
      "You can book loading and unloading as part of a complete move, or on its own if you have arranged your own vehicle. The price depends on the quantity of goods, the floor and lift access at both ends, and the distance. The final price is confirmed after a free site visit."
    ],
    includes: ["Trained loading staff with lifting equipment", "Stair and service-lift handling", "Furniture dismantling where needed to fit doors and lifts", "Ordered loading so goods unload room by room", "Securing goods inside the vehicle against movement", "Careful unloading and placement at the destination"],
    steps: [
      ["Plan the slot", "Tell us the floors, lift access and society shifting hours at both ends. We plan the loading slot around them."],
      ["Protect & lift", "Furniture and appliances are wrapped, then carried with the right grip and equipment. Heavy items are never dragged."],
      ["Load in order", "Cartons and furniture are loaded in a planned order and tied down so nothing shifts on the road."],
      ["Unload & place", "At the new place we unload in reverse order and put every item in the room you choose."]
    ],
    faq: [
      ["How much do loading and unloading cost in Mumbai?", "It depends on the quantity of goods, floors, lift access and distance. See indicative charges on our pricing page; the final price is confirmed after a free site visit."],
      ["Can I book only loading and unloading?", "Yes. If you have your own vehicle or only need help at one end, you can book loading and unloading on its own."],
      ["What if my building has no lift?", "Our team carries goods by stairs. Tell us the floor in advance so we send enough people and plan the time."],
      ["Do you handle cross-city moves?", "Yes. We load at your current home and unload at your new home in another city, with door-to-door delivery across India."]
    ]
  },
  {
    id: "office", slug: "office-shifting-mumbai", anchor: "office", name: "Office Shifting",
    title: "Office Shifting in Mumbai – Office Relocation | Konnect",
    desc: "Office shifting in Mumbai with minimum downtime: IT equipment, files and furniture packed and moved safely, including interstate office moves.",
    h1: ["Office Shifting Services", "in Mumbai"],
    lead: "We pack and move your office supplies, equipment and furniture with minimum downtime, within Mumbai or across states.",
    img: ["office.svg", "Office shifting in Mumbai – office with moving boxes"],
    intro: [
      "Every hour an office is closed costs money. We plan office relocation around your working hours so that productivity loss is kept to a minimum, with a dedicated shifting consultant as your single point of contact.",
      "Our transport network supports commercial moves across states and over long distances, as well as local office moves between Mumbai's business districts."
    ],
    includes: ["Dedicated shifting consultant", "Packing of computers, servers and IT equipment", "Files and records packed and labelled by department", "Workstation and furniture dismantling and setup", "Moves scheduled for nights or weekends on request", "Interstate and long-distance office moves"],
    steps: [
      ["Site visit & plan", "Your consultant surveys the office and agrees a schedule that keeps downtime to a minimum."],
      ["Department-wise packing", "Equipment, files and furniture are packed and labelled by department and desk."],
      ["Move", "Everything is moved in planned batches, outside working hours where required."],
      ["Setup", "Furniture is reassembled and items are placed by the labelled layout so teams can start work quickly."]
    ],
    faq: [
      ["Can you shift our office over a weekend or at night?", "Yes. We can schedule the move outside your working hours to reduce downtime. Discuss timing with your shifting consultant."],
      ["Do you move offices to other states?", "Yes. Our network supports interstate and long-distance office relocation."],
      ["How is IT equipment protected?", "Computers and electronics are packed individually with cushioning and kept upright in the vehicle. We recommend you back up your data before the move."],
      ["How do I get an office shifting quote?", "Call 77759 99941 or use the quote form. A consultant will arrange a survey and give you a clear quote."]
    ]
  },
  {
    id: "bike", slug: "bike-transportation-mumbai", anchor: "bike", name: "Bike Transportation",
    title: "Bike Transportation in Mumbai – Bike Shifting | Konnect",
    desc: "Bike transportation from Mumbai to anywhere in India: your bike packed and moved safely, protected from road and weather damage. Free quote.",
    h1: ["Bike Transportation", "in Mumbai"],
    lead: "Send your bike to your new city without riding it there. We pack it, move it and deliver it to your door.",
    img: ["vehicle.svg", "Bike transportation in Mumbai – carrier truck with car and bike"],
    intro: [
      "Riding a bike over a long distance is tiring, and the bike itself can be damaged by road conditions or weather. Moving a costly vehicle along with your other goods is also difficult to arrange on your own.",
      "Konnect makes bike transportation simple: we pack your bike and move it safely, on its own or together with your household goods, to anywhere in India."
    ],
    includes: ["Bike wrapped to protect paint, tank and mirrors", "Secured in the vehicle so it does not shift in transit", "Moved alone or with your household goods", "Door-to-door delivery anywhere in India"],
    steps: [
      ["Book", "Share pickup and delivery locations and your bike model to get a quote."],
      ["Pack", "The bike is wrapped and protected; we advise you on fuel level and removing loose accessories."],
      ["Transport", "The bike is loaded and secured for the journey."],
      ["Deliver", "Your bike is delivered to your door and checked with you on handover."]
    ],
    faq: [
      ["What documents do I need for bike transportation?", "Keep a copy of the RC and insurance with the bike, and carry the originals yourself. Our team will tell you if anything else is needed for your route."],
      ["Should I empty the fuel tank?", "Keep only a small amount of fuel in the tank. Our team will advise you at pickup."],
      ["Can you move my bike with my household goods?", "Yes. Your bike can travel with your household goods on the same move."],
      ["Do you transport bikes to other cities?", "Yes, we deliver bikes door to door anywhere in India."]
    ]
  },
  {
    id: "car", slug: "car-transportation-mumbai", anchor: "car", name: "Car Transportation",
    title: "Car Transportation in Mumbai – Car Shifting | Konnect",
    desc: "Car transportation from Mumbai to anywhere in India with 20+ vehicle carriers. Door-to-door car shifting, delivered without a scratch. Free quote.",
    h1: ["Car Transportation", "in Mumbai"],
    lead: "With more than 20 vehicle carriers, we move your car safely and deliver it door to door, anywhere in India.",
    img: ["vehicle.svg", "Car transportation in Mumbai – car carrier truck"],
    intro: [
      "Driving your car across the country means days on the road, fuel, tolls and wear on the vehicle. Car transportation lets you fly or travel by train while your car is moved for you.",
      "Konnect operates more than 20 dedicated vehicle carriers and delivers cars door to door all over India, on their own or as part of a complete household move."
    ],
    includes: ["20+ dedicated vehicle carriers", "Car condition checked and noted at pickup", "Secured on the carrier for the whole journey", "Door-to-door delivery all over India", "Can be combined with home shifting"],
    steps: [
      ["Book", "Share your car model, pickup and delivery cities and preferred date."],
      ["Inspection", "The car's condition is checked and recorded with you at pickup."],
      ["Transport", "Your car is loaded onto a dedicated vehicle carrier and secured."],
      ["Delivery", "The car is delivered to your door and inspected with you on handover."]
    ],
    faq: [
      ["How do you transport cars?", "Cars are moved on dedicated vehicle carriers. We have more than 20 of them, and the car is secured for the entire journey."],
      ["Which documents should I keep ready?", "Keep copies of the RC and insurance in the car and carry the originals yourself. Our team will confirm anything else needed for your route."],
      ["Can you move my car along with my household goods?", "Yes. Car transportation can be combined with your home shifting so everything is planned together."],
      ["Do you deliver cars outside Maharashtra?", "Yes, we deliver cars door to door anywhere in India."]
    ]
  }
];

/* --------------------------------------------------------------------- AREAS */
// intro, local notes and FAQs are written per area so each page has its own content.
const AREAS = [
  {
    id: "mira-road", seoName: "Mira Road", side: "East", locality: "Mira Bhayandar", region: "Thane district",
    areas: ["Mira Road East", "Bhayandar East", "Bhayandar West", "Kashimira", "Shanti Nagar", "Naya Nagar", "Beverly Park", "Kanakia", "Golden Nest", "Uttan"],
    intro: [
      "Mira Road East is home to our head office at Puja Pushp CHS on Deepak Hospital Road, Indralok Phase 4. The team here handles home and office shifting across Mira Road and Bhayandar, and coordinates every Konnect branch from Virar to Dadar.",
      "Mira Road and Bhayandar sit between Mumbai, Thane and the Vasai-Virar belt, so much of our work here is moves into the western suburbs, across Ghodbunder Road to Thane, and long-distance shifting with door-to-door delivery."
    ],
    notes: [
      ["Large housing complexes", "Townships and societies in Shanti Nagar, Beverly Park and Kanakia usually ask for advance notice, fixed shifting hours and a booked service lift. Share the rules and we plan the loading slot around them."],
      ["Kashimira and the Dahisar check naka", "Moves towards Mumbai pass Kashimira and the Dahisar check naka, which are congested for much of the day. We time departures to avoid the peak hours."],
      ["Moves to Thane via Ghodbunder Road", "Ghodbunder Road has heavy-vehicle timing restrictions and frequent traffic. We plan the route and timing so your goods reach Thane when the society allows unloading."]
    ],
    faq: [
      ["Where is the Konnect Packers And Movers head office?", "Our head office is at Shop No. 05, Puja Pushp CHS, Deepak Hospital Road, Indralok Phase 4, Mira Road East, Mira Bhayandar 401105, near Orange Hospital. It is open 24 hours, and all enquiries are handled from here."],
      ["Do you shift from Mira Road or Bhayandar to Mumbai and Thane?", "Yes. We move households and offices from Mira Road and Bhayandar to any part of Mumbai, Thane and Navi Mumbai, and door to door anywhere in India."]
    ]
  },
  {
    id: "virar", side: "West", locality: "Vasai-Virar", region: "Palghar district",
    areas: ["Virar West", "Virar East", "Agashi", "Bolinj", "Arnala", "Global City", "Manvelpada", "Vasai", "Nalasopara", "Palghar"],
    intro: [
      "Our Virar branch is on Agashi Road, and the Konnect team here shifts homes and offices across both sides of the railway line, from the large housing complexes of Global City to bungalows in Bolinj, Agashi and Arnala.",
      "Many families in Virar move here from the city or move onward to Mumbai, Thane, Pune or other states, so a large share of our Virar work is longer-distance shifting with door-to-door delivery."
    ],
    notes: [
      ["Moves to and from the city", "Moves between Virar and central or south Mumbai cover a long distance on busy roads. We plan departure times so the truck reaches the destination when the society allows unloading."],
      ["New high-rise societies", "Newer towers in Virar West and Global City usually need a society NOC and a booked service lift. Arrange these early and we will plan the loading slot around them."],
      ["Bungalows and older houses", "Independent houses in Agashi, Bolinj and Arnala often have narrow access lanes, so we may use a smaller vehicle to shuttle goods to the main truck."]
    ],
    faq: [
      ["Do you shift households from Virar to Mumbai city?", "Yes. We regularly plan moves from Virar to the western suburbs and to central and south Mumbai, timing the journey around society loading rules at both ends."],
      ["Where is your Virar branch?", "Our Virar branch is at Shop No.2, Tulsi CHS, near Central Bank, Agashi Road, Virar West, and it is open 24 hours."]
    ]
  },
  {
    id: "nalasopara", side: "West", locality: "Vasai-Virar", region: "Palghar district",
    areas: ["Nalasopara West", "Nalasopara East", "Sriprastha", "Achole", "Tulinj", "Vasai West", "Vasai East", "Virar", "Naigaon"],
    intro: [
      "Our Sriprastha Complex branch serves families and businesses across Nalasopara East and West, Achole, Tulinj, Vasai and Naigaon, with quick pickups for local shifting within the Vasai-Virar belt.",
      "Being a short distance from our Virar branch, the Nalasopara team can draw on extra staff and vehicles for bigger moves and long-distance shifting."
    ],
    notes: [
      ["East–West crossings", "Crossing between Nalasopara East and West means going over the railway line, which gets congested at peak hours. We schedule local moves to avoid the worst traffic."],
      ["Dense residential lanes", "Many buildings in Achole, Tulinj and Sriprastha stand on narrow lanes, so we check vehicle access in advance and use a smaller vehicle where needed."],
      ["Monsoon moves", "Low-lying parts of Vasai-Virar can see waterlogging in the monsoon. Goods are wrapped in waterproof covering, and we keep a flexible date if roads flood."]
    ],
    faq: [
      ["Do you do same-day shifting within Nalasopara?", "Yes. Local moves within Nalasopara, Vasai and Virar are usually completed in a single day."],
      ["Do you move from Nalasopara to Thane or Pune?", "Yes. We offer door-to-door shifting from Nalasopara to Thane, Pune and anywhere in India."]
    ]
  },
  {
    id: "dahisar", side: "West", locality: "Mumbai", region: "Mumbai Suburban",
    areas: ["Dahisar West", "Dahisar East", "Borivali", "Kandivali", "Mira Road", "Bhayandar", "Rawalpada", "Anand Nagar", "Kashimira"],
    intro: [
      "Our branch at Magnum Heights on LT Road, Dahisar West, sits at the northern edge of Mumbai, between the western suburbs and Mira-Bhayandar.",
      "From here we handle moves within Dahisar, Borivali and Kandivali, moves across the city boundary to Mira Road, Bhayandar and Kashimira, and onward shifting towards Thane and Gujarat."
    ],
    notes: [
      ["Crossing the Dahisar check naka", "Moves to Mira Road, Bhayandar or Thane pass the Dahisar check naka, which gets heavily congested. We plan timing to avoid the peak hours."],
      ["Society rules in Borivali and Kandivali", "Large housing societies often restrict shifting to certain hours and ask for advance notice. Share your society's rules and we will work within them."],
      ["Moves toward Gujarat", "Dahisar is on the route north, which makes it a natural pickup point for household and vehicle moves to Gujarat and beyond."]
    ],
    faq: [
      ["Do you shift from Dahisar to Mira Road or Bhayandar?", "Yes. Moves between Dahisar and Mira-Bhayandar are some of our most common local moves and are usually completed the same day."],
      ["Can you move my car from Dahisar to another state?", "Yes. We move cars and bikes door to door from Dahisar to anywhere in India."]
    ]
  },
  {
    id: "malad", side: "East", locality: "Mumbai", region: "Mumbai Suburban",
    areas: ["Malad East", "Malad West", "Kurar Village", "Dindoshi", "Kandivali East", "Goregaon East", "Marve", "Orlem", "Malvani"],
    intro: [
      "Our branch in Kurar Village, Malad East, covers both sides of Malad as well as Dindoshi, Kandivali East and Goregaon East.",
      "The area mixes high-rise residential towers, older chawls and commercial offices, so our Malad team handles everything from flat shifting in large societies to office relocation along the Western Express Highway."
    ],
    notes: [
      ["High-rise towers", "Many Malad East and Dindoshi societies have strict shifting hours and service lift bookings. We plan the loading slot with your society in advance."],
      ["Offices near the highway", "Commercial buildings near the Western Express Highway often allow moves only after office hours. We can schedule office shifting for evenings or weekends."],
      ["Malad West lanes", "Areas such as Orlem, Malvani and Marve have narrower roads, so we confirm vehicle access before moving day."]
    ],
    faq: [
      ["Do you shift offices in Malad?", "Yes. We relocate offices in Malad and nearby areas, scheduling the move outside working hours where needed to reduce downtime."],
      ["Can you shift a flat in a high-rise society in Malad?", "Yes. We work within your society's shifting hours and service lift booking. Let us know the rules when you book."]
    ]
  },
  {
    id: "goregaon", side: "West", locality: "Mumbai", region: "Mumbai Suburban",
    areas: ["Goregaon West", "Goregaon East", "Jawahar Nagar", "Bangur Nagar", "Motilal Nagar", "Aarey Colony", "Oshiwara", "Jogeshwari", "Malad"],
    intro: [
      "From our S.V. Road branch in Jawahar Nagar, we shift homes and offices across Goregaon East and West, from established neighbourhoods like Bangur Nagar and Motilal Nagar to the newer towers in Goregaon East.",
      "Goregaon East is also a major office district, so the Goregaon team regularly handles commercial relocation as well as household moves."
    ],
    notes: [
      ["S.V. Road and Link Road traffic", "S.V. Road and Link Road are congested for much of the day. We plan routes and timing so loading is not held up."],
      ["Corporate offices in Goregaon East", "Offices along the Western Express Highway usually set specific hours for moves and goods lift use. We coordinate with building management for you."],
      ["Older housing colonies", "Buildings in Motilal Nagar and Jawahar Nagar may not have lifts, so we assign enough staff to carry goods safely by stairs."]
    ],
    faq: [
      ["Do you move offices in Goregaon East?", "Yes. We relocate offices in Goregaon East and coordinate with building management on move timings and goods lift use."],
      ["Can you shift goods from a building without a lift?", "Yes. We assign extra staff for staircase carrying. Tell us the floor when you book so the quote is accurate."]
    ]
  },
  {
    id: "andheri", side: "West", locality: "Mumbai", region: "Mumbai Suburban",
    areas: ["Andheri West", "Andheri East", "Lokhandwala", "Versova", "Oshiwara", "Four Bungalows", "JB Nagar", "Marol", "Chakala", "Juhu"],
    intro: [
      "Our branch in Lokhandwala Complex, Andheri West, handles apartment shifting across Andheri West, Versova, Oshiwara and Four Bungalows, and office relocation around Marol, Chakala and JB Nagar in Andheri East.",
      "Andheri has a large population of working professionals who move between rented homes, so the team here regularly handles quick local moves and longer moves to other cities."
    ],
    notes: [
      ["Rented flats and society rules", "Many Andheri West towers ask for a society NOC and fixed shifting hours. Share these early and we will schedule the loading slot around them."],
      ["Andheri East offices", "Commercial buildings around Marol, Chakala and the airport area often allow moves only after working hours. We can shift your office in the evening or at the weekend."],
      ["Crossing between East and West", "Moving between Andheri East and West means crossing the railway line, which is slow at peak hours. We time local moves to avoid it."]
    ],
    faq: [
      ["Do you provide local house shifting within Andheri?", "Yes. Our Andheri team handles local shifting within Andheri and nearby areas such as Lokhandwala, Versova and Oshiwara, usually completed the same day."],
      ["Do you shift offices in Andheri East?", "Yes. We relocate offices around Marol, Chakala and JB Nagar, and can work outside office hours to reduce downtime."]
    ]
  },
  {
    id: "santacruz", side: "West", locality: "Mumbai", region: "Mumbai Suburban",
    areas: ["Santacruz West", "Santacruz East", "Khar", "Bandra", "Vile Parle", "Juhu", "Kalina", "BKC", "Vakola"],
    intro: [
      "Our S.V. Road branch serves Santacruz, Khar, Bandra, Vile Parle and Juhu, along with Kalina, Vakola and the Bandra Kurla Complex (BKC) on the east side.",
      "Homes in this part of Mumbai often hold furniture, artwork and electronics that need careful packing, and the area's offices, especially around BKC, need well-planned commercial moves."
    ],
    notes: [
      ["Careful packing for valuable items", "Artwork, mirrors, glass tables and expensive electronics are packed individually with extra cushioning and, where needed, wooden crating."],
      ["BKC and Kalina offices", "Office buildings in BKC typically have strict rules on move timings, goods lifts and entry permissions. We plan the move with building management."],
      ["Narrow lanes in Khar and Santacruz West", "Some older lanes cannot take a large truck, so we shuttle goods with a smaller vehicle to the main truck."]
    ],
    faq: [
      ["Do you pack expensive furniture and artwork?", "Yes. Valuable and fragile items are packed individually with extra cushioning, and wooden crating can be arranged where needed."],
      ["Do you relocate offices in BKC?", "Yes. We plan BKC office moves around building rules on timings, goods lifts and entry permissions."]
    ]
  },
  {
    id: "dadar", side: "East", locality: "Mumbai", region: "Mumbai City",
    areas: ["Dadar East", "Dadar West", "Matunga", "Parel", "Lower Parel", "Prabhadevi", "Wadala", "Sion", "Worli", "Mahim"],
    intro: [
      "From Dada Saheb Phalke Marg in Dadar East, our Dadar branch covers South-Central Mumbai: Matunga, Parel, Lower Parel, Worli, Prabhadevi, Wadala, Sion and Mahim.",
      "This is one of the oldest parts of the city, where traditional chawls and older buildings stand next to new towers and offices, so each move needs a different approach."
    ],
    notes: [
      ["Old buildings without lifts", "Many buildings in Dadar, Matunga and Parel have no lift and narrow staircases. We send enough trained staff to carry goods safely, and dismantle furniture that will not fit."],
      ["Narrow lanes and busy markets", "Areas around the Dadar market and station are crowded for most of the day, so we often load early in the morning or late in the evening."],
      ["Towers in Lower Parel and Worli", "New high-rise towers have strict shifting rules and service lift bookings. We plan the slot with your society in advance."]
    ],
    faq: [
      ["Can you shift from an old building without a lift in Dadar?", "Yes. We assign extra staff for staircase carrying and dismantle large furniture where needed. Mention the floor when you book."],
      ["Do you shift from Dadar to the suburbs or other cities?", "Yes. We move households from Dadar to any part of Mumbai, Thane and Navi Mumbai, and door to door anywhere in India."]
    ]
  }
];

/* ---------------------------------------------------------------- TEMPLATE */
const shellSrc = fs.readFileSync("packers-and-movers-andheri.html", "utf8");
const headTail = shellSrc.slice(shellSrc.indexOf('  <meta name="theme-color"'), shellSrc.indexOf("</head>"));
const bodyPre = shellSrc.slice(shellSrc.indexOf("</head>"), shellSrc.indexOf("  <main"));
const bodyPost = shellSrc.slice(shellSrc.indexOf("</main>") + "</main>".length);

const chev = '<i class="fa-solid fa-chevron-right" style="font-size:.6rem"></i>';
const check = items => `<ul class="check-list">${items.map(i => `<li><i class="fa-solid fa-circle-check"></i>${esc(i)}</li>`).join("")}</ul>`;
const accordion = faq => `<div class="accordion" data-accordion data-reveal="right">${faq.map(([q, a], i) =>
  `<div class="accordion__item${i ? "" : " is-open"}"><button class="accordion__btn" aria-expanded="${!i}">${esc(q)}<span class="accordion__icon"><i class="fa-solid fa-plus"></i></span></button><div class="accordion__panel"><div><p>${esc(a)}</p></div></div></div>`).join("")}</div>`;
const faqLd = faq => ({ "@type": "FAQPage", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) });
const crumbsLd = list => ({ "@type": "BreadcrumbList", itemListElement: list.map(([n, u], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: SITE + u })) });
const ORG = { "@id": SITE + "/#organization" };

function head({ title, desc, url, ogAlt, ld, geo, keywords }) {
  return `<!DOCTYPE html>
<html lang="en-IN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
  <meta name="author" content="Konnect Packers And Movers">
  <link rel="canonical" href="${SITE}${url}">
${geo ? `  <meta name="geo.region" content="IN-MH">
  <meta name="geo.placename" content="${esc(geo.name)}">
  <meta name="geo.position" content="${geo.lat};${geo.lng}">
  <meta name="ICBM" content="${geo.lat}, ${geo.lng}">
` : ""}  <meta property="og:locale" content="en_IN">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Konnect Packers And Movers">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:url" content="${SITE}${url}">
  <meta property="og:image" content="${SITE}/og-image.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${esc(ogAlt)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(desc)}">
  <meta name="twitter:image" content="${SITE}/og-image.png">
  <link rel="manifest" href="site.webmanifest">
  <script type="application/ld+json">
${JSON.stringify({ "@context": "https://schema.org", "@graph": ld })}
  </script>
${headTail}`;
}

const hero = (eyebrowIcon, eyebrow, h1, lead, crumbs) => `
    <section class="page-hero">
      <div class="hero__grid-bg"></div>
      <div class="container">
        <span class="eyebrow"><i class="fa-solid ${eyebrowIcon}"></i> ${esc(eyebrow)}</span>
        <h1>${esc(h1[0])} <span class="text-gradient">${esc(h1[1])}</span></h1>
        <p>${esc(lead)}</p>
        <nav class="breadcrumb" aria-label="Breadcrumb">${crumbs.map(([n, u], i) => i === crumbs.length - 1 ? `<span>${esc(n)}</span>` : `<a href="${u}">${esc(n)}</a>${chev}`).join("")}</nav>
      </div>
    </section>`;

const faqSection = (title, faq, tel, label) => `
    <section class="section" id="faq">
      <div class="container split" style="align-items:start">
        <div class="section-head section-head--left" data-reveal="left">
          <span class="eyebrow"><i class="fa-solid fa-circle-question"></i> FAQ</span>
          <h2>${title}</h2>
          <a href="tel:+91${tel}" class="btn btn--dark" style="margin-top:1.5rem">${esc(label)} <i class="fa-solid fa-headset"></i></a>
        </div>
        ${accordion(faq)}
      </div>
    </section>`;

const routeLinks = (list = ROUTES.slice(0, ctx.KM.config.footerRoutes)) => list.map(r => `<a href="${r.url}">Mumbai to ${esc(r.name)}</a>`).join(" · ");
const routesSection = intro => `
    <section class="section section--alt" style="padding-top:3rem;padding-bottom:3rem">
      <div class="container">
        <h2 style="font-size:1.3rem">From Mumbai to all over India</h2>
        <p>${intro} ${routeLinks()} · <a href="${ALL_INDIA}">all other cities</a></p>
      </div>
    </section>`;

const page = (dataPage, headHtml, mainHtml) =>
  headHtml + bodyPre.replace(/<body data-page="[^"]*">/, `<body data-page="${dataPage}">`) + `  <main id="main">${mainHtml}\n  </main>` + bodyPost;

const SVC_KEYWORDS = {
  "home": "home shifting services Mumbai, house shifting Mumbai, household relocation Mumbai, home shifting Thane, home shifting Navi Mumbai, local house shifting, packers and movers for home shifting",
  "packing": "packing and unpacking services Mumbai, packing services Mumbai, packers Mumbai, fragile item packing, furniture packing Mumbai",
  "loading": "loading and unloading services Mumbai, labour for shifting Mumbai, loaders Mumbai, loading unloading charges Mumbai",
  "office": "office shifting Mumbai, office relocation Mumbai, commercial relocation Mumbai, corporate shifting Mumbai, office movers Mumbai",
  "bike": "bike transport Mumbai, bike shifting Mumbai, two wheeler transport Mumbai, bike transportation services, bike parcel Mumbai to other city",
  "car": "car transport Mumbai, car shifting Mumbai, car carrier Mumbai, car transportation services, car relocation from Mumbai"
};

/* ------------------------------------------------------------ BUILD SERVICES */
const svcLink = s => `/${s.slug}`;
for (const s of SERVICES) {
  const url = svcLink(s);
  const others = SERVICES.filter(o => o !== s);
  const ld = [
    { "@type": "Service", "@id": `${SITE}${url}#service`, name: `${s.name} in Mumbai`, serviceType: s.name, description: s.desc, provider: ORG,
      areaServed: [{ "@type": "City", name: "Mumbai" }, { "@type": "City", name: "Thane" }, { "@type": "City", name: "Navi Mumbai" }, { "@type": "Country", name: "India" }], url: SITE + url },
    { "@type": "WebPage", "@id": `${SITE}${url}#webpage`, url: SITE + url, name: s.title, description: s.desc, inLanguage: "en-IN", isPartOf: { "@id": SITE + "/#website" }, about: { "@id": `${SITE}${url}#service` } },
    crumbsLd([["Home", "/"], ["Services", "/services"], [s.name, url]]),
    faqLd(s.faq)
  ];
  const main = hero(ICON[s.id], `Services · ${s.name}`, s.h1, s.lead, [["Home", "/"], ["Services", "/services"], [s.name]]) + `

    <section class="section">
      <div class="container split" style="align-items:start">
        <div>
          <h2>${esc(s.name)} with <span class="text-gradient">Konnect</span></h2>
          ${s.intro.map(p => `<p>${esc(p)}</p>`).join("\n          ")}
          <h3>What's included</h3>
          ${check(s.includes)}
          <p><a href="/contact?type=${s.id}#quote" class="btn btn--primary">Get a free ${esc(s.name.toLowerCase())} quote <i class="fa-solid fa-arrow-right"></i></a></p>
        </div>
        <div class="service-row__visual" data-reveal="right">
          <img src="assets/images/illustrations/${s.img[0]}" width="400" height="300" alt="${esc(s.img[1])}" loading="lazy">
        </div>
      </div>
    </section>

    <section class="section section--alt">
      <div class="container">
        <div class="section-head" data-reveal="up">
          <span class="eyebrow"><i class="fa-solid fa-list-ol"></i> How it works</span>
          <h2>How Our ${esc(s.name)} <span class="text-gradient">Works</span></h2>
        </div>
        <div class="grid grid--4">${s.steps.map(([t, d], i) => `<article class="service-card" data-reveal="up"><div class="service-card__icon"><span>${i + 1}</span></div><h3>${esc(t)}</h3><p>${esc(d)}</p></article>`).join("")}</div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head" data-reveal="up">
          <span class="eyebrow"><i class="fa-solid fa-map-location-dot"></i> Near you</span>
          <h2>${esc(s.name)} From <span class="text-gradient">${AREAS.length} Local Offices</span></h2>
          <p>Book through your nearest office: ${AREAS.map(a => `<a href="/packers-and-movers-${a.id}">${esc(a.seoName || BRANCH[a.id].name)}</a>`).join(" · ")}. Indicative charges are on our <a href="/pricing">pricing page</a>.</p>
        </div>
      </div>
    </section>
` + faqSection(`${esc(s.name)}: <span class="text-gradient">Common Questions</span>`, s.faq, MAIN_TEL, "Call 77759 99941") + `

    <section class="section" style="padding-top:3rem;padding-bottom:3rem">
      <div class="container">
        <h2 style="font-size:1.3rem">Other services</h2>
        <p>${others.map(o => `<a href="${svcLink(o)}">${esc(o.name)} in Mumbai</a>`).join(" · ")} · <a href="/services">All services</a></p>
      </div>
    </section>` + routesSection(`${esc(s.name)} is also available on intercity moves, door to door:`);
  fs.writeFileSync(`${s.slug}.html`, page("services", head({ title: s.title, desc: s.desc, url, ogAlt: `Konnect Packers And Movers – ${s.name.toLowerCase()} in Mumbai`, ld, keywords: SVC_KEYWORDS[s.id], geo: { name: "Mumbai", lat: 19.3031124, lng: 72.8705676 } }), main));
  console.log("service", s.slug);
}

/* --------------------------------------------------------------- BUILD AREAS */
for (const a of AREAS) {
  const b = BRANCH[a.id], url = `/packers-and-movers-${a.id}`, N = a.seoName || b.name, tel = b.phone;
  const isHead = !!b.head, side = a.side ? " " + a.side : "";
  const mapsUrl = b.cid ? `https://maps.google.com/?cid=${b.cid}` : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Konnect Packers And Movers, " + b.address)}`;
  const mapQ = b.lat ? `${b.lat},${b.lng}` : encodeURIComponent(b.address);
  const where = a.locality === "Mumbai" ? `${N}, Mumbai` : N;
  let title = `Packers and Movers in ${N} – Konnect | Call ${fmtTel(tel).slice(4)}`;
  if (title.length > 60) title = `Packers and Movers in ${N} | Konnect, Call ${fmtTel(tel).slice(4)}`.replace(" | Konnect, Call", " – Call");
  let desc = `Konnect ${isHead ? "head office" : "branch"} in ${N}${side}: home & office shifting, packing, bike & car transport in ${a.areas.slice(2, 4).join(", ")} & nearby. Open 24x7. Free quote.`;
  if (esc(desc).length > 155) desc = desc.replace(" Free quote.", "");
  if (esc(desc).length > 155) desc = desc.replace("home & office shifting, packing, bike & car transport", "home, office, bike & car shifting");
  if (esc(desc).length > 155) desc = desc.replace(" & nearby", "");
  const faq = [
    ...a.faq,
    [`How much do packers and movers charge in ${N}?`, `Charges depend on the volume of goods, distance, floor and lift access. See our price ranges on the pricing page, or call our ${N} ${isHead ? "head office" : "branch"} on ${tel} for a free, exact quote with no hidden charges.`],
    [`Is your ${N} ${isHead ? "head office" : "branch"} open on weekends?`, "Yes. Our office is open 24 hours, all 7 days of the week."]
  ];
  const street = b.address.split(", ").filter(p => !/^(Mumbai|Vasai-Virar|Virar|Mira Bhayandar|Maharashtra)\b/.test(p)).join(", ");
  const pin = (b.address.match(/\b(\d{6})\b/) || [])[1];
  const ld = [
    { "@type": "MovingCompany", "@id": `${SITE}${url}#business`, name: `Konnect Packers And Movers – ${N}`, url: SITE + url, image: SITE + "/og-image.png", logo: SITE + "/assets/images/logo.png",
      telephone: "+91-" + tel, email: b.email || "info@konnectpackers.com", priceRange: "₹₹",
      address: { "@type": "PostalAddress", streetAddress: street, addressLocality: a.locality, addressRegion: "Maharashtra", postalCode: pin, addressCountry: "IN" },
      geo: b.lat ? { "@type": "GeoCoordinates", latitude: b.lat, longitude: b.lng } : undefined, hasMap: mapsUrl,
      openingHoursSpecification: { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "00:00", closes: "23:59" },
      areaServed: a.areas.map(n => ({ "@type": "Place", name: n })), parentOrganization: ORG },
    { "@type": "WebPage", "@id": `${SITE}${url}#webpage`, url: SITE + url, name: title, description: desc, inLanguage: "en-IN", isPartOf: { "@id": SITE + "/#website" }, about: { "@id": `${SITE}${url}#business` } },
    crumbsLd([["Home", "/"], ["Branches", "/branches"], [N, url]]),
    faqLd(faq)
  ];
  const others = AREAS.filter(o => o !== a);
  const keywords = [`packers and movers ${N}`, `movers and packers ${N}`, ...(a.side ? [`packers and movers in ${N} ${a.side}`] : []), `home shifting ${N}`, `house shifting ${N}`, `office shifting ${N}`,
    `bike transport ${N}`, `car transport ${N}`, `packers and movers near me ${N}`, ...a.areas.slice(1, 6).map(n => `packers and movers ${n}`), `Konnect Packers And Movers ${N}`].join(", ");
  const main = hero("fa-location-dot", `${isHead ? "Head Office" : "Branch"} · ${N}`, ["Packers and Movers", `in ${N}`],
    `Home and office shifting in ${N} and nearby areas by a local Konnect team, backed by 20+ years of experience. Open 24 hours.`,
    [["Home", "/"], ["Branches", "/branches"], [N]]) + `

    <section class="section">
      <div class="container split" style="align-items:start">
        <div>
          <span class="eyebrow"><i class="fa-solid fa-truck-fast"></i> Local Movers</span>
          <h2>Movers and Packers <span class="text-gradient">Near You in ${esc(N)}</span></h2>
          ${a.intro.map(p => `<p>${esc(p)}</p>`).join("\n          ")}
          <h3>Areas we serve from our ${esc(N)} ${isHead ? "head office" : "branch"}</h3>
          ${check(a.areas)}
        </div>
        <address class="service-card" data-reveal="right" style="font-style:normal">
          <h2 style="font-size:1.4rem">Konnect Packers And Movers – ${esc(N)}</h2>
          <p><i class="fa-solid fa-location-dot"></i> ${esc(b.address)}</p>
          <p><i class="fa-solid fa-phone"></i> <a href="tel:+91${tel}">${fmtTel(tel)}</a></p>
          <p><i class="fa-solid fa-envelope"></i> <a href="mailto:${b.email || "info@konnectpackers.com"}">${b.email || "info@konnectpackers.com"}</a></p>
          <p><i class="fa-solid fa-clock"></i> Open 24 hours, 7 days</p>
          <p><a class="btn btn--primary btn--sm" href="${esc(mapsUrl)}" target="_blank" rel="noopener">Get directions <i class="fa-solid fa-diamond-turn-right"></i></a>
             <a class="btn btn--dark btn--sm" href="/contact?branch=${a.id}#quote">Free quote</a></p>
          <button type="button" class="map-facade" data-map-src="https://maps.google.com/maps?q=${mapQ}&z=15&output=embed" data-map-title="Map of Konnect Packers And Movers ${esc(N)}" style="width:100%;height:240px;border:0;border-radius:12px;background:var(--clr-primary-100);color:var(--clr-secondary);font:600 1rem var(--ff-heading);cursor:pointer"><i class="fa-solid fa-map-location-dot"></i> Show map</button>
        </address>
      </div>
    </section>

    <section class="section section--alt">
      <div class="container">
        <div class="section-head" data-reveal="up">
          <span class="eyebrow"><i class="fa-solid fa-clipboard-check"></i> Local know-how</span>
          <h2>Shifting in ${esc(N)}: <span class="text-gradient">What We Plan For</span></h2>
        </div>
        <div class="grid grid--3">${a.notes.map(([t, d]) => `<article class="service-card" data-reveal="up"><h3>${esc(t)}</h3><p>${esc(d)}</p></article>`).join("")}</div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head" data-reveal="up">
          <span class="eyebrow"><i class="fa-solid fa-boxes-stacked"></i> Services</span>
          <h2>Our Shifting Services <span class="text-gradient">in ${esc(N)}</span></h2>
          <p>Every service is available from our ${esc(N)} ${isHead ? "head office" : "branch"}. See indicative charges on our <a href="/pricing">pricing page</a>.</p>
        </div>
        <div class="grid grid--3">${SERVICES.map(s => [s.id, s.name, svcLink(s)]).map(([id, n, href]) =>
          `<article class="service-card" data-reveal="up"><div class="service-card__icon"><i class="fa-solid ${ICON[id]}"></i></div><h3>${esc(n)} in ${esc(N)}</h3><a class="service-card__link" href="${href}">${esc(n)} details <i class="fa-solid fa-arrow-right"></i></a></article>`).join("")}</div>
      </div>
    </section>
` + faqSection(`Shifting in ${esc(N)}: <span class="text-gradient">Common Questions</span>`, faq, tel, `Call ${N} ${isHead ? "head office" : "branch"}`) + `

    <section class="section" style="padding-top:3rem;padding-bottom:3rem">
      <div class="container">
        <h2 style="font-size:1.3rem">Our other branches</h2>
        <p>${others.map(o => `<a href="/packers-and-movers-${o.id}">Packers and movers in ${esc(o.seoName || BRANCH[o.id].name)}</a>`).join(" · ")}</p>
      </div>
    </section>` + routesSection(`Our ${esc(N)} team also books moves to other cities:`);
  fs.writeFileSync(`packers-and-movers-${a.id}.html`, page("branches", head({ title, desc, url, ogAlt: `Konnect Packers And Movers – packers and movers in ${N}`, ld, keywords, geo: b.lat ? { name: N, lat: b.lat, lng: b.lng } : null }), main));
  console.log("area", a.id);
}

/* -------------------------------------------------------------- BUILD ROUTES */
const est = (size, km) => ctx.KM.estimate(size, km, []).text;
const addon = (key, km) => { const [, lo] = ctx.KM.estimate("1rk", km, [key]).rows.at(-1); return "₹" + (Math.round(lo / 100) * 100).toLocaleString("en-IN"); };
const kmTxt = km => km.toLocaleString("en-IN") + " km";
const ctaSection = (title, text, href) => `
    <section class="section">
      <div class="container">
        <div class="cta" data-reveal="zoom">
          <div>
            <h2>${esc(title)}</h2>
            <p>${esc(text)}</p>
            <div class="cta__actions">
              <a href="${href}" class="btn btn--dark">Get a free quote <i class="fa-solid fa-arrow-right"></i></a>
              <a href="tel:+91${MAIN_TEL}" class="btn btn--ghost-light"><i class="fa-solid fa-phone"></i> 77759 99941</a>
            </div>
          </div>
        </div>
      </div>
    </section>`;
const MUMBAI_GEO = { name: "Mumbai", lat: 19.3031124, lng: 72.8705676 };
const ESTIMATE_NOTE = `Estimates from our <a href="/pricing#calculator">cost calculator</a>, before GST, transit insurance and unpacking. The final price is confirmed after a free site visit.`;

for (const r of ROUTES) {
  const N = r.name, url = r.url, quote = `/contact?from=Mumbai&to=${encodeURIComponent(N)}&distance=${r.km}#quote`;
  let title = `Packers and Movers Mumbai to ${N} – Charges | Konnect`;
  if (title.length > 60) title = `Packers and Movers Mumbai to ${N} | Konnect`;
  const extra = r.alt.length ? ` (${r.alt.slice(0, 2).join(", ")})` : "";
  let desc = `Mumbai to ${N}${extra} packers and movers: door-to-door home, office, bike & car shifting. Approx. ${kmTxt(r.km)}. See charges. Call 77759 99941.`;
  if (desc.length > 155) desc = desc.replace(" See charges.", "");
  if (desc.length > 155 && extra) desc = desc.replace(extra, "");
  if (desc.length > 155) desc = desc.replace("door-to-door ", "");
  const faq = [
    [`How much do packers and movers charge from Mumbai to ${N}?`, `As a guide, 1 RK is ${est("1rk", r.km)}, 1 BHK ${est("1bhk", r.km)} and 2 BHK ${est("2bhk", r.km)} for about ${kmTxt(r.km)}, before GST and transit insurance. The final price depends on the goods, floors, lift access and services, and is confirmed after a free site visit.`],
    ...r.faq,
    ...(r.other ? [["What vehicle papers do I need when moving to another state?", `Keep the RC, insurance and PUC ready for transport. If the vehicle will stay outside Maharashtra for more than 12 months, it normally has to be re-registered, which starts with an NOC from your current RTO. Vehicles with a BH-series number are treated differently, so check with the RTO.`]] : []),
    [`Does Konnect have an office in ${N}?`, `No. Our head office and branches are in the Mumbai region, where your move is booked and packed. Goods are delivered to your door in ${N}, and the same consultant in Mumbai stays your contact until delivery.`]
  ];
  const ld = [
    { "@type": "Service", "@id": `${SITE}${url}#service`, name: `Packers and Movers from Mumbai to ${N}`, serviceType: "Intercity moving service", description: desc, provider: ORG,
      areaServed: [{ "@type": "City", name: "Mumbai" }, { "@type": r.id === "goa" ? "State" : "City", name: N }], url: SITE + url },
    { "@type": "WebPage", "@id": `${SITE}${url}#webpage`, url: SITE + url, name: title, description: desc, inLanguage: "en-IN", isPartOf: { "@id": SITE + "/#website" }, about: { "@id": `${SITE}${url}#service` } },
    crumbsLd([["Home", "/"], ["Mumbai to All India", ALL_INDIA], [`Mumbai to ${N}`, url]]),
    faqLd(faq)
  ];
  const keywords = [N, ...r.alt].flatMap(n => [`packers and movers Mumbai to ${n}`, `movers and packers Mumbai to ${n}`]).concat(
    [`Mumbai to ${N} home shifting`, `Mumbai to ${N} shifting charges`, `Mumbai to ${N} bike transport`, `Mumbai to ${N} car transport`]).join(", ");
  const main = hero("fa-route", `Mumbai to ${N} · ${r.state}`, ["Packers and Movers", `Mumbai to ${N}`],
    `Door-to-door home, office, bike and car shifting from Mumbai, Thane and Navi Mumbai to ${N}, with 20+ years of experience behind it.`,
    [["Home", "/"], ["Mumbai to All India", ALL_INDIA], [`Mumbai to ${N}`]]) + `

    <section class="section">
      <div class="container split" style="align-items:start">
        <div>
          <span class="eyebrow"><i class="fa-solid fa-truck-fast"></i> Door to door</span>
          <h2>Shifting From <span class="text-gradient">Mumbai to ${esc(N)}</span></h2>
          ${r.intro.map(p => `<p>${esc(p)}</p>`).join("\n          ")}
          <h3>Where we deliver in and around ${esc(N)}</h3>
          ${check(r.areas)}
        </div>
        <div>
          <h2 style="font-size:1.4rem">Mumbai to ${esc(N)} shifting charges</h2>
          <div class="rate-table"><table>
            <thead><tr><th scope="col">What you move</th><th scope="col">Estimate</th></tr></thead>
            <tbody>
              <tr><th scope="row">1 RK</th><td>${est("1rk", r.km)}</td></tr>
              <tr><th scope="row">1 BHK</th><td>${est("1bhk", r.km)}</td></tr>
              <tr><th scope="row">2 BHK</th><td>${est("2bhk", r.km)}</td></tr>
              <tr><th scope="row">Bike, added to a home move</th><td>${addon("bike", r.km)}</td></tr>
              <tr><th scope="row">Car, added to a home move</th><td>${addon("car", r.km)}</td></tr>
              <tr><th scope="row">Road distance</th><td>About ${kmTxt(r.km)}</td></tr>
              <tr><th scope="row">Usual route</th><td>${esc(r.via)}</td></tr>
            </tbody>
          </table></div>
          <p class="rate-note">${ESTIMATE_NOTE}</p>
          <p><a href="${esc(quote)}" class="btn btn--primary">Get my Mumbai to ${esc(N)} quote <i class="fa-solid fa-arrow-right"></i></a></p>
        </div>
      </div>
    </section>

    <section class="section section--alt">
      <div class="container">
        <div class="section-head" data-reveal="up">
          <span class="eyebrow"><i class="fa-solid fa-clipboard-check"></i> Plan ahead</span>
          <h2>Moving to ${esc(N)}: <span class="text-gradient">What to Know</span></h2>
        </div>
        <div class="grid grid--${r.notes.length}">${r.notes.map(([t, d]) => `<article class="service-card" data-reveal="up"><h3>${esc(t)}</h3><p>${esc(d)}</p></article>`).join("")}</div>
      </div>
    </section>

    <section class="section" style="padding-top:3rem;padding-bottom:3rem">
      <div class="container">
        <h2 style="font-size:1.3rem">Services on the Mumbai to ${esc(N)} route</h2>
        <p>${SERVICES.map(s => `<a href="${svcLink(s)}">${esc(s.name)}</a>`).join(" · ")}</p>
        <h2 style="font-size:1.3rem">Book from your nearest Mumbai office</h2>
        <p>${AREAS.map(a => `<a href="/packers-and-movers-${a.id}">${esc(a.seoName || BRANCH[a.id].name)}</a>`).join(" · ")}</p>
      </div>
    </section>
` + faqSection(`Mumbai to ${esc(N)}: <span class="text-gradient">Common Questions</span>`, faq, MAIN_TEL, "Call 77759 99941")
    + ctaSection(`Moving From Mumbai to ${N}?`, "Tell us what is moving and when. We will arrange a free site visit and give you a clear quote.", esc(quote)) + `

    <section class="section section--alt" style="padding-top:3rem;padding-bottom:3rem">
      <div class="container">
        <h2 style="font-size:1.3rem">Other routes from Mumbai</h2>
        <p>${routeLinks(ROUTES.filter(o => o !== r))} · <a href="${ALL_INDIA}">all over India</a></p>
      </div>
    </section>`;
  fs.writeFileSync(url.slice(1) + ".html", page("all-india", head({ title, desc, url, ogAlt: `Konnect Packers And Movers – Mumbai to ${N} shifting`, ld, keywords, geo: MUMBAI_GEO }), main));
  if (title.length > 60 || desc.length > 160) console.warn("  long title/description:", r.id, title.length, desc.length);
  console.log("route", r.id);
}

/* ------------------------------------------------------------ ALL-INDIA PAGE */
{
  const url = ALL_INDIA;
  const title = "Packers and Movers Mumbai to All Over India | Konnect";
  const desc = "Packers and movers from Mumbai to all over India: door-to-door home, office, bike & car shifting to every state. See route charges. Call 77759 99941.";
  const STATES = require("./routes-data.js").STATES, byName = Object.fromEntries(ROUTES.map(r => [r.name, r]));
  const cityCount = new Set(Object.values(STATES).flatMap(s => s.split(", "))).size;
  for (const r of ROUTES) if (!Object.values(STATES).some(s => s.split(", ").includes(r.name))) throw new Error("Route city missing from STATES: " + r.name);
  const STEPS = [
    ["Share the route", "Tell us your Mumbai address, the delivery city and pin code, the floors at both ends and your date."],
    ["Free site visit", "We check the quantity of goods and confirm the price and the delivery window for your route."],
    ["Pack and load", "Our team brings the material, packs room by room and gives every carton a label."],
    ["Door delivery", "Goods are unloaded at your new address and checked with you against the packing list."]
  ];
  const faq = [
    ["Do you move from Mumbai to every state in India?", "Yes. We collect from anywhere in Mumbai, Thane and Navi Mumbai and deliver door to door all over India. For hill areas, islands and remote towns, share the pin code first so we can confirm the vehicle and the route."],
    ["How much does it cost to shift from Mumbai to another city?", "Cross-city transport typically costs Rs. 10,000 – Rs. 30,000, plus loading and unloading, depending on the volume of goods. The table on this page has an estimate for each main route, and the final price is confirmed after a free site visit."],
    ["How many days does an intercity move take?", "It depends on the distance, the season, city truck timings and the size of the load. We give you a delivery window for your route with the quote, before you book."],
    ["Do used household goods need an e-way bill?", "Used personal and household goods are generally exempt from the GST e-way bill. Office stock and other commercial goods are not, and need an invoice or challan. Keep a copy of the packing list and an ID proof with you in both cases."],
    ["Can I send my car or bike along with my household goods?", "Yes. Both can be booked on the same move. Cars travel on dedicated vehicle carriers, and bikes are wrapped and secured for the journey."],
    ["What should I not put in the truck?", "Gas cylinders, petrol, paint, fireworks and other inflammable items must not be loaded. Keep jewellery, cash, medicines, laptops and original documents with you."]
  ];
  const ld = [
    { "@type": "Service", "@id": `${SITE}${url}#service`, name: "Packers and Movers from Mumbai to All Over India", serviceType: "Intercity moving service", description: desc, provider: ORG, areaServed: { "@type": "Country", name: "India" }, url: SITE + url },
    { "@type": "CollectionPage", "@id": `${SITE}${url}#webpage`, url: SITE + url, name: title, description: desc, inLanguage: "en-IN", isPartOf: { "@id": SITE + "/#website" }, about: { "@id": `${SITE}${url}#service` },
      mainEntity: { "@type": "ItemList", itemListElement: ROUTES.map((r, i) => ({ "@type": "ListItem", position: i + 1, name: `Packers and Movers Mumbai to ${r.name}`, url: SITE + r.url })) } },
    crumbsLd([["Home", "/"], ["Mumbai to All India", url]]),
    faqLd(faq)
  ];
  const keywords = "packers and movers Mumbai to all over India, packers and movers Mumbai to all India, domestic packers and movers Mumbai, intercity packers and movers Mumbai, interstate shifting from Mumbai, long distance movers Mumbai, all India packers and movers, " + ROUTES.slice(0, 8).map(r => `packers and movers Mumbai to ${r.name}`).join(", ");
  const main = hero("fa-route", "All India Shifting", ["Packers and Movers", "Mumbai to All Over India"],
    "We pack at your home in Mumbai, Thane or Navi Mumbai and deliver to your door in any state. Homes, offices, bikes and cars.",
    [["Home", "/"], ["Mumbai to All India"]]) + `

    <section class="section">
      <div class="container">
        <div class="section-head" data-reveal="up">
          <span class="eyebrow"><i class="fa-solid fa-indian-rupee-sign"></i> Routes and charges</span>
          <h2>Mumbai to Major Cities: <span class="text-gradient">Distance and Cost</span></h2>
          <p>Choose your city for the local details, or call us if it is not in the list. We deliver all over India.</p>
        </div>
        <div class="rate-table rate-table--wide" tabindex="0" role="region" aria-label="Distance and cost by route"><table>
          <thead><tr><th scope="col">Route</th><th scope="col">Distance</th><th scope="col">1 RK</th><th scope="col">1 BHK</th><th scope="col">2 BHK</th></tr></thead>
          <tbody>
            ${ROUTES.map(r => `<tr><th scope="row"><a href="${r.url}">Mumbai to ${esc(r.name)}</a></th><td>${kmTxt(r.km)}</td><td>${est("1rk", r.km)}</td><td>${est("1bhk", r.km)}</td><td>${est("2bhk", r.km)}</td></tr>`).join("\n            ")}
          </tbody>
        </table></div>
        <p class="rate-note">Distances are approximate. ${ESTIMATE_NOTE}</p>
      </div>
    </section>

    <section class="section section--alt">
      <div class="container">
        <div class="section-head" data-reveal="up">
          <span class="eyebrow"><i class="fa-solid fa-map-location-dot"></i> Coverage</span>
          <h2>Cities We Deliver To, <span class="text-gradient">State by State</span></h2>
          <p>Moving to a city, town or village that is not listed? Call <a href="tel:+91${MAIN_TEL}">77759 99941</a> with the pin code. We deliver all over India.</p>
        </div>
        <div class="grid grid--3">${Object.entries(STATES).map(([t, d]) => `<article class="service-card"><h3>${esc(t)}</h3><p>${d.split(", ").map(c => byName[c] ? `<a href="${byName[c].url}"><strong>${esc(c)}</strong></a>` : esc(c)).join(", ")}</p></article>`).join("")}</div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head" data-reveal="up">
          <span class="eyebrow"><i class="fa-solid fa-list-ol"></i> How it works</span>
          <h2>How an Intercity Move <span class="text-gradient">Works</span></h2>
        </div>
        <div class="grid grid--4">${STEPS.map(([t, d], i) => `<article class="service-card" data-reveal="up"><div class="service-card__icon"><span>${i + 1}</span></div><h3>${esc(t)}</h3><p>${esc(d)}</p></article>`).join("")}</div>
        <p style="margin-top:2rem">Services on every route: ${SERVICES.map(s => `<a href="${svcLink(s)}">${esc(s.name)}</a>`).join(" · ")}</p>
        <p>Pickup offices: ${AREAS.map(a => `<a href="/packers-and-movers-${a.id}">${esc(a.seoName || BRANCH[a.id].name)}</a>`).join(" · ")}</p>
      </div>
    </section>
` + faqSection(`Intercity Shifting: <span class="text-gradient">Common Questions</span>`, faq, MAIN_TEL, "Call 77759 99941")
    + ctaSection("Leaving Mumbai? Get Your Free Quote", "Tell us the city and the date. Our office is open 24 hours, 7 days a week.", "/contact?from=Mumbai#quote");
  fs.writeFileSync(url.slice(1) + ".html", page("all-india", head({ title, desc, url, ogAlt: "Konnect Packers And Movers – Mumbai to all over India", ld, keywords, geo: MUMBAI_GEO }), main));
  console.log("all-india", cityCount, "cities");
}

/* --------------------------------------------------------------- sitemap.xml */
// Adds any route page that is missing; existing entries (and their lastmod) are left alone.
{
  let map = fs.readFileSync("sitemap.xml", "utf8");
  const today = new Date().toISOString().slice(0, 10);
  for (const u of [ALL_INDIA, ...ROUTES.map(r => r.url)])
    if (!map.includes(`<loc>${SITE}${u}</loc>`)) map = map.replace("</urlset>", `  <url><loc>${SITE}${u}</loc><lastmod>${today}</lastmod></url>\n</urlset>`);
  fs.writeFileSync("sitemap.xml", map);
}

/* ------------------------------------------------------------------ llms.txt */
// Plain-text summary for AI assistants (ChatGPT, Perplexity, Gemini, Claude), built from the same data as the pages.
const C = ctx.KM.config;
const llms = `# ${C.brand}

> Packers and movers from Mumbai, Thane and Navi Mumbai to all over India, with 20+ years of experience, a head office in Mira Bhayandar and ${C.branches.filter(b => !b.head).length} branches from Virar to Dadar. Home shifting, office shifting, packing and unpacking, loading and unloading, and bike and car transportation, with door-to-door delivery all over India. Office open 24 hours, 7 days. Phone ${C.phone}, WhatsApp +${C.whatsapp}, email ${C.email}.

## Services
${SERVICES.map(s => `- [${s.name} in Mumbai](${SITE}/${s.slug}): ${s.lead}`).join("\n")}
- [All services](${SITE}/services)

## Mumbai to other cities (door to door)
- [Packers and movers from Mumbai to all over India](${SITE}${ALL_INDIA}): every state covered, with a city list by state, and distances and estimates for ${ROUTES.length} main routes.
${ROUTES.map(r => `- [Packers and movers from Mumbai to ${r.name}](${SITE}${r.url}): about ${r.km.toLocaleString("en-IN")} km by road. Estimate 1 BHK ${est("1bhk", r.km)}, 2 BHK ${est("2bhk", r.km)}, before GST and insurance; final price after a free site visit.`).join("\n")}

## Prices
- [Shifting charges](${SITE}/pricing): local shifting (within about 30 km) 1 RK Rs. 4,000 – 5,000; 1 BHK Rs. 6,000 – 9,000; 2 BHK Rs. 9,000 – 18,000. Longer distances and add-ons cost extra. These are estimates; the final price is confirmed after a free site visit. Instant cost calculator on the page.

## Branches
${AREAS.map(a => { const b = BRANCH[a.id]; return `- [Packers and movers in ${a.seoName || b.name}${b.head ? " (head office)" : ""}](${SITE}/packers-and-movers-${a.id}): ${b.address}. Phone ${fmtTel(b.phone)}. Serves ${a.areas.join(", ")}.`; }).join("\n")}
- [All branches with map](${SITE}/branches)

## How to get a quote
- Call ${C.phone} (24 hours) or WhatsApp +${C.whatsapp}.
- Fill the [free quote form](${SITE}/contact#quote); the head office calls back and arranges a free site visit.

## Common questions
${[...SERVICES.flatMap(s => s.faq.slice(0, 2)), ...AREAS.flatMap(a => a.faq.slice(0, 1))].map(([q, a]) => `### ${q}\n${a}`).join("\n\n")}

## Moving Guides
- [Moving & Shifting Guides Hub](${SITE}/guides): practical guides for Mumbai home, office and vehicle relocation.
- [Mumbai Shifting Charges Guide](${SITE}/mumbai-shifting-charges-guide): 1 RK, 1 BHK and 2 BHK cost breakdown, distance tiers, GST and transit insurance.
- [Mumbai Society Moving Checklist](${SITE}/mumbai-society-moving-checklist): society NOC, lift booking, packing prep and moving-day checklist.
- [How to Verify Packers and Movers](${SITE}/how-to-verify-packers-and-movers): practical checks for quotes, GST bills, physical offices and transit insurance.
- [Car & Bike Transport Guide](${SITE}/car-and-bike-transport-guide): RC, insurance, PUC, fuel level and carrier preparation for India moves.

## Company
- [About us](${SITE}/about)
- [Contact and free quote](${SITE}/contact)
- [Privacy policy](${SITE}/privacy-policy)
- [Terms and conditions](${SITE}/terms-and-conditions)
`;
fs.writeFileSync("llms.txt", llms);
console.log("llms.txt");
