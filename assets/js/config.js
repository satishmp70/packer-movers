/**
 * Site configuration — single source of truth for business details.
 * Content taken from konnectpackers.com. Edit here and every page
 * (header, footer, branches list, 3D map) updates automatically.
 */
window.KM = window.KM || {};

KM.config = {
  brand: "Konnect Packers And Movers",
  tagline: "Moving Company in Mumbai, Thane, Navi Mumbai",
  logo: "assets/images/logo.png",
  phone: "+91 87796 71701",
  phoneHref: "tel:+918779671701",
  whatsapp: "917775999941",
  email: "info@konnectpackers.com",
  website: "www.konnectpackers.com",
  hours: "Office Hours: 24 Hours",
  address: "Shop No.2, Tulsi CHS, Near Central Bank, Agashi Road, Virar West, Vasai-Virar, Maharashtra 401303",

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
  // Each branch: whatsapp = number that receives quote enquiries.
  // Set whatsapp: "" if a branch has no WhatsApp → its enquiries go to head office (leadWhatsapp).
  branches: [
    { id: "virar", name: "Virar", label: "Head Office", head: true,
      address: "Shop No.2, Tulsi CHS, Near Central Bank, Agashi Road, Virar West, Vasai-Virar, Virar, Maharashtra 401303",
      phone: "7775999943", whatsapp: "7775999941", email: "konnectpackersvirar@gmail.com", lat: 19.4508057, lng: 72.8069571, cid: "4848618120113097176" },
    { id: "nalasopara", name: "Nalasopara", label: "Branch",
      address: "Shop No.2, Building No.133, Sriprastha Complex, 2nd Road, Nalasopara West, Vasai-Virar, Maharashtra 401203",
      phone: "8433704019", whatsapp: "8433704019", email: "konnectpackersnalasopara@gmail.com", lat: 19.424073, lng: 72.8263133, cid: "1630049647955643555" },
    { id: "dahisar", name: "Dahisar", label: "Branch",
      address: "1001, Magnum Heights, LT Road, Dahisar West, Mumbai, Maharashtra 400068",
      phone: "8976690141", whatsapp: "8976690141", email: "konnectpackers11@gmail.com", lat: 19.2259785, lng: 72.8249131, cid: "8945340844795385003" },
    { id: "malad", name: "Malad", label: "Branch",
      address: "Shop No.B/18, Aaradhya Society, Tanaji Nagar, Kurar Village, Malad East, Mumbai, Maharashtra 400097",
      phone: "7208785760", whatsapp: "7208785760", email: "konnectpackersglobal@gmail.com", lat: 19.1905848, lng: 72.8627703, cid: "3442104330207274750" },
    { id: "goregaon", name: "Goregaon", label: "Branch",
      address: "Shop No.32, Ashok Raj Building, Swami Vivekananda Rd, Jawahar Nagar, Goregaon West, Mumbai, Maharashtra 400104",
      phone: "8433704106", whatsapp: "8433704106", email: "konnectpackersgoregaon@gmail.com", lat: 19.1631332, lng: 72.8461929, cid: "12104613813382542622" },
    { id: "andheri", name: "Andheri", label: "Branch",
      address: "A/12, Green Ville, Swami Samarth Nagar, Lokhandwala Complex, Andheri West, Mumbai, Maharashtra 400053",
      phone: "8779671701", whatsapp: "8779671701", email: "konnectpackersandheri@gmail.com", lat: 19.1422963, lng: 72.8235007, cid: "211140078073565774" },
    { id: "santacruz", name: "Santacruz", label: "Branch",
      address: "Shop No. 25, Modi Chawl, SV Road, Bajaj Wadi, Santacruz West, Mumbai, Maharashtra 400054",
      phone: "7775999942", whatsapp: "7775999942", email: "konnectpackerssantacruz@gmail.com", lat: 19.081076, lng: 72.8385646, cid: "7926962359527105983" },
    { id: "dadar", name: "Dadar", label: "Branch",
      address: "15/80, Mithwala Chawl, Dada Saheb Phalke Marg, Dadar East, Mumbai, Maharashtra 400014",
      phone: "9326433874", whatsapp: "9326433874", email: "konnectpackersdadar@gmail.com", lat: 19.0166, lng: 72.8455, cid: "17118891968242184788" }
  ],

  /**
   * Quote form: posted to our own server function (api/quote.js), which picks
   * the branch inbox. Branch emails live server-side only, never in this file.
   */
  formEndpoint: "/api/quote",

  /** Google Analytics 4 measurement ID, e.g. "G-XXXXXXXXXX". Empty = no tracking script is loaded. */
  ga4Id: "",

  /** WhatsApp number that receives quote details + estimate from the contact form */
  leadWhatsapp: "917775999941"
};
