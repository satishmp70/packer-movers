/**
 * Site configuration — single source of truth for business details.
 * Content taken from konnectmoversandpackers.com. Edit here and every page
 * (header, footer, branches list, 3D map) updates automatically.
 */
window.KM = window.KM || {};

KM.config = {
  brand: "Konnect Packers And Movers",
  tagline: "Moving Company in Mumbai, Thane, Navi Mumbai",
  logo: "assets/images/logo.png",
  phone: "+91 77759 99941",
  phoneHref: "tel:+917775999941",
  whatsapp: "917775999941",
  email: "konnectpackersheadoffice@gmail.com",
  website: "www.konnectmoversandpackers.com",
  hours: "Office Hours: 24 Hours",
  address: "Shop No. 05, Puja Pushp CHS, Deepak Hospital Road, Near Orange Hospital, Near Tapovan Vidhyalay, Indralok Phase 4, Panchamratna Park, Mira Road East, Mira Bhayandar, Maharashtra 401105",

  /**
   * Social links. The live site has no profile URLs yet (its icons point to "#").
   * Paste the full URL to show an icon; empty ones are hidden automatically.
   */
  social: {
    facebook: "",
    instagram: "",
    twitter: "",
    linkedin: "",
    youtube: ""
  },

  /**
   * Branches. lat/lng and cid come from the Google Maps pins on the live site,
   * so "Open in Google Maps" lands exactly on the Konnect listing.
   */
  // All WhatsApp chats and quote enquiries go to the head office number (whatsapp / leadWhatsapp below).
  branches: [
    { id: "mira-road", name: "Mira Bhayandar", label: "Head Office", head: true,
      address: "Shop No. 05, Puja Pushp CHS, Deepak Hospital Road, Near Orange Hospital, Near Tapovan Vidhyalay, Indralok Phase 4, Panchamratna Park, Mira Road East, Mira Bhayandar, Maharashtra 401105",
      phone: "7775999941", email: "konnectpackersheadoffice@gmail.com", lat: 19.3031124, lng: 72.8705676, cid: "12634539480630073785" },
    { id: "virar", name: "Virar", label: "Branch",
      address: "Shop No.2, Tulsi CHS, Near Central Bank, Agashi Road, Virar West, Vasai-Virar, Virar, Maharashtra 401303",
      phone: "7775999943", email: "konnectpackersvirar@gmail.com", lat: 19.4508057, lng: 72.8069571, cid: "4848618120113097176" },
    { id: "nalasopara", name: "Nalasopara", label: "Branch",
      address: "Shop No.2, Building No.133, Sriprastha Complex, 2nd Road, Nalasopara West, Vasai-Virar, Maharashtra 401203",
      phone: "8433704019", email: "konnectpackersnalasopara@gmail.com", lat: 19.424073, lng: 72.8263133, cid: "1630049647955643555" },
    { id: "dahisar", name: "Dahisar", label: "Branch",
      address: "1001, Magnum Heights, LT Road, Dahisar West, Mumbai, Maharashtra 400068",
      phone: "7888202027", email: "konnectpackers11@gmail.com", lat: 19.2259785, lng: 72.8249131, cid: "8945340844795385003" },
    { id: "malad", name: "Malad", label: "Branch",
      address: "Shop No.B/18, Aaradhya Society, Tanaji Nagar, Kurar Village, Malad East, Mumbai, Maharashtra 400097",
      phone: "7208785760", email: "konnectpackersglobal@gmail.com", lat: 19.1905848, lng: 72.8627703, cid: "3442104330207274750" },
    { id: "goregaon", name: "Goregaon", label: "Branch",
      address: "Shop No.32, Ashok Raj Building, Swami Vivekananda Rd, Jawahar Nagar, Goregaon West, Mumbai, Maharashtra 400104",
      phone: "8433704106", email: "konnectpackersgoregaon@gmail.com", lat: 19.1631332, lng: 72.8461929, cid: "12104613813382542622" },
    { id: "andheri", name: "Andheri", label: "Branch",
      address: "A/12, Green Ville, Swami Samarth Nagar, Lokhandwala Complex, Andheri West, Mumbai, Maharashtra 400053",
      phone: "8779671701", email: "konnectpackersandheri@gmail.com", lat: 19.1422963, lng: 72.8235007, cid: "211140078073565774" },
    { id: "santacruz", name: "Santacruz", label: "Branch",
      address: "Shop No. 25, Modi Chawl, SV Road, Bajaj Wadi, Santacruz West, Mumbai, Maharashtra 400054",
      phone: "7775999942", email: "konnectpackerssantacruz@gmail.com", lat: 19.081076, lng: 72.8385646, cid: "7926962359527105983" },
    { id: "dadar", name: "Dadar", label: "Branch",
      address: "15/80, Mithwala Chawl, Dada Saheb Phalke Marg, Dadar East, Mumbai, Maharashtra 400014",
      phone: "9326433874", email: "konnectpackersdadar@gmail.com", lat: 19.0166, lng: 72.8455, cid: "17118891968242184788" }
  ],

  /**
   * Intercity routes: id + name of every "Mumbai to <city>" page. Shown in the footer.
   * Page content is in tools/routes-data.js; run the SEO build after changing either.
   */
  routes: [
    ["pune", "Pune"], ["bangalore", "Bangalore"], ["delhi", "Delhi"], ["hyderabad", "Hyderabad"], ["goa", "Goa"],
    ["ahmedabad", "Ahmedabad"], ["surat", "Surat"], ["vadodara", "Vadodara"], ["nashik", "Nashik"], ["nagpur", "Nagpur"],
    ["indore", "Indore"], ["jaipur", "Jaipur"], ["chennai", "Chennai"], ["kolkata", "Kolkata"], ["lucknow", "Lucknow"],
    ["kochi", "Kochi"], ["chandigarh", "Chandigarh"],
    // the first `footerRoutes` cities are shown in the footer; the rest are linked from the all-India page
    ["bhopal", "Bhopal"], ["patna", "Patna"], ["varanasi", "Varanasi"], ["aurangabad", "Aurangabad"], ["kolhapur", "Kolhapur"],
    ["rajkot", "Rajkot"], ["udaipur", "Udaipur"], ["raipur", "Raipur"], ["ranchi", "Ranchi"], ["bhubaneswar", "Bhubaneswar"],
    ["visakhapatnam", "Visakhapatnam"], ["coimbatore", "Coimbatore"], ["mysore", "Mysore"], ["mangalore", "Mangalore"],
    ["thiruvananthapuram", "Thiruvananthapuram"], ["dehradun", "Dehradun"], ["ludhiana", "Ludhiana"], ["jammu", "Jammu"], ["guwahati", "Guwahati"]
  ],
  footerRoutes: 17,

  /**
   * Quote form: posted to our own server function (api/quote.js), which emails
   * every enquiry to the head office inbox.
   */
  formEndpoint: "/api/quote",

  /** Google Analytics 4 measurement ID, e.g. "G-XXXXXXXXXX". Empty = no tracking script is loaded. */
  ga4Id: "",

  /** Head office WhatsApp: receives quote details + estimate from the contact form, whichever branch is chosen */
  leadWhatsapp: "917775999941"
};
