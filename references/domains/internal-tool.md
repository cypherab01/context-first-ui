# Internal admin tool

**Users, situation, fear.** Trained staff repeating the same job all day, often on the phone to a customer. Fears: acting on the wrong record, a bulk mistake with their name on it.

**Deciding screen.** The queue or record table, with one record open beside it.

**Axes.** Stakes 4, Urgency 3, Density 5, Task 5, Neutral 5, Expert 5, Frequency 5, Regulation 3.

**Must show.** Human-readable record name; status and age; owner; last change, by whom; environment (live or test); how many items an action will touch.

**Components and awkward states.**
- Table: 40 columns, 200,000 rows, sort lost on return.
- Bulk action: half succeed. Show which failed and allow retry on those only.
- "Select all": this page, loaded rows or every match. Define it in words. https://shopify.dev/docs/apps/build/app-home/migrate-from-polaris-react/select-all-actions (summary only)
- Edit form: a colleague saved first; unsaved changes; field locked by role.
- Audit trail: automated change versus human one.

**Structure.** Desktop: table left, non-modal detail panel right, so neighbouring rows stay visible; frozen header and first column; keyboard next/previous. Compact rows are correct here: Carbon's sizes run from 24px. https://carbondesignsystem.com/components/data-table/style (summary only) Phone: lead with look-up, approve and reject; the rest stays reachable from a menu, since a desktop at 400% zoom gets this layout too.

**Directions.**
- A. Spreadsheet: grid lines, inline editing, almost no chrome.
- B. Work queue: one case at a time, decision buttons with shortcuts, count remaining.
- C. Console: command bar first, tabs of open records, dense log. For support and operations engineers.

**Avoid.** Marketing-site spacing; cards for tabular data; icon-only actions; a modal for every row; "Are you sure?".

**Duties and dark patterns.**
- Table tasks and advice on panels, filters and bulk actions: https://www.nngroup.com/articles/data-tables/
- Confirm rarely, name the item and consequence, label buttons by outcome, prefer undo, keep typed confirmation for the gravest actions. https://www.nngroup.com/articles/confirmation-dialog/
- Mask personal data by default and log reveals. Do not build covert staff scoring into the interface.

**Checks.**
1. The commonest task finishes by keyboard alone, and returning to the list keeps filter, sort and scroll.
2. Any action on more than one record states the exact count before and the failures after.
3. Live and test environments differ by a text label, not only by colour.
