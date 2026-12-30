/* Sample data. Replace searchFlights() and recheckFlight() with calls to the flight feed;
   the rest of the page only knows the shapes returned here. */

const DEFAULT_LANG = 'en';      // set to 'ne' once a native speaker has read strings.js
const HELP_PHONE = '';          // CHECK: Udaan's number, e.g. '+977 1 ...'. Shows in header and footer when set.
const LICENCE = '';             // CHECK: travel agency licence number. Shows in footer when set.
const UDAAN_FEE = 500;          // CHECK: per ticket, rupees
const AIRPORT_HOURS = 3;        // CHECK: hours before departure to be at the airport
const FIRST_DAY = '2027-03-14';

/* minutes ahead of UTC */
const ZONES = { KTM: 345, DOH: 180, DXB: 240, SHJ: 240, DEL: 330, BAH: 180 };

/* CHECK: every value below is an example, including flight numbers.
   dep / arr: local time, +n = days after the search date. days: 0 = Sunday.
   bag: kilos in the ticket. more: rupees to reach 30 or 40 kg.
   change: fee to move the date. cancel: fee kept, null = no money back. */
const SAMPLE = [
  { id: 'h9-0130', airline: 'Himalaya Airlines', days: [0, 2, 4, 6],
    legs: [{ no: 'H9 561', from: 'KTM', to: 'DOH', dep: '01:30', arr: '03:50' }],
    fare: 37900, tax: 6400, bag: 20, cabin: 7, more: { 30: 3500, 40: 7000 }, change: 6000, cancel: null },
  { id: 'ra-2300', airline: 'Nepal Airlines', days: [0, 1, 3, 5],
    legs: [{ no: 'RA 239', from: 'KTM', to: 'DOH', dep: '23:00', arr: '01:50+1' }],
    fare: 39400, tax: 6400, bag: 30, cabin: 7, more: { 40: 4000 }, change: 4000, cancel: 10000 },
  { id: 'qr-1800', airline: 'Qatar Airways', days: [0, 1, 2, 3, 4, 5, 6],
    legs: [{ no: 'QR 647', from: 'KTM', to: 'DOH', dep: '18:00', arr: '20:20' }],
    fare: 45100, tax: 7300, bag: 25, cabin: 7, more: { 30: 4500, 40: 11000 }, change: 9000, cancel: 18000 },
  { id: 'qr-1005', airline: 'Qatar Airways', days: [0, 1, 2, 3, 4, 5, 6],
    legs: [{ no: 'QR 653', from: 'KTM', to: 'DOH', dep: '10:05', arr: '12:25' }],
    fare: 46800, tax: 7300, bag: 25, cabin: 7, more: { 30: 4500, 40: 11000 }, change: 9000, cancel: 18000 },
  { id: '6e-1410', airline: 'IndiGo', days: [0, 1, 2, 3, 4, 5, 6],
    legs: [{ no: '6E 1152', from: 'KTM', to: 'DEL', dep: '14:10', arr: '15:50' },
           { no: '6E 1307', from: 'DEL', to: 'DOH', dep: '19:55', arr: '21:40' }],
    fare: 32700, tax: 6600, bag: 20, cabin: 7, more: { 30: 4200, 40: 8400 }, change: 7500, cancel: null },
  { id: 'g9-1620', airline: 'Air Arabia', days: [0, 1, 3, 4, 5, 6],
    legs: [{ no: 'G9 538', from: 'KTM', to: 'SHJ', dep: '16:20', arr: '19:20' },
           { no: 'G9 134', from: 'SHJ', to: 'DOH', dep: '05:15+1', arr: '05:25+1' }],
    fare: 35200, tax: 6200, bag: 20, cabin: 7, more: { 30: 3000, 40: 6000 }, change: 5500, cancel: null },
  { id: 'fz-0920', airline: 'flydubai', days: [0, 1, 2, 3, 4, 5, 6],
    legs: [{ no: 'FZ 576', from: 'KTM', to: 'DXB', dep: '09:20', arr: '12:15' },
           { no: 'FZ 005', from: 'DXB', to: 'DOH', dep: '15:25', arr: '15:35' }],
    fare: 42500, tax: 6600, bag: 20, cabin: 7, more: { 30: 3800, 40: 7600 }, change: 8000, cancel: 16000 },
  { id: 'gf-1215', airline: 'Gulf Air', days: [0, 2, 4, 5],
    legs: [{ no: 'GF 381', from: 'KTM', to: 'BAH', dep: '12:15', arr: '14:50' },
           { no: 'GF 528', from: 'BAH', to: 'DOH', dep: '16:35', arr: '17:30' }],
    fare: 43900, tax: 6900, bag: 30, cabin: 7, more: { 40: 5000 }, change: 7000, cancel: 14000 },
];

/* Example price difference by weekday, Sunday first */
const WEEKDAY_SHIFT = [0, -1500, -2200, -1800, 900, 2600, 1200];

/* Example: Bikram Sambat months around the search date (first day, name). Use a calendar library for all dates. */
const BS_MONTHS = [['2027-02-13', 'falgun', 30], ['2027-03-15', 'chaitra', 30]];

const DEMO = new URLSearchParams(location.search).get('demo');
/* index.html?demo=loading | error | partial | offline | priceup | soldout   shows states that sample data cannot reach */

const dayNo = (iso) => Date.parse(iso + 'T00:00:00Z') / 864e5;
const addDays = (iso, n) => new Date((dayNo(iso) + n) * 864e5).toISOString().slice(0, 10);
const weekday = (iso) => new Date(iso + 'T00:00:00Z').getUTCDay();

/* All flights for one search. Resolves to { flights, missing: [airlines that did not answer] }. */
async function searchFlights({ to, date }) {
  if (DEMO === 'loading') return new Promise(() => {});
  if (DEMO === 'error') throw new Error('demo');
  const missing = DEMO === 'partial' ? ['Himalaya Airlines'] : [];
  const flights = to !== 'DOH' ? [] : SAMPLE
    .filter((f) => f.days.includes(weekday(date)) && !missing.includes(f.airline))
    .map((f) => ({ ...f, fare: f.fare + WEEKDAY_SHIFT[weekday(date)] }));
  return { flights, missing };
}

/* Asked once more when somebody chooses a flight. Resolves to { ok, soldOut, flight }. */
async function recheckFlight(flight) {
  if (!navigator.onLine || DEMO === 'offline') throw new Error('offline');
  if (DEMO === 'soldout') return { ok: false, soldOut: true };
  if (DEMO === 'priceup' && !flight.rechecked) return { ok: false, flight: { ...flight, fare: flight.fare + 2300, rechecked: true } };
  return { ok: true };
}
