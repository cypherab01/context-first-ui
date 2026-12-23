# Healthcare, clinic, hospital portal

**Users, situation, fear.** Patients, parents and carers; ill, tired, often older, often on behalf of someone else. Fears: missing something serious, being judged, a result they cannot interpret.

**Deciding screen.** "What should I do now?": the page that sends someone to emergency care, a call, a booking or home. In a logged-in portal it is the test result.

**Axes.** Stakes 5, Urgency 4, Density 2, Task 5, Neutral 1, Expert 1, Frequency 2, Regulation 5.

**Must show.** Emergency route; who the appointment is with, where, how to prepare, how to change it; which person's record is open; date last reviewed on advice pages.

**Components and awkward states.**
- Care card: non-urgent, urgent, emergency. The heading is the action ("Call 111 if:"), followed by bullets.
- Slot picker: none this week, clinician on leave, needs a referral.
- Result: abnormal and not yet reviewed; range missing; released before the doctor has called.
- Proxy access: a child reaching the age when a parent's access changes.

**Structure.** Phone: single column, one question per page, sticky call button on urgent pages. Desktop: same order, wider margins, not more columns. Staff screens are a different product: dense, keyboard-led, patient identity fixed on top.

**Directions.**
- A. Public-service plain: large type, solid colour blocks, no decoration.
- B. Local practice: real staff and building photos, warm neutral, door-to-room directions.
- C. Specialist centre: editorial long reads and diagrams, restrained serif headings.

**Avoid.** Stock doctor with folded arms; teal and hearts everywhere; "Welcome to our world-class facility" above the phone number.

**Duties and dark patterns.**
- Care-card rules, including not relying on colour and only one link on an emergency card. https://service-manual.nhs.uk/design-system/patterns/help-users-decide-when-and-where-to-get-care
- US: of about 8,000 surveyed patients, 95.7% wanted immediate results; about 8% were more worried after looking, and abnormal results nearly doubled the likelihood. https://healthit.gov/blog/information-blocking/new-study-shows-patients-prefer-immediate-access-to-test-results-and-have-unmet-information-needs/
- US: HHS-funded bodies must meet WCAG 2.1 AA by 11 May 2027 (15 or more staff) or 10 May 2028. https://www.govinfo.gov/content/pkg/FR-2026-05-11/html/2026-09266.htm (summary only)
- US: a court struck out HHS tracking guidance for public pages only. Keep ad trackers off logged-in pages. https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/hipaa-online-tracking/ (summary only)

**Checks.**
1. Emergency instruction is readable in the first phone screen of any symptom page, without colour.
2. An abnormal, unreviewed result says what happens next and whom to contact.
3. The patient's name stays visible on every screen when acting for someone else.
