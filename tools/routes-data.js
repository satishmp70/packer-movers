/**
 * Content for the "Mumbai to <city>" route pages built by tools/build-seo-pages.js.
 * The list of routes (id + name) used by the footer lives in assets/js/config.js;
 * every id there needs an entry here.
 *
 *   km     approximate road distance from Mumbai. Drives the price table, which is
 *          worked out with the site's own calculator (assets/js/modules/calculator.js).
 *   via    the usual road route.
 *   other  true when the vehicle changes state (adds the RTO / NOC question).
 *
 * Keep every page different and useful: copying one text and swapping the city name
 * is what Google treats as a doorway page. Do not add transit times, offices in other
 * cities, reviews or move counts unless the business has confirmed them.
 */
module.exports = [
  {
    id: "pune", state: "Maharashtra", km: 150, via: "Mumbai–Pune Expressway (or the old NH 48)",
    alt: ["Pimpri-Chinchwad"],
    areas: ["Hinjewadi", "Wakad", "Baner", "Kharadi", "Viman Nagar", "Hadapsar", "Kothrud", "Magarpatta", "Pimpri-Chinchwad", "Wagholi"],
    intro: [
      "Mumbai to Pune is the shortest of the big intercity moves, and one that people make for a job in Hinjewadi or Kharadi, for college, or simply for a larger home. We pack at your Mumbai address and deliver to your door in Pune or Pimpri-Chinchwad.",
      "Because the road distance is only about 150 km, the packing, the lift slots and the society timings at both ends matter more than the drive itself. That is what we plan first."
    ],
    notes: [
      ["The ghat section", "The climb at Khandala and Lonavala slows heavy vehicles, especially on weekends and in the monsoon. We set the departure time with that in mind so the truck does not miss your unloading slot."],
      ["IT-corridor societies", "Large townships in Hinjewadi, Wakad and Kharadi usually want a move-in form, an NOC and a service lift booking. Get the move-in rules from your new society before you fix the date."],
      ["Small moves and single rooms", "Students and first-job movers often have only a bed, a cupboard, some cartons and a bike. Tell us exactly what is going so the quote fits a small load."]
    ],
    faq: [
      ["Can a Mumbai to Pune move be done in one day?", "It depends on how much there is to pack and on the shifting hours of both societies. Ask for same-day delivery when you request the quote and we will tell you whether it is workable for your home."],
      ["Do I need to re-register my bike or car after moving to Pune?", "Pune is also in Maharashtra, so the vehicle does not change state. You only need to update the address on the registration certificate with the RTO."]
    ]
  },
  {
    id: "nashik", state: "Maharashtra", km: 170, via: "Mumbai–Nashik Highway (NH 160) through Kasara Ghat",
    alt: ["Nasik"],
    areas: ["Gangapur Road", "College Road", "Indira Nagar", "Pathardi Phata", "Panchavati", "Nashik Road", "Satpur", "Ambad", "Cidco", "Deolali"],
    intro: [
      "Families move from Mumbai to Nashik for more space, a calmer pace or a posting in the Satpur and Ambad industrial areas. We handle the whole shift, from packing in your Mumbai flat to placing the furniture in your Nashik home.",
      "The route runs through Thane, Bhiwandi and the Kasara Ghat, about 170 km in all. Homes in our northern branches, from Mira Road to Virar, can join it through Ghodbunder Road."
    ],
    notes: [
      ["Bhiwandi and Thane traffic", "Most delays on this route happen before the highway opens up, around Thane and the Bhiwandi warehouses. Starting outside the peak hours saves the most time."],
      ["Flat to bungalow", "Many Nashik homes are row houses or bungalows. Tell us how close a truck can get to the gate and which floor each room is on, so we label the cartons to match."],
      ["Factory and unit moves", "For offices and small units moving to Satpur or Ambad, share the list of machines and their weights. We need it to plan lifting and the vehicle."]
    ],
    faq: [
      ["Which Konnect branch handles moves to Nashik?", "Any of them. Call the branch nearest to your home, or the head office on 77759 99941, and your consultant stays your contact until delivery in Nashik."],
      ["Can you move heavy wooden furniture to Nashik?", "Yes. Beds and wardrobes are dismantled where possible, wrapped, and put back together at the new house. Mention solid-wood pieces so we send enough people."]
    ]
  },
  {
    id: "nagpur", state: "Maharashtra", km: 820, via: "Samruddhi Mahamarg (Mumbai–Nagpur Expressway)",
    alt: [],
    areas: ["Dharampeth", "Civil Lines", "Wardha Road", "Manish Nagar", "Besa", "Trimurti Nagar", "Sadar", "Pratap Nagar", "Hingna", "MIHAN"],
    intro: [
      "Nagpur is in the same state as Mumbai but around 820 km away, so it needs to be packed like an interstate move. We pick up from your home in Mumbai, Thane or Navi Mumbai and deliver to your door in Nagpur.",
      "Job transfers, government postings and the companies around MIHAN and Hingna account for much of the movement on this route, and many people send a car or bike along with the household goods."
    ],
    notes: [
      ["Long expressway run", "The Samruddhi Mahamarg gives trucks a steadier road than the older highways. A steady run is still a long one, so cartons are filled to the top and fragile items are kept off the floor of the vehicle."],
      ["Summer heat", "Nagpur summers are among the hottest in the state. Do not pack candles, aerosols, cosmetics or medicines in the truck between March and June. Carry them with you."],
      ["Transfer paperwork", "If your employer is paying, ask them what the bill and the packing list must show before we issue them, so your reimbursement goes through the first time."]
    ],
    faq: [
      ["Can you send my car to Nagpur with the household goods?", "Yes. Car transportation can be booked on the same move. The car travels on a vehicle carrier, so it may arrive at a different time from the household goods."],
      ["Do you give a bill for a transfer claim?", "Tell us when you book that the move is for a company or government transfer, and what your office needs on the bill, so that it is prepared correctly."]
    ]
  },
  {
    id: "goa", state: "Goa", km: 590, via: "NH 66 along the Konkan, or NH 48 through Kolhapur and the ghats", other: true,
    alt: ["Panaji", "Panjim"],
    areas: ["Panaji", "Porvorim", "Mapusa", "Calangute", "Candolim", "Margao", "Vasco da Gama", "Ponda", "Dona Paula", "Assagao"],
    intro: [
      "Moves from Mumbai to Goa range from full family homes to a few rooms of furniture for a holiday house. We pack in Mumbai and deliver door to door in both North Goa and South Goa, roughly 590 km away.",
      "There are two ways down: the coastal highway through the Konkan, or the inland highway through Kolhapur followed by a ghat descent. The choice depends on the season, the size of the truck and where in Goa you are going."
    ],
    notes: [
      ["Monsoon moves", "From June to September the ghats and the Konkan stretch see heavy rain and occasional closures. Goods are wrapped against damp, and we suggest keeping a day or two spare in your plans."],
      ["Village lanes", "Many houses in Assagao, Siolim and the old quarters sit on lanes too narrow for a large truck. Send us a location pin and a photo of the approach so a smaller vehicle can be planned for the last stretch."],
      ["Holiday homes", "If nobody lives at the Goa address yet, arrange for someone to receive the goods and sign the packing list at delivery."]
    ],
    faq: [
      ["Do you deliver to both North Goa and South Goa?", "Yes. We deliver door to door across Goa, from Mapusa and Calangute to Margao and beyond. Share the exact location, because the final approach road can change the vehicle we use."],
      ["Can I send only a few pieces of furniture to Goa?", "Yes. Send us the list with rough sizes or photos on WhatsApp and we will quote for just those items."]
    ]
  },
  {
    id: "surat", state: "Gujarat", km: 280, via: "NH 48 through Vapi, Valsad and Navsari", other: true,
    alt: [],
    areas: ["Adajan", "Vesu", "Pal", "Athwa", "Piplod", "Varachha", "Katargam", "Udhna", "Althan", "Hazira"],
    intro: [
      "Surat is about 280 km up NH 48, and our branches in Virar, Nalasopara, Dahisar and Mira Road sit right beside that highway. For homes in the western suburbs the truck is on its way to Gujarat without crossing the city.",
      "We shift households and also the offices and shops of textile and diamond traders who work between the two cities."
    ],
    notes: [
      ["Straight onto the highway", "Pickups north of Borivali avoid most of Mumbai's traffic. Pickups from Dadar, Parel or Navi Mumbai need a little more time, so we load those earlier."],
      ["Shop and office stock", "Commercial goods need an invoice or delivery challan, and may need an e-way bill, unlike used household goods. Have your accountant prepare these before the loading date."],
      ["Temple and glass units", "Marble temples, mirrors and glass display units are common on this route. Tell us in advance, because they need separate packing and sometimes a wooden crate."]
    ],
    faq: [
      ["Which branch is best for a Mumbai to Surat move?", "Any branch can book it. If you live between Dahisar and Virar, call your local branch, since it is close to the highway towards Surat."],
      ["Can you shift a shop or office from Mumbai to Surat?", "Yes. We pack stock, files, computers and furniture, and can load after business hours. Business goods must travel with your invoice or challan."]
    ]
  },
  {
    id: "vadodara", state: "Gujarat", km: 420, via: "NH 48 through Surat and Bharuch", other: true,
    alt: ["Baroda"],
    areas: ["Alkapuri", "Gotri", "Vasna", "Manjalpur", "Akota", "Fatehgunj", "Sama", "Waghodia Road", "Makarpura", "Bhayli"],
    intro: [
      "Vadodara, still Baroda to many, draws people from Mumbai for its university, its engineering and petrochemical companies, and its easier living costs. The move is about 420 km along NH 48.",
      "Konnect packs and loads at your Mumbai home and delivers to your door in Vadodara, with your bike or car added to the same booking if you need it."
    ],
    notes: [
      ["Bharuch and the Narmada crossing", "The highway between Surat and Bharuch carries heavy freight and can slow down without warning. We would rather give you a realistic delivery window than a fixed hour."],
      ["Company townships", "Housing colonies attached to large plants often need a gate pass for the truck and crew. Ask the township office what it needs and by when, and we will send the vehicle and crew details in time."],
      ["Study moves", "For students joining the university, a small load of books, a desk, a cycle or a scooter can be packed and quoted on its own."]
    ],
    faq: [
      ["Is Baroda the same as Vadodara for your service?", "Yes, they are the same city. We deliver across Vadodara, including Alkapuri, Gotri, Manjalpur, Bhayli and Waghodia Road."],
      ["Can I move my scooter to Vadodara without riding it?", "Yes. It is wrapped and secured in the vehicle, on its own or with your household goods. Leave only a little fuel in the tank."]
    ]
  },
  {
    id: "ahmedabad", state: "Gujarat", km: 530, via: "NH 48 to Vadodara, then the Ahmedabad–Vadodara Expressway", other: true,
    alt: ["Gandhinagar"],
    areas: ["Bopal", "Satellite", "Prahlad Nagar", "SG Highway", "Maninagar", "Chandkheda", "Gota", "Navrangpura", "Thaltej", "Gandhinagar"],
    intro: [
      "Ahmedabad and Mumbai share a great deal of business, and families and offices shift between the two all year. We provide packing, loading, transport and unpacking over the 530 km route, door to door in Ahmedabad and Gandhinagar.",
      "The road is good for most of the way, which helps the schedule. The finer points are the society rules in the newer western suburbs and the tight lanes of the old city."
    ],
    notes: [
      ["Western suburbs", "High-rise schemes in Bopal, Gota and along SG Highway generally have a service lift but fixed shifting hours. We time the truck's arrival to fit them."],
      ["Old city pols", "Houses in the pols cannot be reached by a truck. Goods are moved to a small vehicle or carried by hand for the last part, and that should be in the quote from the start."],
      ["Uttarayan and Navratri", "Roads and labour are harder to plan around the big festivals in January and autumn. Book earlier than usual if your date falls near them."]
    ],
    faq: [
      ["Do you also deliver to Gandhinagar and GIFT City?", "Yes. Gandhinagar and GIFT City are close to Ahmedabad and are covered door to door. Give the exact sector or building for the quote."],
      ["Can you relocate an office from Mumbai to Ahmedabad?", "Yes. We pack by department, label every desk and file, and can load in the evening or at the weekend so that your Mumbai office keeps working until the last day."]
    ]
  },
  {
    id: "indore", state: "Madhya Pradesh", km: 590, via: "Mumbai–Agra road through Nashik and Dhule", other: true,
    alt: ["Dewas", "Pithampur"],
    areas: ["Vijay Nagar", "Palasia", "Bhawarkua", "Rau", "Super Corridor", "Scheme 78", "Nipania", "Bicholi Mardana", "Pithampur", "Dewas"],
    intro: [
      "Indore is the first big city most Mumbai movers reach in Madhya Pradesh, about 590 km away through Nashik and Dhule. We take care of household, office and vehicle moves along this route.",
      "People move here for the IT parks on the Super Corridor, the auto and pharma units at Pithampur, and for the colleges around Bhawarkua. Loads vary from one room to a full family home, so we quote from your actual list."
    ],
    notes: [
      ["Two ghats on the way", "The truck climbs at Kasara and again near the Maharashtra–Madhya Pradesh border at Sendhwa. Tall items such as fridges and wardrobes are tied upright so they do not lean on the climbs."],
      ["Independent houses", "Many Indore homes are independent houses with staircases and no lift. Tell us the floor, and whether large furniture went up by the stairs or over the balcony."],
      ["Cold winter mornings", "Fog can slow the highway in December and January. Keep a night's essentials with you rather than in the truck."]
    ],
    faq: [
      ["Do you deliver to Pithampur and Dewas?", "Yes, both are near Indore and can be covered as the delivery address. Mention it when you ask for the quote because it changes the distance."],
      ["Is it better to sell my furniture or move it to Indore?", "Compare the moving quote with the cost of replacing the same items. Good beds, wardrobes and appliances are usually worth moving. Old plywood furniture that has already been dismantled a few times often is not."]
    ]
  },
  {
    id: "jaipur", state: "Rajasthan", km: 1150, via: "NH 48 through Ahmedabad, Udaipur and Ajmer", other: true,
    alt: [],
    areas: ["Vaishali Nagar", "Malviya Nagar", "Mansarovar", "Jagatpura", "C-Scheme", "Raja Park", "Tonk Road", "Ajmer Road", "Sitapura", "Jhotwara"],
    intro: [
      "The road from Mumbai to Jaipur crosses Gujarat and the Aravalli hills, about 1,150 km in total. Over that distance the quality of the packing matters more than anything else, and that is where we spend our time.",
      "We move homes and offices to Jaipur door to door, and can add your bike or car, so you can take the flight or the train and meet your goods there."
    ],
    notes: [
      ["Dust and dry heat", "Rajasthan is dry and dusty for much of the year. Mattresses, sofas and electronics get a full plastic or stretch-film cover, not only corrugated sheets."],
      ["Antiques and handicrafts", "Carved wood, stone and brass pieces need crating, not just wrapping. Send photographs so that crates can be made ready before packing day."],
      ["Walled city addresses", "Streets inside the old city have limits on large vehicles and busy market hours. Expect a smaller vehicle for the last part if you live inside the walls."]
    ],
    faq: [
      ["How are goods protected on the long road to Jaipur?", "Fragile items are wrapped individually and packed in sturdy cartons, furniture is padded and covered, and the load is tied down so that nothing can shift over 1,150 km."],
      ["Do you transport a bike from Mumbai to Jaipur?", "Yes. The bike is wrapped, secured in the vehicle and delivered to your door, alone or with household goods."]
    ]
  },
  {
    id: "delhi", state: "Delhi NCR", km: 1400, via: "NH 48 through Vadodara, Udaipur and Jaipur", other: true,
    alt: ["Gurgaon", "Gurugram", "Noida", "Ghaziabad", "Faridabad"],
    areas: ["Dwarka", "Rohini", "Saket", "Vasant Kunj", "Gurugram (Gurgaon)", "Noida", "Greater Noida", "Ghaziabad", "Faridabad", "Indirapuram"],
    intro: [
      "Mumbai to Delhi is India's busiest corporate transfer route. Konnect shifts households, offices and vehicles over the 1,400 km to Delhi and the whole of NCR: Gurugram, Noida, Greater Noida, Ghaziabad and Faridabad.",
      "NCR spreads over three states and every part has its own entry rules, so we ask for the exact delivery address before giving a price. A flat in Noida and a builder floor in South Delhi need different plans."
    ],
    notes: [
      ["Truck entry hours", "Delhi restricts heavy vehicles during the day, so trucks normally enter late in the evening or at night. Unloading is then planned for the next permitted slot in your society."],
      ["Winter restrictions", "When air quality is poor, usually between November and January, extra limits can be placed on trucks entering Delhi. Winter moves should have a flexible delivery window."],
      ["Check the age of your vehicle", "Delhi NCR has restrictions on older petrol and diesel vehicles. Before you pay to transport an older car or bike, check the current rule for its age and emission standard."]
    ],
    faq: [
      ["Do you deliver to Gurgaon and Noida as well as Delhi?", "Yes. We deliver door to door in Delhi, Gurugram, Noida, Greater Noida, Ghaziabad and Faridabad. The price depends on the exact address."],
      ["Should I send my car to Delhi or drive it?", "Driving means about 1,400 km of fuel, tolls and overnight stays. With car transportation the vehicle travels on a carrier and is delivered to your door. First confirm that its age and fuel type are allowed in Delhi NCR."]
    ]
  },
  {
    id: "chandigarh", state: "Chandigarh Tricity", km: 1650, via: "NH 48 to Jaipur, then through Haryana", other: true,
    alt: ["Mohali", "Panchkula", "Zirakpur"],
    areas: ["Chandigarh sectors", "Mohali", "Panchkula", "Zirakpur", "Kharar", "New Chandigarh", "Manimajra", "Dera Bassi", "Ambala"],
    intro: [
      "Moving from Mumbai to Chandigarh is a journey of around 1,650 km through Gujarat, Rajasthan and Haryana. We deliver door to door in the Tricity: Chandigarh, Mohali and Panchkula, as well as Zirakpur and Kharar.",
      "Defence and government families, returning parents and IT staff joining offices in Mohali all use this route. Each needs something different, so one consultant takes your details and stays with the move."
    ],
    notes: [
      ["Give the right sector", "Chandigarh, Mohali and Panchkula each have their own sector numbers, and the same number can exist in more than one. Write the city with the sector on every form."],
      ["Upper-floor houses", "Many Tricity homes are independent floors reached by a staircase. Let us know the floor and the width of the stairs if you have a large sofa or a king-size bed."],
      ["Pack for a change of season", "You may leave a warm Mumbai and arrive to a cold, foggy Chandigarh. Keep winter clothes and bedding in a labelled carton that is unloaded first."]
    ],
    faq: [
      ["Do you deliver to Mohali, Panchkula and Zirakpur?", "Yes. All of them are covered door to door, along with Kharar and New Chandigarh."],
      ["Can you move defence or government families to Chandigarh?", "Yes. Tell us the joining date and what your department needs on the bill and the packing list, and we will plan the pickup around it."]
    ]
  },
  {
    id: "lucknow", state: "Uttar Pradesh", km: 1380, via: "Nashik, Indore or Bhopal, Jhansi and Kanpur", other: true,
    alt: ["Kanpur"],
    areas: ["Gomti Nagar", "Indira Nagar", "Aliganj", "Hazratganj", "Alambagh", "Jankipuram", "Sushant Golf City", "Mahanagar", "Chinhat", "Kanpur"],
    intro: [
      "A large number of families in Mumbai have roots in Uttar Pradesh, and many move back to Lucknow to be with parents, to build a house or to take up a new job. The road distance is about 1,380 km.",
      "Konnect packs and collects from anywhere in the Mumbai region and delivers to your door in Lucknow. Kanpur and nearby towns can be quoted as well."
    ],
    notes: [
      ["Moving into a family home", "When two households are joining, there are often two fridges and two beds. Decide what is not going before the survey, because you pay to move every item on the list."],
      ["Fog between December and January", "Dense fog regularly slows traffic across central Uttar Pradesh. Allow extra time for winter deliveries."],
      ["New house not ready", "If construction is running late, tell us before loading. It is simpler to change the pickup date than to hold a loaded truck."]
    ],
    faq: [
      ["Do you deliver beyond Lucknow in Uttar Pradesh?", "Yes, we deliver door to door all over India. For Kanpur, Prayagraj, Varanasi, Gorakhpur or smaller towns, share the address and pin code for a quote."],
      ["Can I send my bike home to Lucknow without other goods?", "Yes. Bike transportation can be booked on its own. Keep copies of the RC and insurance ready."]
    ]
  },
  {
    id: "bangalore", state: "Karnataka", km: 980, via: "NH 48 through Pune, Kolhapur, Belagavi and Hubballi", other: true,
    alt: ["Bengaluru"],
    areas: ["Whitefield", "Electronic City", "HSR Layout", "Koramangala", "Marathahalli", "Sarjapur Road", "Hebbal", "Yelahanka", "Indiranagar", "Bannerghatta Road"],
    intro: [
      "Tech jobs keep the Mumbai to Bangalore route busy through the year. We move single professionals, families and offices over the 980 km to Bengaluru and deliver at your door, whether that is an apartment in Whitefield or an independent house in Jayanagar.",
      "NH 48 covers the entire distance, so the road is the easy part. The last 20 km inside Bengaluru is where planning pays off."
    ],
    notes: [
      ["City truck timings", "Heavy vehicles are not allowed on many Bengaluru roads in peak hours. The truck is timed to reach the outskirts before a permitted window, not in the middle of the morning rush."],
      ["Gated communities", "Apartment complexes on Sarjapur Road, Whitefield and Electronic City commonly use an app or a form to approve movers. Ask for the move-in process as soon as you sign the rental agreement."],
      ["Joining date is close", "If you must start work before the goods arrive, pack one suitcase as if for a week's trip, with your laptop, documents and chargers, and keep it out of the truck."]
    ],
    faq: [
      ["Is it worth moving my car or bike from Mumbai to Bangalore?", "For a short stay many people move only the bike. If you are keeping a Maharashtra vehicle in Karnataka for more than a year, include the cost of re-registration and road tax in your decision."],
      ["Do you move 1 RK and shared-flat loads to Bangalore?", "Yes. Send the list of items, even if it is only a mattress, a desk, cartons and a bike, and we will quote for that load."]
    ]
  },
  {
    id: "hyderabad", state: "Telangana", km: 710, via: "NH 65 through Pune and Solapur", other: true,
    alt: ["Secunderabad"],
    areas: ["Gachibowli", "HITEC City", "Madhapur", "Kondapur", "Kukatpally", "Miyapur", "Banjara Hills", "Secunderabad", "Manikonda", "Uppal"],
    intro: [
      "Hyderabad is about 710 km from Mumbai, through Pune and Solapur. Konnect handles the complete move: packing in Mumbai, transport, unloading and unpacking at your new home in Hyderabad or Secunderabad.",
      "Most people on this route are heading to the western side of the city, near the offices in Gachibowli, HITEC City and the Financial District, where almost everyone lives in gated high-rise apartments."
    ],
    notes: [
      ["Outer Ring Road access", "The Outer Ring Road lets the truck reach Gachibowli, Kondapur and Miyapur without crossing the centre. For Secunderabad and Uppal we plan a different approach."],
      ["High floors, one service lift", "Newer towers are tall, and a single service lift may be shared by many flats. Book the longest slot your society will give, because unloading by lift takes time."],
      ["Glass and modular furniture", "Modular wardrobes and fitted kitchens rarely fit a new flat. Measure the new rooms before you decide what to dismantle and send."]
    ],
    faq: [
      ["Do you deliver to Secunderabad?", "Yes. We deliver door to door across Hyderabad and Secunderabad, as well as to outer areas such as Miyapur, Manikonda and Uppal."],
      ["Can you unpack and set up the furniture in Hyderabad?", "Yes. Unpacking and furniture reassembly can be included. Ask for both in the quote so the time is planned at delivery."]
    ]
  },
  {
    id: "chennai", state: "Tamil Nadu", km: 1340, via: "NH 48 through Pune, Bengaluru and Vellore", other: true,
    alt: [],
    areas: ["OMR", "Velachery", "Anna Nagar", "T. Nagar", "Adyar", "Porur", "Tambaram", "Sholinganallur", "Perambur", "Sriperumbudur"],
    intro: [
      "From Mumbai to Chennai your goods travel about 1,340 km from one coast to the other, passing Pune and Bengaluru. We pack for that distance and deliver at your door anywhere in Chennai.",
      "The IT offices on OMR, the auto plants around Sriperumbudur and the port all bring people here from Mumbai, often on company transfers with a fixed joining date."
    ],
    notes: [
      ["Humidity at both ends", "Mumbai and Chennai are both humid, and cartons can be closed for days. Pack clothes, books and leather only when fully dry, and ask for silica gel with cameras and instruments."],
      ["North-east monsoon", "Chennai has its heavy rain from October to December, after Mumbai's has ended. If you are moving then, check whether your street floods and tell us in advance."],
      ["Tell us about the language", "If the person receiving the goods is more comfortable in Tamil, English or Hindi, say so at booking, so that delivery calls go to the right person."]
    ],
    faq: [
      ["When is the best time to move from Mumbai to Chennai?", "January to May avoids the monsoon in both cities. Moves at other times are possible with waterproof covering and a more flexible delivery window."],
      ["Do you provide office relocation to Chennai?", "Yes. We pack computers, files and furniture by department, and plan an interstate office move around your last working day in Mumbai."]
    ]
  },
  {
    id: "kolkata", state: "West Bengal", km: 1900, via: "Nagpur, Raipur, Sambalpur and Kharagpur", other: true,
    alt: ["Howrah"],
    areas: ["Salt Lake", "New Town", "Rajarhat", "Howrah", "Ballygunge", "Garia", "Behala", "Dum Dum", "Tollygunge", "Jadavpur"],
    intro: [
      "Mumbai to Kolkata is one of the longest routes in the country, close to 1,900 km across Maharashtra, Chhattisgarh, Odisha and West Bengal. We pack and collect in Mumbai and deliver door to door in Kolkata, Salt Lake, New Town and Howrah.",
      "On a route of this length the transport is the biggest part of the bill, and it grows with the size of the load. Cutting down what you send makes more difference here than on any other move."
    ],
    notes: [
      ["Cut the load first", "Give away old mattresses, plywood furniture and half-used kitchen stock before the survey. The smaller the load, the lower the transport cost over 1,900 km."],
      ["Old houses in the city", "Houses in North and South Kolkata often have narrow stairs, high thresholds and lanes where a truck cannot stop. Send photos of the entrance so we can plan the carrying."],
      ["Books, instruments and art", "Books are heavy, so they go into small cartons. Harmoniums, sitars and framed art are packed on their own and marked so nothing is placed on top."]
    ],
    faq: [
      ["Why does shifting to Kolkata cost more than to other cities?", "The road distance is around 1,900 km, so fuel, tolls and vehicle time make up most of the price. Packing and loading cost about the same as for any other move of the same size."],
      ["Do you deliver to Salt Lake, New Town and Howrah?", "Yes, all three are covered door to door. Mention the block or action area number, because it helps the driver find the right entrance."]
    ]
  },
  {
    id: "kochi", state: "Kerala", km: 1400, via: "NH 48 to Bengaluru, then through Salem, Coimbatore and Palakkad", other: true,
    alt: ["Cochin", "Ernakulam"],
    areas: ["Kakkanad", "Edappally", "Vyttila", "Kaloor", "Aluva", "Fort Kochi", "Tripunithura", "Palarivattom", "Angamaly", "Thrissur"],
    intro: [
      "Many Malayali families who have spent their working lives in Mumbai move home to Kerala, and others come for jobs at Infopark in Kakkanad. We shift households from Mumbai to Kochi, about 1,400 km, with delivery at your door.",
      "Retirement moves in particular bring decades of belongings. We take time over the packing list, so that you know which carton holds what when it reaches Ernakulam."
    ],
    notes: [
      ["Loading workers in Kerala", "In some parts of Kerala, local registered loading workers may expect to handle unloading. Ask your neighbours or residents' association about your area and tell us, so there are no surprises on delivery day."],
      ["Narrow approach roads", "Houses are often on small residential lanes. Send a location pin and say whether a large truck has ever reached the gate. If not, a smaller vehicle is planned."],
      ["Two long rainy seasons", "Kerala has rain from June to September and again around October and November. Furniture and mattresses are covered fully for moves in those months."]
    ],
    faq: [
      ["Do you deliver to other places in Kerala?", "Yes, we deliver all over India. For Thrissur, Kottayam, Kozhikode, Thiruvananthapuram or any other town, share the address and we will quote for that distance."],
      ["Can you pack an entire home for a retirement move?", "Yes. Our team brings the material and packs everything room by room. For a large home, ask for a separate packing day before the truck is loaded."]
    ]
  },
  /* ---------------- second group: not shown in the footer, linked from the all-India page ---------------- */
  {
    id: "rajkot", state: "Gujarat", km: 730, via: "NH 48 to Ahmedabad, then NH 47 through Limbdi", other: true, alt: ["Jamnagar", "Morbi"],
    areas: ["Kalawad Road", "University Road", "150 Feet Ring Road", "Mavdi", "Raiya Road", "Gondal Road", "Morbi", "Jamnagar", "Gondal"],
    intro: ["Rajkot is the gateway to Saurashtra, around 730 km from Mumbai by way of Ahmedabad. We shift homes, shops and workshops here, and can quote onward to Jamnagar, Morbi or Gondal.",
      "Family businesses often move the house and the office together. If that is you, we survey both and keep the two loads listed separately, so that unloading is not confusing."],
    notes: [["Machines and tools", "Engineering and jewellery workshops should list the weight of every machine. Drain oil from anything that holds it before loading day."],
      ["Tiles and sanitaryware", "Samples and showpieces from Morbi-type businesses are heavy and brittle. They travel standing on edge, never flat."]],
    faq: [["Do you deliver in the rest of Saurashtra?", "Yes. Jamnagar, Morbi, Gondal, Junagadh and Bhavnagar can all be quoted door to door. The price follows the distance to that town."],
      ["Can you move my home and shop in one booking?", "Yes. We prepare separate lists for household goods and business goods, because business goods must travel with an invoice or challan."]]
  },
  {
    id: "aurangabad", state: "Maharashtra", km: 340, via: "Nashik and Yeola, or the Samruddhi Mahamarg", alt: ["Chhatrapati Sambhajinagar", "Jalna"],
    areas: ["CIDCO", "Garkheda", "Beed Bypass", "Satara Parisar", "Waluj", "Chikalthana", "Shendra", "Osmanpura", "Jalna"],
    intro: ["Aurangabad, now officially Chhatrapati Sambhajinagar, is about 340 km from Mumbai. We move families and staff here for the factories at Waluj, Chikalthana and Shendra, and students for the university and medical colleges.",
      "It is far enough for an overnight plan but close enough that a small home does not need a large budget. The table shows what our calculator gives for the distance."],
    notes: [["Old name, new name", "Courier slips, society papers and maps may use either city name. Put the pin code on your delivery address so that there is no confusion."],
      ["Water storage", "Many homes here keep extra drums and tanks. Empty and dry them fully before packing, or they will wet the cartons around them."]],
    faq: [["Do you deliver to Waluj and Shendra MIDC areas?", "Yes, to homes, offices and units. For a factory address, tell us the gate timings and whether the truck needs a pass."],
      ["Is Chhatrapati Sambhajinagar the same destination?", "Yes. It is the official name of Aurangabad in Maharashtra, and our charges for it are the ones shown here."]]
  },
  {
    id: "kolhapur", state: "Maharashtra", km: 380, via: "NH 48 through Pune, Satara and Karad", alt: ["Sangli", "Ichalkaranji"],
    areas: ["Rajarampuri", "Tarabai Park", "Shahupuri", "Nagala Park", "Kasba Bawada", "Gokul Shirgaon", "Ichalkaranji", "Sangli", "Miraj"],
    intro: ["Kolhapur lies 380 km south of Mumbai on NH 48, past Pune and Satara. Many of the moves are families returning to their home town after years of work in Mumbai.",
      "We also cover Sangli, Miraj and Ichalkaranji, which are close by and often shared by relatives in the same family. Tell us if goods must be dropped at two addresses."],
    notes: [["Flood-prone streets", "Parts of the city near the Panchganga river can flood in heavy monsoon years. For a July or August move, check your street before you fix the day."],
      ["Two drops in one trip", "Splitting goods between Kolhapur and Sangli is possible when it is planned from the start. Mark the cartons in two colours while packing."]],
    faq: [["Can you deliver some goods to Sangli and the rest to Kolhapur?", "Ask for it when you request the quote. Both addresses have to be on the list before loading, since the truck is loaded in the order of unloading."],
      ["Do I need an RTO NOC for my bike in Kolhapur?", "Kolhapur is in Maharashtra, so the bike stays in the same state. Update the address on your registration certificate after the move."]]
  },
  {
    id: "bhopal", state: "Madhya Pradesh", km: 780, via: "Nashik, Dhule, Indore and Dewas", other: true, alt: ["Sehore", "Mandideep"],
    areas: ["Arera Colony", "Kolar Road", "Hoshangabad Road", "MP Nagar", "Bairagarh", "Ayodhya Bypass", "Shahpura", "Mandideep", "BHEL"],
    intro: ["The capital of Madhya Pradesh is about 780 km from Mumbai, a little beyond Indore on the same road. Government transfers, bank postings and BHEL families are typical of the moves to Bhopal.",
      "Official quarters are allotted on fixed dates, so we ask for your possession letter date first and plan packing backwards from it."],
    notes: [["Government quarters", "Quarters may be of a different size from your Mumbai flat. Ask for the room list before you decide which wardrobes to send."],
      ["Lakeside and hill colonies", "Roads around Shyamla Hills and the Upper Lake are sloping and winding. Let us know if the truck cannot stop at the gate."]],
    faq: [["Can you match the move to my quarter allotment date?", "Yes, tell us the possession date and how flexible it is. We will suggest a packing day and a delivery window around it."],
      ["Do you deliver to Mandideep and Sehore?", "Yes. Both are near Bhopal and can be given as the delivery address."]]
  },
  {
    id: "raipur", state: "Chhattisgarh", km: 1110, via: "Nagpur and Rajnandgaon on NH 53", other: true, alt: ["Bhilai", "Durg", "Naya Raipur"],
    areas: ["Shankar Nagar", "Telibandha", "Naya Raipur", "Devendra Nagar", "Tatibandh", "Samta Colony", "Bhilai", "Durg", "Bilaspur"],
    intro: ["Raipur is roughly 1,110 km east of Mumbai, beyond Nagpur. Steel, power and cement companies bring many families here, and Bhilai and Durg are only a short drive away.",
      "We deliver to all three cities door to door, as well as to the planned sectors of Naya Raipur, also called Atal Nagar."],
    notes: [["Plant townships", "Steel and power townships usually check the truck at the gate. Keep your employment letter and the quarter number with the person receiving the goods."],
      ["New sectors, few landmarks", "Naya Raipur is laid out in sectors with few shops to ask at. A map pin saves a long search at the end of a long trip."]],
    faq: [["Do you deliver to Bhilai, Durg and Bilaspur?", "Yes. Bhilai and Durg are on the way into Raipur, while Bilaspur is further on and is quoted for its own distance."],
      ["Can I book only packing in Mumbai and send the goods myself?", "Yes. Packing can be booked on its own. Tell us how the goods will travel so we choose suitable cartons and covering."]]
  },
  {
    id: "udaipur", state: "Rajasthan", km: 790, via: "NH 48 through Ahmedabad and Himmatnagar", other: true, alt: ["Rajsamand"],
    areas: ["Hiran Magri", "Fatehpura", "Sukher", "Bhuwana", "Pratap Nagar", "Shobhagpura", "Ambamata", "Nathdwara", "Rajsamand"],
    intro: ["Udaipur is the first large city on the Rajasthan side of the Mumbai to Delhi highway, about 790 km from Mumbai. People come here for hospitality work, the marble trade, education and a quieter retirement.",
      "We deliver household goods, hotel and homestay furniture, bikes and cars to Udaipur, Nathdwara and Rajsamand."],
    notes: [["Homestay and hotel furniture", "When furnishing a property, number the items by room before loading. Ten similar side tables are hard to sort out on arrival."],
      ["Lanes near the lakes", "The area around Lake Pichola and Jagdish Chowk is narrow and full of visitors. Delivery there needs a small vehicle and an early start."]],
    faq: [["Can you move furniture for a hotel or homestay?", "Yes. Share the item list and whether the property is ready to receive goods, and we will quote for it as a commercial move."],
      ["Are marble tops safe to transport?", "Marble is heavy and can crack along its veins. Tops are removed from their base, padded and carried upright, with a crate where needed."]]
  },
  {
    id: "varanasi", state: "Uttar Pradesh", km: 1500, via: "Nagpur or Jabalpur, Rewa and Prayagraj", other: true, alt: ["Banaras", "Prayagraj"],
    areas: ["Lanka", "Sigra", "Mahmoorganj", "Shivpur", "Sarnath", "Bhelupur", "Pandeypur", "Ramnagar", "Prayagraj"],
    intro: ["Varanasi, or Banaras, is about 1,500 km from Mumbai. Thousands of people from eastern Uttar Pradesh work in Mumbai, and many send furniture, appliances or a motorcycle back to the family home.",
      "Full homes and small loads are both welcome on this route. We can quote for Prayagraj, Mirzapur, Jaunpur and Ghazipur too."],
    notes: [["Galis near the ghats", "The lanes of the old city are for walkers and two-wheelers only. Goods have to be carried from the nearest road, so tell us how far your door is."],
      ["Village addresses", "For a home outside the city, give the village, block, pin code and the phone number of someone who can meet the driver on the main road."]],
    faq: [["Can you deliver to a village near Varanasi?", "Yes, as long as there is a road the vehicle can use. Share the pin code and a local contact so that the last stretch can be confirmed."],
      ["Can I send only a fridge, a washing machine and a bike?", "Yes. Send photos and the list on WhatsApp and we will quote for those items alone."]]
  },
  {
    id: "patna", state: "Bihar", km: 1750, via: "Nagpur or Jabalpur, Varanasi and Arrah", other: true, alt: ["Danapur", "Gaya"],
    areas: ["Boring Road", "Kankarbagh", "Bailey Road", "Danapur", "Patliputra Colony", "Rajendra Nagar", "Phulwari Sharif", "Ashiana Nagar", "Hajipur"],
    intro: ["The road from Mumbai to Patna is about 1,750 km. Some people on this route are going home for good, while others are setting up a house for their parents with appliances bought in Mumbai.",
      "Patna, Danapur and Hajipur are covered door to door. Gaya, Muzaffarpur, Bhagalpur and Darbhanga can be quoted on request."],
    notes: [["Chhath and Diwali", "The weeks around Diwali and Chhath are the busiest for travel to Bihar. If your date is in October or November, book well before the festival."],
      ["New appliances", "Keep the original carton, bill and warranty card for anything new. The maker's box is the best packing there is."]],
    faq: [["Do you deliver to Gaya, Muzaffarpur or Bhagalpur?", "Yes, we deliver all over India. These cities are quoted for their own distance, so send the full address and pin code."],
      ["How early should I book for a move before Chhath?", "As early as you can, and ideally several weeks ahead. Trucks and train tickets are both hard to get in that period."]]
  },
  {
    id: "ranchi", state: "Jharkhand", km: 1700, via: "Nagpur, Raipur and Sambalpur or Rourkela", other: true, alt: ["Jamshedpur", "Dhanbad", "Bokaro"],
    areas: ["Lalpur", "Kanke Road", "Harmu", "Doranda", "Hinoo", "Bariatu", "Dhurwa", "Jamshedpur", "Bokaro"],
    intro: ["Ranchi stands on a plateau around 1,700 km from Mumbai, and is the capital of Jharkhand. We also deliver to Jamshedpur, Bokaro and Dhanbad.",
      "Public-sector and steel-company transfers usually come with a moving allowance. Check its limit before the survey and we can show you what fits within it."],
    notes: [["Forest and hill stretches", "Parts of the road through Chhattisgarh, Odisha and Jharkhand are single-lane or hilly. Goods are tied at more points than on an expressway route."],
      ["Using a moving allowance", "Companies often reimburse up to a weight or an amount. Ask whether the car is counted separately."]],
    faq: [["Do you move households to Jamshedpur, Bokaro and Dhanbad?", "Yes. Each is quoted for its own distance, and delivery is at your door or quarter."],
      ["Can you quote within my company's relocation limit?", "Tell us the limit and what it covers. We will list the cost by item, so you can decide what to send and what to leave."]]
  },
  {
    id: "bhubaneswar", state: "Odisha", km: 1690, via: "Nagpur, Raipur and Sambalpur", other: true, alt: ["Cuttack", "Puri"],
    areas: ["Patia", "Chandrasekharpur", "Nayapalli", "Jaydev Vihar", "Khandagiri", "Saheed Nagar", "Infocity", "Cuttack", "Puri"],
    intro: ["Bhubaneswar has grown into an IT and education city, and people from Odisha who built a career in Mumbai are coming back to it. The distance by road is about 1,690 km.",
      "We deliver to the newer flats in Patia and Chandrasekharpur, the older planned units in the centre, and to Cuttack and Puri."],
    notes: [["Cyclone season", "The Odisha coast can see cyclones, most often in May and from October to November. If a warning is issued, the safe choice is to hold the goods, not to rush them."],
      ["Salt air in Puri", "Homes near the sea are hard on metal. Dry and wipe bikes, cycles and steel furniture before they are wrapped."]],
    faq: [["Do you deliver to Cuttack and Puri?", "Yes. Both are close to Bhubaneswar and are covered door to door."],
      ["What happens if a cyclone is forecast on my delivery date?", "The delivery is rescheduled for when the roads are open and it is safe to unload. Keep essentials with you when travelling in those months."]]
  },
  {
    id: "visakhapatnam", state: "Andhra Pradesh", km: 1330, via: "NH 65 to Hyderabad and Vijayawada, then NH 16", other: true, alt: ["Vizag", "Vijayawada"],
    areas: ["MVP Colony", "Madhurawada", "Gajuwaka", "Seethammadhara", "Dwaraka Nagar", "Rushikonda", "Steel Plant Township", "Vijayawada"],
    intro: ["Port, Navy, steel and pharma jobs link Mumbai with Visakhapatnam, better known as Vizag. The trip is about 1,330 km, across the country from the west coast to the east.",
      "Naval and port families are used to moving every few years and often have boxes that have never been opened. The survey is a good time to leave those behind."],
    notes: [["Defence areas", "Entry to naval and defence housing needs permission for the crew and the vehicle. Start the request as soon as the vehicle details are known."],
      ["Hilly colonies", "Some Vizag neighbourhoods climb steeply from the beach road. A loaded truck may have to stop below and the goods go up in a smaller vehicle."]],
    faq: [["Do you deliver to Vijayawada, Guntur or Tirupati?", "Yes. We deliver across Andhra Pradesh. Vijayawada is on the way to Vizag, and the others are quoted by address."],
      ["Can Navy families book with a movement order?", "Yes. Tell us what your unit needs on the quotation, bill and packing list before we prepare them."]]
  },
  {
    id: "coimbatore", state: "Tamil Nadu", km: 1330, via: "NH 48 to Bengaluru, then Salem and Erode", other: true, alt: ["Tiruppur"],
    areas: ["RS Puram", "Peelamedu", "Saravanampatti", "Gandhipuram", "Singanallur", "Vadavalli", "Race Course", "Tiruppur", "Pollachi"],
    intro: ["Coimbatore is the industrial centre of western Tamil Nadu, about 1,330 km from Mumbai. Textile, pump and foundry businesses have long ties with Mumbai, and IT firms around Saravanampatti are adding new ones.",
      "We shift homes, branch offices and showrooms, and cover Tiruppur and Pollachi from the same route."],
    notes: [["Sample rooms and showrooms", "Garment samples should be packed on hangers or flat in lined cartons, with the collection name outside. It saves days of sorting later."],
      ["Going up to the Nilgiris", "Ooty and Coonoor are up a steep ghat road with limits on large vehicles. Moves there need a smaller truck from the plains."]],
    faq: [["Do you deliver to Ooty and Coonoor?", "Yes. Mention it early, since goods for the Nilgiris may have to change to a smaller vehicle, and that is part of the quote."],
      ["Can you shift a Mumbai showroom to Coimbatore or Tiruppur?", "Yes. Displays, stock, computers and furniture can all be packed. Stock must travel with your invoice or challan."]]
  },
  {
    id: "thiruvananthapuram", state: "Kerala", km: 1600, via: "Bengaluru or the NH 66 coast road, then Kochi and Kollam", other: true, alt: ["Trivandrum", "Kollam"],
    areas: ["Kazhakkoottam", "Pattom", "Kowdiar", "Vattiyoorkavu", "Sasthamangalam", "Sreekaryam", "Nemom", "Varkala", "Kollam"],
    intro: ["Thiruvananthapuram, also called Trivandrum, is close to the southern tip of the country and about 1,600 km from Mumbai. Technopark, ISRO and state government jobs bring people to the city.",
      "We deliver to homes here and in Kollam and Varkala. Goods are wrapped with rain in mind at any time of the year."],
    notes: [["Compound walls and steps", "Many houses sit above or below the road behind a compound wall. A photo of the gate and steps tells us more than the address does."],
      ["Unloading arrangements", "As in other parts of Kerala, registered local workers may have a claim on unloading work in your area. Ask locally and let us know before dispatch."]],
    faq: [["Is Trivandrum the same as Thiruvananthapuram?", "Yes, both names are used for the same city, and the charges on this page apply to either."],
      ["Do you deliver to Kollam and Kanyakumari?", "Yes. Kollam is on the way from Kochi, and Kanyakumari is further south in Tamil Nadu. Each is quoted for its own distance."]]
  },
  {
    id: "mysore", state: "Karnataka", km: 1120, via: "NH 48 to Bengaluru, then the Bengaluru–Mysuru Expressway", other: true, alt: ["Mysuru", "Mandya"],
    areas: ["Vijayanagar", "Kuvempunagar", "Gokulam", "Hebbal Industrial Area", "Jayalakshmipuram", "Saraswathipuram", "Bogadi", "Mandya", "Srirangapatna"],
    intro: ["Mysore, or Mysuru, attracts people who want Karnataka without Bengaluru's traffic: retired couples, yoga students, trainees at the IT campus and staff of the factories at Hebbal.",
      "It is about 1,120 km from Mumbai. The last part, from Bengaluru, is on a fast expressway, so most of the planning is about Bengaluru's own truck timings."],
    notes: [["Dasara crowds", "During Dasara the centre of Mysuru is busy and several roads close. Avoid those ten days if your new home is near the palace."],
      ["Moving with parents", "For senior citizens we suggest packing the bedroom last and unpacking it first, so there is a made bed on the first night."]],
    faq: [["Should I unload in Bangalore first or go straight to Mysore?", "Straight to Mysore if all your goods are going there. If part of the load is for Bengaluru, tell us, and it can be loaded last so it comes off first."],
      ["Do you help senior citizens with unpacking?", "Yes. Unpacking and placing furniture can be included, so that nobody in the family has to lift anything."]]
  },
  {
    id: "mangalore", state: "Karnataka", km: 900, via: "NH 66 along the coast, or NH 48 and the Western Ghats", other: true, alt: ["Mangaluru", "Udupi", "Manipal"],
    areas: ["Kadri", "Bejai", "Surathkal", "Kankanady", "Derebail", "Bondel", "Ullal", "Udupi", "Manipal"],
    intro: ["Mumbai has had a Tulu and Konkani speaking community from the Mangalore coast for generations, and goods have always moved between the two. The distance is about 900 km.",
      "We deliver in Mangalore, Udupi and Manipal, to ancestral houses as well as student flats and new apartments."],
    notes: [["Ghat road closures", "The passes between the plateau and the coast, such as Shiradi and Charmadi, are sometimes closed to heavy vehicles in the rains. The route is decided close to the day."],
      ["Opening an old family house", "If the house has been shut for years, have it cleaned, aired and treated for termites before wooden furniture arrives."]],
    faq: [["Do you deliver to Udupi and Manipal?", "Yes, including hostels and student flats at Manipal. Check with the hostel which items are allowed before sending them."],
      ["Which road do you take to Mangalore?", "Either the coast road or the inland highway, depending on the season, road works and the size of the vehicle."]]
  },
  {
    id: "dehradun", state: "Uttarakhand", km: 1650, via: "NH 48 to Delhi, then through Meerut or Saharanpur", other: true, alt: ["Haridwar", "Rishikesh"],
    areas: ["Rajpur Road", "Vasant Vihar", "Sahastradhara Road", "Clement Town", "Prem Nagar", "Ballupur", "Haridwar", "Rishikesh", "Mussoorie"],
    intro: ["Dehradun is a favourite with retired officers, boarding-school parents and people who can work from anywhere. From Mumbai it is about 1,650 km, passing Delhi on the way.",
      "We deliver in Dehradun, Haridwar and Rishikesh, and can plan onward delivery to hill addresses once we know the road."],
    notes: [["Hill addresses", "Mussoorie and places above it have steep bends and limited parking. Large trucks stop in the valley and a small vehicle takes the goods up."],
      ["Landslides and yatra season", "Heavy rain from July to September can block hill roads, and the pilgrimage season fills the highways. Spring and autumn are easier for a move."]],
    faq: [["Do you deliver to Mussoorie, Nainital or other hill towns?", "Yes, where the road allows it. Share the exact location, and we will confirm the vehicle and any change of truck before you book."],
      ["What should I pack separately for the hills?", "Warm bedding, a heater and raincoats. Put them in one marked carton that is loaded last in Mumbai."]]
  },
  {
    id: "ludhiana", state: "Punjab", km: 1680, via: "NH 48 to Delhi, then NH 44 through Ambala", other: true, alt: ["Jalandhar", "Amritsar"],
    areas: ["Sarabha Nagar", "Model Town", "Dugri", "BRS Nagar", "Pakhowal Road", "Focal Point", "Civil Lines", "Jalandhar", "Amritsar"],
    intro: ["Ludhiana makes hosiery, cycles and machine parts, and much of it is sold through Mumbai. Traders, their families and their offices use this 1,680 km route in both directions of business.",
      "Jalandhar, Amritsar and Patiala addresses follow the same highway."],
    notes: [["Large joint-family homes", "Kothis here are big, and so is the furniture. Measure the stairs and doors if you are taking a Mumbai sofa or bed to an upper floor."],
      ["Harvest and fog", "Grain trolleys slow the highways in April and October, and winter fog does the same in December and January."]],
    faq: [["Do you deliver to Amritsar, Jalandhar and Patiala?", "Yes, across Punjab. Amritsar is further up the highway, so it is quoted for the longer distance."],
      ["Can you move office stock to Ludhiana?", "Yes. Goods for business need an invoice or delivery challan and, where it applies, an e-way bill from your side."]]
  },
  {
    id: "guwahati", state: "Assam", km: 2750, via: "Nagpur or Varanasi, Siliguri and Bongaigaon", other: true, alt: ["Shillong", "North East"],
    areas: ["Beltola", "Dispur", "Six Mile", "Zoo Road", "Maligaon", "Ganeshguri", "Chandmari", "Jalukbari", "Shillong"],
    intro: ["Guwahati is the entry point to all of the North East and, at around 2,750 km, one of the longest household moves you can make from Mumbai. It needs stronger packing and more patience than any other.",
      "We deliver in Guwahati and quote for Shillong, Dibrugarh, Jorhat, Silchar, Agartala, Imphal and other cities in the region after checking the road and entry rules."],
    notes: [["The Siliguri corridor", "All road traffic to the North East passes through one narrow stretch near Siliguri. A delay there affects every truck, so plan with spare days."],
      ["Inner Line Permit states", "Arunachal Pradesh, Nagaland, Mizoram and Manipur require permits for visitors, which can include drivers and crew. This is checked before we confirm a date."]],
    faq: [["Do you deliver to Shillong, Agartala, Imphal and Aizawl?", "These are quoted case by case. Give us the address and pin code, and we will confirm the road, the permits and the vehicle before taking the booking."],
      ["Is it sensible to move everything from Mumbai to Guwahati?", "Often not. Over 2,750 km it pays to send only what is costly or dear to you, and to buy basic furniture after you arrive."]]
  },
  {
    id: "jammu", state: "Jammu and Kashmir", km: 1980, via: "NH 48 to Delhi, then NH 44 through Ludhiana and Pathankot", other: true, alt: ["Srinagar", "Katra"],
    areas: ["Gandhi Nagar", "Channi Himmat", "Trikuta Nagar", "Sainik Colony", "Bari Brahmana", "Talab Tillo", "Katra", "Udhampur", "Srinagar"],
    intro: ["Jammu is about 1,980 km from Mumbai, at the foot of the hills. Army and paramilitary postings, university jobs and families returning home make up this route.",
      "Goods for Jammu, Katra and Udhampur are delivered to the door. Srinagar and the valley lie further on, beyond the mountain highway, and are planned separately."],
    notes: [["The road to Srinagar", "The Jammu to Srinagar highway can be closed by snow, rain or one-way traffic orders. Loads for the valley need a flexible date, above all in winter."],
      ["Security checks", "Trucks are checked more often here. An exact packing list with a copy of your ID makes each stop shorter."]],
    faq: [["Do you deliver to Srinagar and Leh?", "Both are quoted on request. Srinagar depends on the highway being open, and Leh can be reached by road only in some months of the year."],
      ["Can armed forces families book with a posting order?", "Yes. Share the reporting date and what your unit requires on the bill, and note that entry to a cantonment needs permission."]]
  }
];

