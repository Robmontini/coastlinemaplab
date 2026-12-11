/* ============================================================
   COASTLINE MAP LABS — SITE SETTINGS
   This is the only file you need to edit to start selling.
   Paste links between the quotes. Leave a link empty ("") and
   that button sends people to your Contact page instead.
   ============================================================ */
window.CML_CONFIG = {
  // Your business email (set up free forwarding at your domain registrar)
  email: "robmontini5@gmail.com",

  // Optional: a Formspree (formspree.io) endpoint so the contact form
  // emails you directly, e.g. "https://formspree.io/f/abcd1234"
  formEndpoint: "",

  // Stripe Payment Links (or Gumroad / Etsy / Fiverr links) for each item
  buy: {
    "soil-snapshot": "",
    "soil-buyer-report": "https://stan.store/rm2332/p/land-buyer-report-",
    "soil-custom": "",
    "custom-trail-map": "",
    "custom-map": "",
    "web-map": "",
    "thematic-map": "",
    "tutoring": "https://stan.store/rm2332/p/qgis-oneonone-with-rob-montini",
    "trail-map-pdf": "",
    "qgis-style-pack": "",
    "qgis-course": "",
    "wall-print": ""
  },

  // Affiliate links. Until you paste your own, buttons go to the
  // official site (no commission). Replace with your affiliate URLs.
  affiliate: {
    "qgis": "https://qgis.org",
    "qfield": "https://qfield.org",
    "arcgis-personal": "https://www.esri.com/en-us/arcgis/products/arcgis-for-personal-use/buy",
    "felt": "https://felt.com",
    "canva": "https://www.canva.com",
    "garmin-gps": "https://www.amazon.com/s?k=Garmin+GPSMAP+handheld+GPS&tag=coastlinemapl-20",
    "dji-drone": "https://www.amazon.com/s?k=DJI+Mini+drone&tag=coastlinemapl-20",
    "wacom": "https://www.amazon.com/s?k=Wacom+drawing+tablet&tag=coastlinemapl-20",
    "gis-laptop": "https://www.amazon.com/s?k=laptop+32GB+RAM+dedicated+graphics&tag=coastlinemapl-20",
    "book-bolstad": "https://www.amazon.com/s?k=GIS+Fundamentals+Bolstad&tag=coastlinemapl-20",
    "book-brewer": "https://www.amazon.com/s?k=Designing+Better+Maps+Brewer&tag=coastlinemapl-20",

    // ---- TRAIL GEAR page (trail-gear.html) ----
    // Every Amazon link ends with &tag=coastlinemapl-20 (your Associates Store ID).
    // That tag is how Amazon knows the sale came from you. Never remove it.
    // To link one exact product instead of a search, open it on Amazon, use the
    // SiteStripe bar > Get Link > Text, and paste that link here.
    "amz-compass": "https://www.amazon.com/s?k=Suunto+A-10+compass&tag=coastlinemapl-20",
    "amz-etrex-se": "https://www.amazon.com/s?k=Garmin+eTrex+SE&tag=coastlinemapl-20",
    "amz-etrex-32x": "https://www.amazon.com/s?k=Garmin+eTrex+32x&tag=coastlinemapl-20",
    "amz-gpsmap-65s": "https://www.amazon.com/s?k=Garmin+GPSMAP+65s&tag=coastlinemapl-20",
    "amz-instinct": "https://www.amazon.com/s?k=Garmin+Instinct+2&tag=coastlinemapl-20",
    "amz-mapcase": "https://www.amazon.com/s?k=waterproof+map+case+hiking&tag=coastlinemapl-20",
    "amz-riteinrain": "https://www.amazon.com/s?k=Rite+in+the+Rain+all+weather+notebook&tag=coastlinemapl-20",
    "amz-inreach": "https://www.amazon.com/s?k=Garmin+inReach+Mini+2&tag=coastlinemapl-20",
    "amz-inreach-messenger": "https://www.amazon.com/s?k=Garmin+inReach+Messenger&tag=coastlinemapl-20",
    "amz-zoleo": "https://www.amazon.com/s?k=ZOLEO+satellite+communicator&tag=coastlinemapl-20",
    "amz-plb": "https://www.amazon.com/s?k=ACR+ResQLink+personal+locator+beacon&tag=coastlinemapl-20",
    "amz-weather-radio": "https://www.amazon.com/s?k=Midland+ER310+emergency+weather+radio&tag=coastlinemapl-20",
    "amz-walkie": "https://www.amazon.com/s?k=Motorola+Talkabout+two+way+radios&tag=coastlinemapl-20",
    "amz-powerbank": "https://www.amazon.com/s?k=Anker+portable+power+bank&tag=coastlinemapl-20",
    "amz-solar": "https://www.amazon.com/s?k=foldable+solar+charger+panel+hiking&tag=coastlinemapl-20",
    "amz-eneloop": "https://www.amazon.com/s?k=Panasonic+eneloop+AA+rechargeable+batteries&tag=coastlinemapl-20",
    "amz-headlamp": "https://www.amazon.com/s?k=rechargeable+motion+sensor+headlamp+2+pack&tag=coastlinemapl-20",
    "amz-handwarmers": "https://www.amazon.com/s?k=rechargeable+hand+warmers+2+pack&tag=coastlinemapl-20",
    "amz-rainjacket": "https://www.amazon.com/s?k=packable+rain+jacket+hiking&tag=coastlinemapl-20",
    "amz-socks": "https://www.amazon.com/s?k=merino+wool+hiking+socks&tag=coastlinemapl-20",
    "amz-lifestraw": "https://www.amazon.com/s?k=LifeStraw+Personal+Water+Filter&tag=coastlinemapl-20",
    "amz-sawyer": "https://www.amazon.com/s?k=Sawyer+Mini+water+filter&tag=coastlinemapl-20",
    "amz-bladder": "https://www.amazon.com/s?k=hydration+bladder+3+liter&tag=coastlinemapl-20",
    "amz-firstaid": "https://www.amazon.com/s?k=compact+waterproof+first+aid+kit+hiking&tag=coastlinemapl-20",
    "amz-bivvy": "https://www.amazon.com/s?k=emergency+bivvy+sack+space+blanket&tag=coastlinemapl-20",
    "amz-whistle": "https://www.amazon.com/s?k=emergency+survival+whistle&tag=coastlinemapl-20",
    "amz-bearbells": "https://www.amazon.com/s?k=bear+bells+hiking&tag=coastlinemapl-20",
    "amz-poles": "https://www.amazon.com/s?k=collapsible+trekking+poles+cork+grip&tag=coastlinemapl-20",
    "amz-daypack": "https://www.amazon.com/s?k=Osprey+hiking+daypack&tag=coastlinemapl-20",
    "amz-binoculars": "https://www.amazon.com/s?k=Bushnell+8x42+binoculars&tag=coastlinemapl-20",
    "amz-phonemount": "https://www.amazon.com/s?k=backpack+shoulder+strap+phone+holder&tag=coastlinemapl-20"
  }
};
