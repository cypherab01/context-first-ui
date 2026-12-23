# SaaS dashboard

**Users, situation, fear.** A person whose job is measured by these numbers, checking between meetings. Fears: missing a problem, presenting a wrong figure to a boss.

**Deciding screen.** The home view after login, on an ordinary Tuesday with real data. Second: the first-day empty account.

**Axes.** Stakes 3, Urgency 3, Density 4, Task 4, Neutral 5, Expert 4, Frequency 5, Regulation 2.

**Must show.** What changed, against what baseline; the period and time zone; data freshness; the item that needs action; a path from number to rows.

**Components and awkward states.**
- Metric: no baseline yet, partial period, tiny sample, metric redefined last month.
- Chart: missing days (a gap, not zero), one giant outlier, 14 series.
- Filter bar: filter active but off-screen, saved view someone else edited.
- Empty: never had data, filtered to nothing, no permission, failed to load. Carbon separates these: https://carbondesignsystem.com/patterns/empty-states-pattern/
- Plan limit reached halfway through a job.

**Structure.** Desktop first: persistent side navigation, one page-level filter bar, one lead view, then supporting tables. Phone: lead with alerts and the two or three numbers people check on the move; the rest one step away, not a stacked copy of the grid.

**Directions.**
- A. Exceptions inbox: no charts at the top, a ranked list of what needs attention.
- B. Analyst's sheet: one large chart plus an editable table, compact rows, monospaced figures.
- C. Narrative report: written summary with inline small charts, printable. Suits clients and executives.

**Avoid.** Four equal KPI cards with green arrows, a donut and an area chart; greeting the user by name in the largest type; purple gradient on an accounting tool.

**Duties and dark patterns.**
- Operational dashboards serve immediate action, analytical ones serve investigation; use position and length for quantities, not area or angle. https://www.nngroup.com/articles/dashboards-preattentive/
- US: the federal click-to-cancel rule was vacated in July 2025, but many state renewal laws remain. https://www.gtlaw.com/en/insights/2025/7/eighth-circuit-vacates-ftcs-click-to-cancel-rule Make cancelling as easy as subscribing anyway.
- Do not hide data export at cancellation.

**Checks.**
1. Every headline number shows its period, baseline and freshness, and opens its rows.
2. The four empty causes show four different messages.
3. Removing any one tile would cost a named user a named decision; otherwise delete it.
