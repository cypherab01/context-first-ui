# Food delivery and restaurant

**Users, situation, fear.** Hungry, impatient, often ordering for a group with different needs. Fears: late or cold food, an allergic reaction, a total that jumps at the end. A restaurant's own site has another user: someone deciding where to eat tonight.

**Deciding screen.** Delivery: the item screen with options and running price. Restaurant: menu, hours and booking, together.

**Axes.** Stakes 3 (5 with an allergy), Urgency 5, Density 3, Task 4, Neutral 2, Expert 2, Frequency 4, Regulation 3.

**Must show.** Open or closed now; delivery time as a range; full cost including fees before commitment; options with prices; allergens; what is unavailable; order again.

**Components and awkward states.**
- Dish row: no photo, sold out while in basket, price differs by size.
- Option group: required, maximum three, extra charge, conflict with an allergy.
- Basket: below minimum, kitchen closes in ten minutes, two restaurants.
- Tracker: driver delayed, item substituted, order cancelled after payment.

**Structure.** Phone first: sticky category bar, long menu list, item sheet, basket bar with total. Desktop: menu centre, basket fixed at the side. For a single restaurant, the menu is live text, never only a PDF or image.

**Directions.**
- A. Counter board: big type, prices aligned, few photos, fast. Suits takeaway.
- B. Table service: atmosphere photographs, short seasonal menu, booking first. Suits dining rooms.
- C. Market shelf: dense photo tiles, filters, reorder row. Suits a multi-restaurant app.

**Avoid.** Red-and-yellow by reflex; stock burger; parallax over a menu; hiding hours at the bottom.

**Duties and dark patterns.**
- Survey of 1,113 US shoppers: 55% ordered within 15 minutes of deciding; 54% would likely stop over unexpected fees; about a third customised. https://baymard.com/research-articles/food-delivery-and-takeout-quantitative-ux-insights-2026
- 2026 benchmark of eight brands: weak routes to past orders, dietary needs and option descriptions. https://baymard.com/blog/food-delivery-and-takeout-ux-benchmark-2026
- UK: allergen information before purchase and again at delivery. https://www.gov.uk/government/publications/food-safety-for-food-delivery/food-safety-for-food-delivery
- India: platforms must not list a seller without a valid FSSAI licence or registration. https://fssai.gov.in/upload/advisories/2024/12/674efa161d756Adobe%20Scan%203%20Dec%202024.pdf (summary only)
- No pre-set tips, no fake "busy" pressure.

**Checks.**
1. A repeat order takes three taps or fewer from opening to review.
2. The first total shown differs from the final total only by choices the user made.
3. An allergy note survives from item screen to kitchen ticket and delivery label.
