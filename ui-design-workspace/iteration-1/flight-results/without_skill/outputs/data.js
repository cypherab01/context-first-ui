/*
  Sample data for the results page.

  EVERYTHING HERE IS MADE UP except airport names, time zones and the calendar:
  flight numbers, times, fares, bag limits and fees are placeholders. Replace
  this object with your fare API's response before launch and set sample: false.

  Times: each flight has one departure time (local) plus minutes in the air and
  minutes on the ground. The page works out every arrival time from those and the
  time zones, so the times on screen can never disagree with each other.
*/
window.UDAAN_DATA = {
  sample: true, // shows a "sample fares" line at the bottom of the page

  config: {
    nextStepUrl: "",  // e.g. "/traveller". Gets ?flight=&date=&adults=&children=&infants= added
    supportPhone: ""  // e.g. "+977 1 XXXXXXX". Shows a "Call us" link when filled in
  },

  search: { from: "KTM", to: "DOH", date: "2027-03-14", adults: 1, children: 0, infants: 0 },

  // tz is minutes ahead of UTC
  airports: {
    KTM: { tz: 345, city: { en: "Kathmandu", ne: "काठमाडौँ" }, name: { en: "Tribhuvan International Airport", ne: "त्रिभुवन अन्तर्राष्ट्रिय विमानस्थल" } },
    PKR: { tz: 345, city: { en: "Pokhara", ne: "पोखरा" }, name: { en: "Pokhara International Airport", ne: "पोखरा अन्तर्राष्ट्रिय विमानस्थल" } },
    BWA: { tz: 345, city: { en: "Bhairahawa", ne: "भैरहवा" }, name: { en: "Gautam Buddha International Airport", ne: "गौतम बुद्ध अन्तर्राष्ट्रिय विमानस्थल" } },
    DOH: { tz: 180, city: { en: "Doha", ne: "दोहा" }, country: { en: "Qatar", ne: "कतार" }, name: { en: "Hamad International Airport", ne: "हमाद अन्तर्राष्ट्रिय विमानस्थल" } },
    DXB: { tz: 240, city: { en: "Dubai", ne: "दुबई" }, country: { en: "UAE", ne: "यूएई" }, name: { en: "Dubai International Airport", ne: "दुबई अन्तर्राष्ट्रिय विमानस्थल" } },
    KUL: { tz: 480, city: { en: "Kuala Lumpur", ne: "क्वालालम्पुर" }, country: { en: "Malaysia", ne: "मलेसिया" }, name: { en: "Kuala Lumpur International Airport", ne: "क्वालालम्पुर अन्तर्राष्ट्रिय विमानस्थल" } },
    AUH: { tz: 240, city: { en: "Abu Dhabi", ne: "अबु धाबी" }, country: { en: "UAE", ne: "यूएई" }, name: { en: "Zayed International Airport", ne: "जायद अन्तर्राष्ट्रिय विमानस्थल" } },
    RUH: { tz: 180, city: { en: "Riyadh", ne: "रियाद" }, country: { en: "Saudi Arabia", ne: "साउदी अरब" }, name: { en: "King Khalid International Airport", ne: "किङ खालिद अन्तर्राष्ट्रिय विमानस्थल" } },
    KWI: { tz: 180, city: { en: "Kuwait City", ne: "कुवेत सिटी" }, country: { en: "Kuwait", ne: "कुवेत" }, name: { en: "Kuwait International Airport", ne: "कुवेत अन्तर्राष्ट्रिय विमानस्थल" } },
    SHJ: { tz: 240, city: { en: "Sharjah", ne: "शारजाह" }, name: { en: "Sharjah International Airport", ne: "शारजाह अन्तर्राष्ट्रिय विमानस्थल" } },
    BAH: { tz: 180, city: { en: "Bahrain", ne: "बहराइन" }, name: { en: "Bahrain International Airport", ne: "बहराइन अन्तर्राष्ट्रिय विमानस्थल" } }
  },
  fromList: ["KTM", "PKR", "BWA"],
  toList: ["DOH", "DXB", "KUL", "AUH", "RUH", "KWI"],

  airlines: {
    QR: "Qatar Airways",
    RA: "Nepal Airlines",
    H9: "Himalaya Airlines",
    FZ: "flydubai",
    G9: "Air Arabia",
    GF: "Gulf Air"
  },

  /*
    days:   weekdays the flight runs, 0 = Sunday
    fare:   rupees for one adult. Children pay childShare of base, infants infantShare
    bags:   kilos included; more = price for extra kilos bought with the ticket
    change: fee in rupees to move the date. cancel: fee in rupees, null = no refund
  */
  childShare: 0.75,
  infantShare: 0.1,
  dayFareChange: [0, -1200, -2600, -1800, 900, 2200, 1500], // Sunday to Saturday

  flights: [
    { id: "G9535", airline: "G9", from: "KTM", to: "DOH", leaves: "21:50", days: [0, 2, 4, 5],
      legs: [{ no: "G9 535", to: "SHJ", mins: 285, wait: 445 }, { no: "G9 131", to: "DOH", mins: 70 }],
      fare: { base: 23600, tax: 8300 }, bags: { checked: 20, cabin: 10, more: { kg: 10, price: 6500 } }, change: 9000, cancel: null },
    { id: "FZ576", airline: "FZ", from: "KTM", to: "DOH", leaves: "10:20", days: [0, 1, 2, 3, 4, 5, 6],
      legs: [{ no: "FZ 576", to: "DXB", mins: 280, wait: 190 }, { no: "FZ 003", to: "DOH", mins: 75 }],
      fare: { base: 27100, tax: 9300 }, bags: { checked: 20, cabin: 7, more: { kg: 10, price: 5800 } }, change: 8000, cancel: null },
    { id: "H9561", airline: "H9", from: "KTM", to: "DOH", leaves: "17:30", days: [0, 1, 3, 5, 6],
      legs: [{ no: "H9 561", to: "DOH", mins: 300 }],
      fare: { base: 29900, tax: 8600 }, bags: { checked: 30, cabin: 7, more: { kg: 10, price: 5000 } }, change: 5000, cancel: 12000 },
    { id: "RA239", airline: "RA", from: "KTM", to: "DOH", leaves: "22:45", days: [0, 2, 4, 6],
      legs: [{ no: "RA 239", to: "DOH", mins: 295 }],
      fare: { base: 31200, tax: 8400 }, bags: { checked: 30, cabin: 7, more: { kg: 10, price: 5000 } }, change: 4000, cancel: 10000 },
    { id: "GF161", airline: "GF", from: "KTM", to: "DOH", leaves: "13:10", days: [0, 1, 3, 4, 6],
      legs: [{ no: "GF 161", to: "BAH", mins: 310, wait: 125 }, { no: "GF 526", to: "DOH", mins: 50 }],
      fare: { base: 32300, tax: 9500 }, bags: { checked: 30, cabin: 6, more: { kg: 10, price: 7200 } }, change: 7000, cancel: 15000 },
    { id: "QR653", airline: "QR", from: "KTM", to: "DOH", leaves: "02:20", days: [0, 1, 2, 3, 4, 5, 6],
      legs: [{ no: "QR 653", to: "DOH", mins: 305 }],
      fare: { base: 38100, tax: 9200 }, bags: { checked: 25, cabin: 7, more: { kg: 5, price: 5500 } }, change: 6500, cancel: 14000 },
    { id: "QR647", airline: "QR", from: "KTM", to: "DOH", leaves: "10:05", days: [0, 1, 2, 3, 4, 5, 6],
      legs: [{ no: "QR 647", to: "DOH", mins: 305 }],
      fare: { base: 43400, tax: 9200 }, bags: { checked: 30, cabin: 7, more: { kg: 5, price: 5500 } }, change: 6500, cancel: 14000 },
    { id: "QR649", airline: "QR", from: "KTM", to: "DOH", leaves: "20:40", days: [0, 1, 2, 3, 4, 5, 6],
      legs: [{ no: "QR 649", to: "DOH", mins: 305 }],
      fare: { base: 45900, tax: 9200 }, bags: { checked: 35, cabin: 7, more: { kg: 5, price: 5500 } }, change: 0, cancel: 9000 }
  ]
};
