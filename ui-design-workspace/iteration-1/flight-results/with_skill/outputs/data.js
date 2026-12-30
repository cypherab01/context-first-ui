/* Everything the page needs from outside. To go live, replace getFlights() with a call to your
   server that returns the same shape, set SAMPLE to false and fill in SITE. */

const SITE = {
  phone: null,      // TODO owner: number answered by a person, e.g. '+977 1 ...'
  hours: null,      // TODO owner: when it is answered
  licence: null,    // TODO owner: travel agency licence number
  nextPage: null,   // TODO: address of the passenger names page; ?flight=, date and adults are added
};

// TODO: sample flights. Airlines are real, but every time, flight number, price and rule below is made up.
const SAMPLE = true;

// Minutes ahead of UTC. None of these places changes its clock in summer.
const PLACES = {
  KTM: { tz: 345, en: 'Kathmandu', ne: 'काठमाडौं', airport: { en: 'Tribhuvan airport, Kathmandu', ne: 'त्रिभुवन विमानस्थल, काठमाडौं' } },
  BWA: { tz: 345, en: 'Bhairahawa', ne: 'भैरहवा', airport: { en: 'Gautam Buddha airport, Bhairahawa', ne: 'गौतम बुद्ध विमानस्थल, भैरहवा' } },
  PKR: { tz: 345, en: 'Pokhara', ne: 'पोखरा', airport: { en: 'Pokhara airport', ne: 'पोखरा विमानस्थल' } },
  DOH: { tz: 180, en: 'Doha', ne: 'दोहा', country: { en: 'Qatar', ne: 'कतार' }, airport: { en: 'Hamad airport, Doha', ne: 'हमाद विमानस्थल, दोहा' } },
  DXB: { tz: 240, en: 'Dubai', ne: 'दुबई', country: { en: 'the UAE', ne: 'यूएई' } },
  KUL: { tz: 480, en: 'Kuala Lumpur', ne: 'क्वालालम्पुर', country: { en: 'Malaysia', ne: 'मलेसिया' } },
  SHJ: { tz: 240, en: 'Sharjah', ne: 'सारजाह' },
  KWI: { tz: 180, en: 'Kuwait', ne: 'कुवेत' },
  MCT: { tz: 240, en: 'Muscat', ne: 'मस्कट' },
  AUH: { tz: 240, en: 'Abu Dhabi', ne: 'अबुधाबी' },
  DEL: { tz: 330, en: 'Delhi', ne: 'दिल्ली' },
};
const FROM = ['KTM', 'BWA', 'PKR'];
const TO = ['DOH', 'DXB', 'KUL'];

const TAXES = 5650;     // sample: airport charges and tax per person
const FEE = 500;        // sample: Udaan's own fee per person
const AIRPORT_EARLY = 180; // minutes before departure we ask people to arrive

/* dep: Nepal time. legs: minutes in the air. wait: minutes on the ground at `via`.
   price: total per adult including TAXES and FEE. change/refund: null means not possible. */
const FLIGHTS = [
  { id: 'qr1', airline: 'Qatar Airways', no: ['QR 647'], dep: '08:55', legs: [310], bag: 30, hand: 7, price: 52400, change: 4000, refund: 36000 },
  { id: 'h91', airline: 'Himalaya Airlines', no: ['H9 551'], dep: '17:30', legs: [315], bag: 30, hand: 7, price: 46900, change: 5000, refund: 27500 },
  { id: 'ra1', airline: 'Nepal Airlines', no: ['RA 239'], dep: '23:15', legs: [320], bag: 30, hand: 7, price: 47800, change: 3500, refund: 30000 },
  { id: 'qr2', airline: 'Qatar Airways', no: ['QR 651'], dep: '01:40', legs: [305], bag: 25, hand: 7, price: 49600, change: 6000, refund: null },
  { id: 'fz1', airline: 'flydubai', no: ['FZ 576', 'FZ 5'], dep: '10:20', legs: [285, 75], via: 'DXB', wait: 200, bag: 20, hand: 7, price: 41300, change: 6500, refund: null },
  { id: 'g91', airline: 'Air Arabia', no: ['G9 538', 'G9 131'], dep: '04:10', legs: [290, 75], via: 'SHJ', wait: 125, bag: 20, hand: 10, price: 43200, change: 6000, refund: null },
  { id: 'j91', airline: 'Jazeera Airways', no: ['J9 540', 'J9 131'], dep: '20:45', legs: [340, 85], via: 'KWI', wait: 575, bag: 20, hand: 7, price: 38700, change: null, refund: null },
  { id: 'ov1', airline: 'SalamAir', no: ['OV 338', 'OV 211'], dep: '21:55', legs: [275, 100], via: 'MCT', wait: 405, bag: 30, hand: 7, price: 40600, change: 6000, refund: null },
  { id: 'ai1', airline: 'Air India', no: ['AI 216', 'AI 971'], dep: '15:50', legs: [110, 255], via: 'DEL', wait: 180, bag: 30, hand: 7, price: 45800, change: 5000, refund: 21000 },
  { id: 'ey1', airline: 'Etihad Airways', no: ['EY 291', 'EY 397'], dep: '20:55', legs: [300, 70], via: 'AUH', wait: 150, bag: 30, hand: 7, price: 50900, change: 4500, refund: 32000 },
];

// Nearby days: price difference per adult against 14 March, and flights that do not run.
const DAYS = {
  '2027-03-11': { add: -900, off: ['ra1'] },
  '2027-03-12': { add: 600, off: ['j91'] },
  '2027-03-13': { add: 1800, off: ['h91', 'ai1'] },
  '2027-03-14': { add: 0, off: [] },
  '2027-03-15': { add: -2300, off: ['g91'] },
  '2027-03-16': { add: -1500, off: ['ra1', 'ov1'] },
  '2027-03-17': { add: 400, off: ['j91', 'h91'] },
};

/* Bikram Sambat dates. Only the two months around this page are here, checked against published
   calendars. TODO: load a full year table before other dates go live; outside it no Nepali date is shown. */
const BS_MONTHS = [
  { start: '2027-02-13', days: 30, year: 2083, en: 'Falgun', ne: 'फागुन' },
  { start: '2027-03-15', days: 30, year: 2083, en: 'Chaitra', ne: 'चैत' },
];

/* ?show= lets you look at states that sample data does not reach:
   loading, error, partial, changed, soldout. See DESIGN.md. */
const SHOW = new URLSearchParams(location.search).get('show');

function flightsOn(from, to, date) {
  const d = DAYS[date];
  if (from !== 'KTM' || to !== 'DOH' || !d) return [];
  return FLIGHTS.filter((f) => !d.off.includes(f.id)).map((f) => ({ ...f, from, to, date, price: f.price + d.add }));
}

async function getFlights({ from, to, date }, retry) {
  if (SHOW === 'loading') return new Promise(() => {});
  if (SHOW === 'error' && !retry) throw new Error('sample failure');
  let flights = flightsOn(from, to, date), silent = [];
  if (SHOW === 'partial' && !retry) { silent = ['Himalaya Airlines']; flights = flights.filter((f) => !silent.includes(f.airline)); }
  const days = Object.keys(DAYS).map((d) => {
    return { date: d, offers: flightsOn(from, to, d).map(({ price, bag, dep }) => ({ price, bag, dep })) };
  });
  return { flights, silent, days };
}

// Asked again when someone chooses a flight, because fares move between search and choice.
async function checkFlight(flight) {
  if (SHOW === 'soldout') return { ok: false };
  return { ok: true, price: SHOW === 'changed' ? flight.price + 1300 : flight.price };
}
