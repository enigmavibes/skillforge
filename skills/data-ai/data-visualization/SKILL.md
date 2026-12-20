---
name: data-visualization
description: Design charts and dashboards that communicate one clear message honestly, choosing the right chart type, axes, color and annotations for the data and audience. Use when creating or reviewing a chart, picking a chart type, building a dashboard, preparing figures for a report or slide, or fixing a confusing or misleading visualization.
license: MIT
metadata:
  title: Data Visualization
  topic: dataviz
  tags: data-visualization, charts, dashboards, matplotlib, plotly, storytelling, design
  version: 1.0.0
  author: enigmavibes
---

# Data Visualization

Make charts that a busy reader understands in five seconds and cannot misread. Every chart has one message, the encoding matches the data type, the axes are honest, color carries meaning instead of decoration, and the takeaway is written on the chart.

## When to use

- Turning an analysis, query result or DataFrame into a figure for a report, slide or notebook.
- Choosing between chart types for a comparison, trend, distribution, composition or relationship.
- Designing or critiquing a dashboard.
- Reviewing a chart that feels cluttered, misleading or hard to read.

## When not to use

- Understanding a dataset you have not explored yet → start with `exploratory-data-analysis` (quick, ugly plots are fine there).
- Statistical interpretation of what the chart shows → use `statistical-thinking`.
- Building the spreadsheet model behind a chart → use `spreadsheet-modeling`.

## Workflow

1. **Write the message first.** One sentence the chart must prove: "Churn doubled after the price change in March." If you cannot write it, you are not ready to chart.
2. **Identify the task and data type.** Comparison, trend over time, distribution, part-to-whole, relationship, geography. Variables: categorical, ordinal, continuous, temporal.
3. **Pick the chart from the task** (see table below). Default to the simplest form that works.
4. **Set honest scales.** Bars start at zero; lines may zoom but label the range; consistent scales across small multiples; log scale when data spans orders of magnitude, and say so.
5. **Apply color with intent.** Gray for context, one accent color for the point. Sequential palette for magnitude, diverging for above/below a meaningful midpoint, categorical for ≤ 6–8 groups.
6. **Annotate.** Title states the takeaway; label lines directly instead of a legend; mark events (launches, outages); show units and source.
7. **Remove clutter.** Drop gridlines to light gray or remove, no 3D, no shadows, no redundant labels, sort bars by value.
8. **Check.** Grayscale and color-blind simulation, mobile/slide size legibility, does a stranger get the message in 5 seconds?

## Best practices

### Choosing the chart

| Task | Default | Alternatives | Avoid |
|---|---|---|---|
| Compare categories | Horizontal bar, sorted | Dot plot, lollipop | Pie with > 3 slices, radar |
| Trend over time | Line | Area (single series), column for few periods | Bars for 50+ periods |
| Distribution | Histogram, box/violin | ECDF, strip plot for small n | Mean-only bar |
| Part-to-whole | Stacked bar (100%) | Treemap, waterfall for changes | Donut with 10 slices |
| Relationship | Scatter (+ trend line) | Hexbin/2D density for > 10k points | Dual-axis line chart |
| Ranking change | Slope chart | Bump chart | Two separate bar charts |
| Many groups over time | Small multiples | Highlight one line, gray others | Spaghetti chart with 12 colors |

### Honesty

- **Bars and areas must start at zero.** Length encodes value; a truncated bar axis exaggerates differences 3–10×.
- **Avoid dual y-axes.** The apparent correlation depends on arbitrary scaling. Use two aligned panels or index both series to 100.
- **Show uncertainty when it matters.** Error bars or bands for estimates, and state what they represent (95% CI, ±1 SD, IQR).
- **Normalize when comparing different-sized groups.** Per capita, per 1,000 users, rates instead of counts — and say which.
- **Keep time intervals uniform** and mark partial periods (lighter color or dashed segment).

### Color and accessibility

- **One accent, the rest gray.** The highlighted element should be the message.
- **Use color-blind-safe palettes** (Okabe-Ito, viridis, ColorBrewer). Never rely on red vs green alone; add labels or shape.
- **Text contrast ≥ 4.5:1** against background; minimum ~11 px on screen, 18–24 pt on slides.
- **Keep color meaning consistent** across all charts in a report (the same product is always the same color).

