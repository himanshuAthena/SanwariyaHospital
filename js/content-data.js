/*
  CONTENT DATA
  ------------
  Edit the arrays below to update the website's content — no HTML/CSS editing needed.
  Add a new object to any array to add a new card. Remove one to remove a card.
  Everything on the page that repeats (services, facilities, gallery, highlights)
  is generated from this file by js/script.js.
*/

const HOSPITAL_INFO = {
  nameHi: "श्री सांवरिया हॉस्पिटल",
  nameEn: "Shree Sanwariya Hospital",
  tagline: "आप के स्वास्थ्य का, हमारा संकल्प",
  taglineEn: "Your health, our commitment",
  phones: ["+91 9001734222", "+91 8107115725"],
  whatsappNumber: "919001734222", // used for wa.me links — no country code symbols
  email: "info@shreesanwariyahospital.com", // placeholder — update with the hospital's real email
  addressHi: "श्री सांवरिया हॉस्पिटल, भीनमाल रोड, बागरा, जिला-जालोर, राजस्थान - 343025",
  addressEn: "Shri Sanwariya Hospital, Bhinmal Road, Bagra, Dist. Jalore, Rajasthan - 343025",
  mapQuery: "Shri Sanwariya Hospital, Bhinmal Road, Bagra, Jalore, Rajasthan 343025",
};

// Each service shown in the "Our Services" grid
const SERVICES = [
  {
    icon: "stethoscope",
    title: "OPD & General Medicine",
    titleHi: "OPD एवं सामान्य चिकित्सा",
    desc: "Daily outpatient consultations for general health concerns and routine check-ups.",
  },
  {
    icon: "bed",
    title: "Indoor Patient Department (IPD)",
    titleHi: "भर्ती सुविधा (IPD)",
    desc: "Comfortable admission and in-patient care with round-the-clock monitoring.",
  },
  {
    icon: "flask",
    title: "Pathology Lab",
    titleHi: "पैथोलॉजी लैब",
    desc: "On-site diagnostic testing with modern analyzers for fast, accurate reports.",
  },
  {
    icon: "pulse",
    title: "ECG Investigations",
    titleHi: "ECG जांचें",
    desc: "Electrocardiogram testing for heart health screening and monitoring.",
  },
  {
    icon: "home-heart",
    title: "Home Care / Nursing Care",
    titleHi: "होम केयर / नर्सिंग केयर",
    desc: "Qualified nursing support and care available at the patient's home.",
  },
  {
    icon: "doctor",
    title: "Specialist Doctor Visits",
    titleHi: "स्पेशल डॉक्टर की विजिटिंग",
    desc: "Visiting specialists available for consultations on scheduled days.",
  },
  {
    icon: "pill",
    title: "Pharmacy",
    titleHi: "फार्मेसी",
    desc: "In-house pharmacy stocked with prescribed medicines, open with the hospital.",
  },
  {
    icon: "nutrition",
    title: "Dietician & Nutrition",
    titleHi: "डाइटिशियन एवं न्यूट्रिशन सुविधा",
    desc: "Personalised diet planning and nutrition guidance for patients.",
  },
  {
    icon: "emergency",
    title: "24x7 Emergency Services",
    titleHi: "24x7 आपातकालीन सेवा",
    desc: "Emergency care available around the clock, every day of the year.",
  },
  {
    icon: "ambulance",
    title: "Ambulance Facility",
    titleHi: "एम्बुलेंस सुविधा उपलब्ध",
    desc: "Ambulance service on call for emergencies and patient transport.",
  },
];

// Equipment / facilities shown with photos
const FACILITIES = [
  {
    image: "assets/images/equip-hematology.jpg",
    title: "Hematology Analyzer",
    desc: "Automated blood-count analysis for fast, precise lab results.",
  },
  {
    image: "assets/images/equip-monitor.jpg",
    title: "ECG / Patient Monitor",
    desc: "Continuous vitals monitoring for admitted and emergency patients.",
  },
  {
    image: "assets/images/equip-biochemistry.jpg",
    title: "Biochemistry Analyzer",
    desc: "In-house biochemistry testing for quicker diagnosis and treatment.",
  },
  {
    image: "assets/images/ambulance.jpg",
    title: "24x7 Ambulance",
    desc: "Dedicated ambulance on standby for emergencies and transfers.",
  },
];

// Short highlight strip under the hero
const HIGHLIGHTS = [
  { icon: "emergency", label: "24x7 Emergency" },
  { icon: "ambulance", label: "Ambulance Facility" },
  { icon: "bed", label: "IPD / Admission" },
  { icon: "flask", label: "Pathology Lab" },
  { icon: "pill", label: "Pharmacy" },
];

// Gallery images — add more objects here as new photos become available
const GALLERY = [
  { image: "assets/images/hospital-building.jpg", caption: "Hospital Building" },
  { image: "assets/images/equip-hematology.jpg", caption: "Pathology Lab Equipment" },
  { image: "assets/images/equip-monitor.jpg", caption: "Patient Monitoring" },
  { image: "assets/images/equip-biochemistry.jpg", caption: "Biochemistry Analyzer" },
  { image: "assets/images/ambulance.jpg", caption: "24x7 Ambulance" },
];

// "Why choose us" points
const WHY_US = [
  { icon: "check", title: "24x7 Emergency & Ambulance", desc: "Help is available any time, day or night." },
  { icon: "check", title: "In-house Diagnostics", desc: "Pathology lab and ECG on site — no running between labs." },
  { icon: "check", title: "Visiting Specialists", desc: "Access to specialist doctors on scheduled visiting days." },
  { icon: "check", title: "Home & Nursing Care", desc: "Qualified care extended beyond the hospital, at home." },
];
