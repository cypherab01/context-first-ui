/* SAMPLE DATA. Replace searchFlights() with the real search.
   CHECK: every airline schedule, flight number, fare, fee, bag weight and change rule below is invented for the design.
   Times are minutes after midnight in Kathmandu; everything else is worked out from them, so clocks can never disagree. */

const ZONES = { KTM: 345, DOH: 180, SHJ: 240, DXB: 240, DEL: 330, KWI: 180 };   // minutes ahead of UTC

const AIRLINES = {
  RA: { en: 'Nepal Airlines', ne: 'नेपाल एयरलाइन्स' },
  H9: { en: 'Himalaya Airlines', ne: 'हिमालय एयरलाइन्स' },
  QR: { en: 'Qatar Airways', ne: 'कतार एयरवेज' },
  G9: { en: 'Air Arabia', ne: 'एयर अरेबिया' },
  FZ: { en: 'flydubai', ne: 'फ्लाईदुबई' },
  AI: { en: 'Air India', ne: 'एयर इन्डिया' },
  J9: { en: 'Jazeera Airways', ne: 'जजिरा एयरवेज' },
};

const UDAAN_FEE = 500;      // CHECK: the agency fee per ticket

/* legs: [from, to, minutes in the air, flight number]; waits: minutes between legs
   kg: big bag inside the airline's fare; extraBag: price of each further 10 kg
   change, cancel: what the airline keeps */
const SAMPLE = [
  { id: 'RA239', air: 'RA', dep: 1410, legs: [['KTM', 'DOH', 305, 'RA 239']], waits: [], fare: 31400, tax: 11300, kg: 30, hand: 7, extraBag: 4200, change: 5000, cancel: 9000, days: '0123456' },
  { id: 'H9563', air: 'H9', dep: 1220, legs: [['KTM', 'DOH', 300, 'H9 563']], waits: [], fare: 33100, tax: 11300, kg: 30, hand: 7, extraBag: 4500, change: 6000, cancel: 10000, days: '0135' },
  { id: 'QR645', air: 'QR', dep: 80, legs: [['KTM', 'DOH', 290, 'QR 645']], waits: [], fare: 33200, tax: 13900, kg: 30, hand: 7, extraBag: 6900, change: 9500, cancel: 16000, days: '0123456' },
  { id: 'QR647', air: 'QR', dep: 645, legs: [['KTM', 'DOH', 290, 'QR 647']], waits: [], fare: 36900, tax: 13900, kg: 30, hand: 7, extraBag: 6900, change: 9500, cancel: 16000, days: '0123456' },
  { id: 'G9538', air: 'G9', dep: 895, legs: [['KTM', 'SHJ', 275, 'G9 538'], ['SHJ', 'DOH', 65, 'G9 134']], waits: [620], fare: 17900, tax: 12000, kg: 0, hand: 10, extraBag: 1733, change: 7000, cancel: 12000, days: '0123456' },
  { id: 'J9542', air: 'J9', dep: 1290, legs: [['KTM', 'KWI', 330, 'J9 542'], ['KWI', 'DOH', 80, 'J9 121']], waits: [435], fare: 25200, tax: 12200, kg: 30, hand: 7, extraBag: 3900, change: 7500, cancel: 12500, days: '0246' },
  { id: 'FZ576', air: 'FZ', dep: 620, legs: [['KTM', 'DXB', 280, 'FZ 576'], ['DXB', 'DOH', 75, 'FZ 009']], waits: [250], fare: 23700, tax: 12600, kg: 20, hand: 7, extraBag: 3000, change: 8000, cancel: 13000, days: '0123456' },
  { id: 'AI212', air: 'AI', dep: 1030, legs: [['KTM', 'DEL', 110, 'AI 212'], ['DEL', 'DOH', 255, 'AI 971']], waits: [185], fare: 28600, tax: 12400, kg: 30, hand: 7, extraBag: 4100, change: 6500, cancel: 11000, days: '0123456' },
];

// How far each day's fares sit from those of Sunday 14 March, by day of the month.
const DAY_LEVEL = { 9: 0.97, 10: 0.95, 11: 1.02, 12: 1.09, 13: 1.06, 14: 1, 15: 0.96, 16: 0.93, 17: 0.94, 18: 1.01, 19: 1.12, 20: 1.1, 21: 1.04, 22: 0.98, 23: 0.95 };

function flightsOn(iso) {
  const date = new Date(iso + 'T00:00:00Z');
  const level = DAY_LEVEL[date.getUTCDate()] || 1;
  return SAMPLE.filter((f) => f.days.includes(date.getUTCDay()))
    .map((f) => ({ ...f, date: iso, fare: Math.round(f.fare * level / 100) * 100 }));
}

/* The page only talks to this function. It resolves to { flights, silent }, where silent lists airlines that did not answer.
   It rejects when the search itself failed. ?state= in the address shows the awkward cases. */
async function searchFlights(iso, state) {
  if (state === 'loading') return new Promise(() => {});
  if (state === 'failed') throw new Error('search failed');
  if (state === 'none') return { flights: [], silent: [] };
  const flights = flightsOn(iso);
  if (state === 'partial') return { flights: flights.filter((f) => f.air !== 'J9'), silent: ['J9'] };
  return { flights, silent: [] };
}

/* Asked when somebody presses Choose: is it still there, at this price? */
async function confirmFlight(flight, state) {
  if (state === 'price') return { ok: true, fare: flight.fare + 1800 };
  if (state === 'soldout') return { ok: false };
  return { ok: true, fare: flight.fare };
}

/* Bikram Sambat, 2083 only (14 April 2026 to 13 April 2027), checked against hamropatro.com and merokalam.com, December 2026.
   Outside it the calendar shows the English date alone. Use a maintained converter in production. */
const BS_START = Date.UTC(2026, 3, 14);
const BS_MONTHS = [31, 31, 32, 31, 31, 30, 30, 30, 29, 30, 30, 30];
function toBS(iso) {
  let n = Math.round((Date.parse(iso + 'T00:00:00Z') - BS_START) / 864e5);
  if (n < 0) return null;
  for (let m = 0; m < 12; m++) { if (n < BS_MONTHS[m]) return { y: 2083, m, d: n + 1 }; n -= BS_MONTHS[m]; }
  return null;
}
