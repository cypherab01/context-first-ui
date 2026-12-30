/*
  Every word on the page, in English and Nepali.
  Flight numbers, clock times and prices keep 0-9 digits in both languages so they
  match the ticket, the payment app and the airport screens.
*/
(function () {
  function people(p, words, join) {
    var out = [];
    if (p.adults) out.push(words.adult(p.adults));
    if (p.children) out.push(words.child(p.children));
    if (p.infants) out.push(words.infant(p.infants));
    return out.join(join);
  }

  var en = {
    lang: "en",
    brand: "Udaan",
    pageTitle: function (a, b, d) { return a + " to " + b + ", " + d + " | Udaan"; },
    skip: "Skip to flights",
    to: "to",
    oneWay: "One way",
    people: function (p) {
      return people(p, {
        adult: function (n) { return n + (n === 1 ? " adult" : " adults"); },
        child: function (n) { return n + (n === 1 ? " child" : " children"); },
        infant: function (n) { return n + (n === 1 ? " baby" : " babies"); }
      }, ", ");
    },
    change: "Change",
    changeSearch: "Change search",

    from: "From", toLabel: "To", date: "Date",
    adults: "Adults", adultsHint: "12 years and over",
    children: "Children", childrenHint: "2 to 11 years",
    infants: "Babies", infantsHint: "Under 2 years, on your lap",
    less: "Fewer", more: "More",
    showFlights: "Show flights",
    cancelEdit: "Cancel",

    otherDates: "Cheapest ticket on other dates",
    noFlight: "None",
    sortLabel: "Show first",
    sort: { price: "Cheapest", time: "Shortest", early: "Earliest" },
    filter: "Filter", filters: "Filter flights", clear: "Clear all",
    directOnly: "Direct only",
    directOnlyLong: "Direct flights only",
    bag30: "30 kg bag or more",
    routeAndBag: "Flight and bag",
    parts: {
      night: ["Night", "8 pm to 4 am"], morning: ["Morning", "4 am to 12 noon"],
      day: ["Afternoon", "12 noon to 5 pm"], evening: ["Evening", "5 pm to 8 pm"]
    },
    airline: "Airline",
    fromPrice: function (p) { return "from " + p; },
    showN: function (n) { return n === 1 ? "Show 1 flight" : "Show " + n + " flights"; },
    count: function (n, total) {
      if (n === total) return n === 1 ? "1 flight." : n + " flights.";
      return n + " of " + total + " flights.";
    },
    clockNote: function (city, diff, behind) {
      return "All times are local. Clocks in " + city + " are " + diff + (behind ? " behind Nepal." : " ahead of Nepal.");
    },

    tagCheapest: "Lowest price",
    tagDirect: "Lowest price for a direct flight",
    tagShortest: "Shortest trip",
    leaves: "Leaves", arrives: "Arrives",
    direct: "Direct",
    stop: function (city) { return "1 stop, " + city; },
    waitLine: function (city, time, overnight) { return "Wait " + time + " in " + city + (overnight ? ", overnight" : ""); },
    nightLine: function (day, time) { return "Go to the airport the night before: " + day + ", by " + time + "."; },
    bagLine: function (kg, cabin) { return "<b>" + kg + " kg</b> bag + " + cabin + " kg hand bag"; },
    total: function (n) { return n === 1 ? "with all taxes" : "for " + n + " people, with taxes"; },
    choose: "Choose",
    chooseLabel: function (a, no, t, p) { return "Choose " + a + " " + no + ", leaves " + t + ", " + p; },

    noMatchTitle: "No flight matches these filters",
    noMatchText: function (n) { return n === 1 ? "There is 1 flight on this day without them." : "There are " + n + " flights on this day without them."; },
    noneTitle: function (a, b, d) { return "No flights from " + a + " to " + b + " on " + d; },
    noneText: "Try another date, or change the search.",

    yourFlight: "Your flight",
    send: "Send to family", sent: "Copied. Paste it in WhatsApp, Viber or Messenger.", sendFail: "Could not copy. Copy this page's link instead.",
    close: "Close",
    reachAirport: "Reach the airport",
    reachWhy: "3 hours before the flight, for check-in and immigration",
    flying: function (t) { return t + " in the air"; },
    localTime: function (city) { return city + " time"; },
    changePlane: function (t, city) { return "Wait " + t + " and change plane in " + city; },
    changePlaneHelp: function (city) { return "Stay inside the airport. Your checked bag goes straight to " + city + "."; },
    bags: "Bags",
    checkedBag: "Checked bag", checkedHint: "You hand it over at the counter",
    handBag: "Hand bag", handHint: "You carry it onto the plane",
    moreBag: function (kg) { return kg + " kg more"; }, moreHint: "Add it on the next page",
    each: "each",
    plans: "If plans change",
    changeDate: "Change the date", cancelTicket: "Cancel the ticket",
    fee: function (p) { return p + " fee"; }, free: "Free",
    noRefund: "No refund",
    plusFare: "Plus any difference in fare",
    price: "Price",
    fareFor: function (n, kind) { return "Ticket, " + n + " " + ({ adults: n === 1 ? "adult" : "adults", children: n === 1 ? "child" : "children", infants: n === 1 ? "baby" : "babies" })[kind]; },
    tax: "Taxes and airport fees",
    totalWord: "Total",
    check: "Check before you pay",
    checks: function (country) {
      return [
        ["Name", "The name on the ticket must match the passport, letter for letter. Buying for someone else? Use their name, not yours."],
        ["Passport", "It should be valid for at least 6 months after landing in " + country + "."],
        ["Visa", "Keep a printed copy of the " + country + " visa in the hand bag."],
        ["Labour permit", "Going for work? You need labour approval (shram swikriti) from the Department of Foreign Employment. Immigration checks it before you fly."]
      ];
    },
    goOn: "Continue",
    notConnected: "The next page is not connected yet.",
    callUs: function (n) { return "Need help? Call " + n; },
    sample: "Sample fares and times, for testing only.",

    weekday: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    wd: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    month: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    bs: { fagun: "Fagun", chait: "Chait" }, bsDigits: false,
    partOf: { night: "Night", morning: "Morning", day: "Afternoon", evening: "Evening" },
    rs: "Rs ",
    dur: function (h, m) { return (h ? h + " h" : "") + (h && m ? " " : "") + (m || !h ? m + " min" : ""); },
    durLong: function (h, m) { return h + " hours" + (m ? " " + m + " minutes" : ""); }
  };

  var ne = {
    lang: "ne",
    brand: "उडान",
    pageTitle: function (a, b, d) { return a + " – " + b + ", " + d + " | उडान"; },
    skip: "उडानको सूचीमा जानुहोस्",
    to: "देखि",
    oneWay: "एकतर्फी",
    people: function (p) {
      return people(p, {
        adult: function (n) { return n + " वयस्क"; },
        child: function (n) { return n + " बालबालिका"; },
        infant: function (n) { return n + " शिशु"; }
      }, ", ");
    },
    change: "बदल्नुहोस्",
    changeSearch: "खोज बदल्नुहोस्",

    from: "कहाँबाट", toLabel: "कहाँसम्म", date: "मिति",
    adults: "वयस्क", adultsHint: "12 वर्ष वा माथि",
    children: "बालबालिका", childrenHint: "2 देखि 11 वर्ष",
    infants: "शिशु", infantsHint: "2 वर्षभन्दा कम, काखमा",
    less: "घटाउनुहोस्", more: "थप्नुहोस्",
    showFlights: "उडान हेर्नुहोस्",
    cancelEdit: "रद्द",

    otherDates: "अरू दिनको सबैभन्दा सस्तो टिकट",
    noFlight: "छैन",
    sortLabel: "पहिले देखाउने",
    sort: { price: "सस्तो", time: "छोटो", early: "चाँडो" },
    filter: "फिल्टर", filters: "उडान फिल्टर गर्नुहोस्", clear: "सबै हटाउनुहोस्",
    directOnly: "सिधा उडान",
    directOnlyLong: "सिधा उडान मात्र",
    bag30: "30 केजी वा बढी सामान",
    routeAndBag: "उडान र सामान",
    parts: {
      night: ["राति", "20:00 – 04:00"], morning: ["बिहान", "04:00 – 12:00"],
      day: ["दिउँसो", "12:00 – 17:00"], evening: ["साँझ", "17:00 – 20:00"]
    },
    airline: "एयरलाइन्स",
    fromPrice: function (p) { return p + " देखि"; },
    showN: function (n) { return n + " उडान हेर्नुहोस्"; },
    count: function (n, total) { return n === total ? n + " उडान।" : total + " मध्ये " + n + " उडान।"; },
    clockNote: function (city, diff, behind) {
      return "सबै समय सम्बन्धित ठाउँको स्थानीय समय हो। " + city + "को घडी नेपालभन्दा " + diff + (behind ? " पछाडि छ।" : " अगाडि छ।");
    },

    tagCheapest: "सबैभन्दा सस्तो",
    tagDirect: "सिधा उडानमा सबैभन्दा सस्तो",
    tagShortest: "सबैभन्दा छोटो यात्रा",
    leaves: "उड्ने", arrives: "पुग्ने",
    direct: "सिधा",
    stop: function (city) { return city + "मा रोकिन्छ"; },
    waitLine: function (city, time, overnight) { return city + "मा " + (overnight ? "रातभर " : "") + time + " पर्खनुपर्छ"; },
    nightLine: function (day, time) { return "अघिल्लो राति नै एयरपोर्ट जानुहोस्: " + day + ", " + time + " सम्ममा।"; },
    bagLine: function (kg, cabin) { return "<b>" + kg + " केजी</b> सामान + " + cabin + " केजी हाते झोला"; },
    total: function (n) { return n === 1 ? "सबै कर सहित" : n + " जनाको, कर सहित"; },
    choose: "छान्नुहोस्",
    chooseLabel: function (a, no, t, p) { return a + " " + no + " छान्नुहोस्, " + t + " मा उड्छ, " + p; },

    noMatchTitle: "यो फिल्टरमा कुनै उडान भेटिएन",
    noMatchText: function (n) { return "फिल्टर हटाउँदा यो दिन " + n + " उडान छन्।"; },
    noneTitle: function (a, b, d) { return d + " मा " + a + "बाट " + b + " जाने उडान भेटिएन"; },
    noneText: "अर्को मिति हेर्नुहोस् वा खोज बदल्नुहोस्।",

    yourFlight: "तपाईंको उडान",
    send: "परिवारलाई पठाउनुहोस्", sent: "कपी भयो। WhatsApp, Viber वा Messenger मा पेस्ट गर्नुहोस्।", sendFail: "कपी भएन। यो पेजको लिंक कपी गर्नुहोस्।",
    close: "बन्द गर्नुहोस्",
    reachAirport: "एयरपोर्ट पुग्नुहोस्",
    reachWhy: "चेक-इन र अध्यागमनका लागि उडानभन्दा 3 घण्टा अगाडि",
    flying: function (t) { return t + " उडान"; },
    localTime: function (city) { return city + "को समय"; },
    changePlane: function (t, city) { return city + "मा " + t + " पर्खेर जहाज फेर्नुहोस्"; },
    changePlaneHelp: function (city) { return "एयरपोर्टभित्रै बस्नुहोस्। चेक-इन गरेको सामान सिधै " + city + " पुग्छ।"; },
    bags: "सामान",
    checkedBag: "चेक-इन सामान", checkedHint: "काउन्टरमा बुझाउने झोला",
    handBag: "हाते झोला", handHint: "जहाजभित्र आफैँ बोक्ने झोला",
    moreBag: function (kg) { return "थप " + kg + " केजी"; }, moreHint: "अर्को पेजमा थप्न मिल्छ",
    each: "प्रति व्यक्ति",
    plans: "योजना बदलियो भने",
    changeDate: "मिति सार्न", cancelTicket: "टिकट रद्द गर्न",
    fee: function (p) { return p + " शुल्क"; }, free: "निःशुल्क",
    noRefund: "पैसा फिर्ता हुँदैन",
    plusFare: "भाडा बढेको भए त्यो पनि तिर्नुपर्छ",
    price: "मूल्य",
    fareFor: function (n, kind) { return "टिकट, " + n + " " + ({ adults: "वयस्क", children: "बालबालिका", infants: "शिशु" })[kind]; },
    tax: "कर र एयरपोर्ट शुल्क",
    totalWord: "जम्मा",
    check: "पैसा तिर्नुअघि हेर्नुहोस्",
    checks: function (country) {
      return [
        ["नाम", "टिकटको नाम राहदानीसँग अक्षर-अक्षर मिल्नुपर्छ। अरू कसैका लागि किन्दै हुनुहुन्छ भने यात्रा गर्ने मान्छेकै नाम लेख्नुहोस्।"],
        ["राहदानी", country + " पुगेपछि कम्तीमा 6 महिना म्याद बाँकी हुनुपर्छ।"],
        ["भिसा", country + "को भिसा प्रिन्ट गरेर हाते झोलामा राख्नुहोस्।"],
        ["श्रम स्वीकृति", "कामका लागि जाँदै हुनुहुन्छ? वैदेशिक रोजगार विभागको श्रम स्वीकृति चाहिन्छ। उड्नुअघि अध्यागमनले जाँच्छ।"]
      ];
    },
    goOn: "अगाडि बढ्नुहोस्",
    notConnected: "अर्को पेज अझै जोडिएको छैन।",
    callUs: function (n) { return "सहयोग चाहिए फोन गर्नुहोस्: " + n; },
    sample: "यो नमुना भाडा र समय हो, परीक्षणका लागि मात्र।",

    weekday: ["आइतबार", "सोमबार", "मंगलबार", "बुधबार", "बिहीबार", "शुक्रबार", "शनिबार"],
    wd: ["आइत", "सोम", "मंगल", "बुध", "बिही", "शुक्र", "शनि"],
    month: ["जनवरी", "फेब्रुअरी", "मार्च", "अप्रिल", "मे", "जुन", "जुलाई", "अगस्ट", "सेप्टेम्बर", "अक्टोबर", "नोभेम्बर", "डिसेम्बर"],
    bs: { fagun: "फागुन", chait: "चैत" }, bsDigits: true,
    partOf: { night: "राति", morning: "बिहान", day: "दिउँसो", evening: "साँझ" },
    rs: "रु ",
    dur: function (h, m) { return (h ? h + " घण्टा" : "") + (h && m ? " " : "") + (m || !h ? m + " मिनेट" : ""); },
    durLong: function (h, m) { return h + " घण्टा" + (m ? " " + m + " मिनेट" : ""); }
  };

  window.UDAAN_STRINGS = { en: en, ne: ne };
})();