### Text and annotation

- **Takeaway titles.** "EU revenue overtook US in Q3" beats "Revenue by region".
- **Direct labels over legends.** Put the series name at the end of each line.
- **Format numbers for humans.** `€1.2M`, `34%`, thousands separators; no `1234567.891`.
- **Cite the source and date** in a small footer.

### Dashboards

- **Design for decisions.** Each dashboard serves one audience and 3–5 questions; top-left holds the most important KPI.
- **KPI tiles show context:** value, change vs comparable period, target, sparkline.
- **Consistent filters and time ranges** across all tiles; show the "as of" timestamp.
- **≤ 8–10 charts per view.** More means a second dashboard or a drill-down.

## Checklist

- [ ] One message per chart, written as the title.
- [ ] Chart type matches the task and data type.
- [ ] Bars start at zero; any axis break or log scale is explicit.
- [ ] No dual axes, 3D, pies with many slices.
- [ ] Color: gray context + one accent; color-blind safe; consistent meaning.
- [ ] Direct labels, units, readable number formats.
- [ ] Sample sizes or uncertainty shown where relevant.
- [ ] Source, date and definitions in a footer.
- [ ] Legible at the target size (slide, phone, print).

## Examples

### Before → after (matplotlib)

Before: default line chart of 8 regions with a legend, gridlines, title "Revenue by region", y-axis in raw euros.

```python
import matplotlib.pyplot as plt
import matplotlib.ticker as mt

fig, ax = plt.subplots(figsize=(8, 4.5))
for region, s in df.groupby("region")["revenue"]:
    hl = region == "EU"
    ax.plot(s.index, s.values, color="#d1495b" if hl else "#b0b0b0",
            lw=2.5 if hl else 1, zorder=3 if hl else 1)
    ax.annotate(region, (s.index[-1], s.values[-1]), xytext=(4, 0),
                textcoords="offset points", va="center",
                color="#d1495b" if hl else "#808080", fontsize=9)
ax.yaxis.set_major_formatter(mt.FuncFormatter(lambda v, _: f"€{v/1e6:.1f}M"))
ax.spines[["top", "right"]].set_visible(False)
ax.grid(axis="y", color="#eeeeee")
ax.set_title("EU became our largest region in Q3 2026", loc="left", fontweight="bold")
fig.text(0.01, 0.01, "Source: finance warehouse, net revenue, as of 2026-12-01", fontsize=8, color="#666")
```

After: one red line (EU) against gray context, direct labels, euro-formatted axis, takeaway title, source footer.

### Review comment example

> The bar chart's y-axis starts at 92%, which makes a 1.5-point gap look like a 4× difference. Start at 0 or switch to a dot plot with a labeled range. Also: the two series use red/green only — add direct labels for color-blind readers.

## Anti-patterns

- ❌ Pie/donut with 8 slices → ✅ sorted horizontal bar chart.
- ❌ Truncated y-axis on bars → ✅ zero baseline, or a dot plot if the differences are small but meaningful.
- ❌ Dual y-axis to "show correlation" → ✅ scatter plot or two stacked panels sharing the x-axis.
- ❌ Rainbow palette for continuous values → ✅ perceptually uniform sequential palette (viridis, cividis).
- ❌ 12-line spaghetti chart → ✅ small multiples or highlight-one-gray-the-rest.
- ❌ Descriptive titles ("Sales over time") → ✅ takeaway titles stating the finding.
- ❌ Dashboard with 25 tiles → ✅ 5–8 tiles answering named questions, drill-downs for detail.

## Output format

When creating: state the message, the chosen chart type and why (one line), then the complete plotting code or spec (matplotlib/seaborn, Plotly, Vega-Lite, or spreadsheet steps — match the user's stack) and a caption. When reviewing: list issues ordered by severity (misleading → unreadable → cluttered → cosmetic), each with the fix.

## References

- Edward Tufte, "The Visual Display of Quantitative Information"
- Cole Nussbaumer Knaflic, "Storytelling with Data"
- Claus Wilke, "Fundamentals of Data Visualization"
- Okabe & Ito color-universal-design palette; ColorBrewer
