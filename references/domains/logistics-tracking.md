# Logistics and tracking

**Users, situation, fear.** Two products. Recipients: one question, asked repeatedly, "where is it and when must I be home?" Dispatchers and drivers: hundreds of moving items, in a depot or a cab, with gloves, glare and poor signal. Fears: lost goods, a missed slot, blame.

**Deciding screen.** Recipient: the tracking page opened from a message. Operator: the exceptions list.

**Axes.** Recipient: Stakes 2, Urgency 4, Density 1, Task 5, Neutral 3, Expert 1, Frequency 2. Operator: Stakes 4, Urgency 5, Density 5, Task 5, Neutral 5, Expert 5, Frequency 5. Regulation 3 for both (customs, driver hours; unchecked in detail).

**Must show.** Expected date or window first; current stage in plain words; last scan, place and time; carrier and number; contents; what the person can change. Operators also need promised versus predicted time and the owner of each problem.

**Components and awkward states.**
- Timeline: no scan for three days (say so), scans out of order, returned to sender.
- Estimate: moved later. Show old and new with a reason.
- Proof of delivery: photo of the wrong door, signed by a neighbour.
- Split shipment: 2 of 3 arrived.
- Map: position 40 minutes old, never drawn as live.
- Driver app: offline queue, barcode damaged, access code missing.

**Structure.** Recipient, phone: answer, timeline, actions; map only if it helps. Dispatcher, desktop: dense table beside map, filters by exception, keyboard control. Driver: one stop per screen, very large targets, high contrast for sunlight.

**Directions.**
- A. Departure board: rows, codes, times, strong status words. For operators.
- B. Single answer: date in huge type, everything else folded. For recipients.
- C. Paper trail: looks like a waybill, with stamps, references and documents. For freight and customs clients.

**Avoid.** Globe with glowing arcs; animated truck hiding a stale status; "In transit" with no date; asking for login to see a parcel.

**Duties and dark patterns.**
- Six details people need: delivery date, progress, carrier, linked number, history, contents. A quarter of tested shops failed to show a date reliably; a third showed all six. https://baymard.com/research-articles/integrate-tracking-info
- Do not expose a full name and address to anyone holding a tracking number.
- Do not mark "attempted" without evidence.

**Checks.**
1. The first line on the tracking page answers "when", or says plainly that it is unknown.
2. Any status older than its normal interval is flagged with its age.
3. A driver completes a stop with no signal, and it syncs once only.