/**
 * City list shown on the all-India page, by state. Cities with their own page are linked.
 * To add a city, just add its name here; it only needs its own page if you can write
 * something specific about moving there.
 */
module.exports.STATES = {
  "Maharashtra": "Pune, Nashik, Nagpur, Aurangabad, Kolhapur, Sangli, Satara, Solapur, Ahmednagar, Jalgaon, Dhule, Nandurbar, Amravati, Akola, Yavatmal, Wardha, Chandrapur, Gondia, Latur, Nanded, Parbhani, Jalna, Beed, Osmanabad, Ratnagiri, Sindhudurg, Alibag, Lonavala",
  "Gujarat": "Ahmedabad, Surat, Vadodara, Rajkot, Gandhinagar, Vapi, Valsad, Navsari, Bharuch, Ankleshwar, Anand, Nadiad, Bhavnagar, Jamnagar, Junagadh, Morbi, Porbandar, Bhuj, Gandhidham, Mehsana, Palanpur, Himmatnagar, Godhra, Surendranagar",
  "Goa": "Goa, Panaji, Margao, Mapusa, Vasco da Gama, Ponda",
  "Daman, Diu, Dadra and Nagar Haveli": "Daman, Diu, Silvassa",
  "Rajasthan": "Jaipur, Udaipur, Jodhpur, Kota, Ajmer, Bikaner, Alwar, Bhilwara, Sikar, Pali, Sri Ganganagar, Bharatpur, Chittorgarh, Jaisalmer, Barmer, Mount Abu, Neemrana",
  "Delhi NCR": "Delhi, Gurugram, Noida, Greater Noida, Ghaziabad, Faridabad",
  "Haryana": "Panipat, Sonipat, Karnal, Ambala, Kurukshetra, Rohtak, Hisar, Rewari, Yamunanagar, Panchkula",
  "Punjab and Chandigarh": "Chandigarh, Ludhiana, Mohali, Amritsar, Jalandhar, Patiala, Bathinda, Pathankot, Hoshiarpur, Moga, Firozpur",
  "Himachal Pradesh": "Shimla, Solan, Baddi, Dharamshala, Mandi, Kullu, Manali, Una",
  "Uttarakhand": "Dehradun, Haridwar, Rishikesh, Roorkee, Haldwani, Nainital, Rudrapur, Kashipur, Mussoorie",
  "Jammu and Kashmir, Ladakh": "Jammu, Srinagar, Udhampur, Katra, Kathua, Anantnag, Leh",
  "Uttar Pradesh": "Lucknow, Varanasi, Kanpur, Prayagraj, Agra, Meerut, Bareilly, Aligarh, Moradabad, Saharanpur, Gorakhpur, Ayodhya, Jhansi, Mathura, Muzaffarnagar, Azamgarh, Jaunpur, Mirzapur, Sultanpur, Ghazipur, Ballia, Basti",
  "Madhya Pradesh": "Indore, Bhopal, Jabalpur, Gwalior, Ujjain, Dewas, Ratlam, Sagar, Satna, Rewa, Katni, Singrauli, Khandwa, Burhanpur, Chhindwara",
  "Chhattisgarh": "Raipur, Bhilai, Durg, Bilaspur, Korba, Raigarh, Jagdalpur, Ambikapur",
  "Bihar": "Patna, Gaya, Muzaffarpur, Bhagalpur, Darbhanga, Purnia, Begusarai, Arrah, Chapra, Siwan, Motihari, Samastipur, Hajipur",
  "Jharkhand": "Ranchi, Jamshedpur, Dhanbad, Bokaro, Deoghar, Hazaribagh, Giridih, Ramgarh",
  "West Bengal": "Kolkata, Howrah, Durgapur, Asansol, Siliguri, Kharagpur, Haldia, Bardhaman, Malda, Darjeeling, Jalpaiguri",
  "Odisha": "Bhubaneswar, Cuttack, Puri, Rourkela, Sambalpur, Berhampur, Balasore, Jharsuguda, Angul, Paradip",
  "Karnataka": "Bangalore, Mysore, Mangalore, Hubballi, Dharwad, Belagavi, Davanagere, Ballari, Kalaburagi, Vijayapura, Shivamogga, Tumakuru, Udupi, Manipal, Hassan, Karwar",
  "Telangana": "Hyderabad, Secunderabad, Warangal, Karimnagar, Nizamabad, Khammam, Nalgonda, Mahbubnagar",
  "Andhra Pradesh": "Visakhapatnam, Vijayawada, Guntur, Tirupati, Nellore, Kurnool, Rajahmundry, Kakinada, Anantapur, Kadapa, Ongole, Srikakulam",
  "Tamil Nadu": "Chennai, Coimbatore, Madurai, Tiruchirappalli, Salem, Tiruppur, Erode, Vellore, Hosur, Tirunelveli, Thoothukudi, Thanjavur, Nagercoil, Kanyakumari, Ooty",
  "Puducherry": "Puducherry, Karaikal",
  "Kerala": "Kochi, Thiruvananthapuram, Kozhikode, Thrissur, Kollam, Kottayam, Alappuzha, Palakkad, Kannur, Malappuram, Kasaragod, Pathanamthitta",
  "Assam": "Guwahati, Dibrugarh, Jorhat, Silchar, Tezpur, Tinsukia, Nagaon, Bongaigaon",
  "Other North-East states": "Shillong, Agartala, Imphal, Aizawl, Kohima, Dimapur, Itanagar, Gangtok"
};
