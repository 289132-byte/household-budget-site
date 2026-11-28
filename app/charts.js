// Charts drawn as inline SVG from the budget data: a donut of spending by
// category and grouped bars of income versus expenses per month.
// No library, no images, no network — just strings of SVG markup.

function polar(cx, cy, r, angleDeg) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
}

function arcPath(cx, cy, rOuter, rInner, startAngle, endAngle) {
  const [x1, y1] = polar(cx, cy, rOuter, startAngle);
  const [x2, y2] = polar(cx, cy, rOuter, endAngle);
  const [x3, y3] = polar(cx, cy, rInner, endAngle);
  const [x4, y4] = polar(cx, cy, rInner, startAngle);
  const large = endAngle - startAngle > 180 ? 1 : 0;
  return 'M ' + x1.toFixed(2) + ' ' + y1.toFixed(2) +
    ' A ' + rOuter + ' ' + rOuter + ' 0 ' + large + ' 1 ' + x2.toFixed(2) + ' ' + y2.toFixed(2) +
    ' L ' + x3.toFixed(2) + ' ' + y3.toFixed(2) +
    ' A ' + rInner + ' ' + rInner + ' 0 ' + large + ' 0 ' + x4.toFixed(2) + ' ' + y4.toFixed(2) + ' Z';
}

// entries: [{ name, value, color }] — returns a donut with a centre total.
export function donutChart(entries, centreLabel, centreValue) {
  const total = entries.reduce((sum, e) => sum + e.value, 0) || 1;
  let angle = 0;
  const parts = [];
  for (const entry of entries) {
    const sweep = (entry.value / total) * 360;
    if (sweep > 0.5) {
      const end = Math.min(angle + sweep - 0.6, 360);
      parts.push('<path d="' + arcPath(110, 110, 104, 68, angle, end) + '" fill="' + entry.color + '"><title>' + entry.name + '</title></path>');
    }
    angle += sweep;
  }
  return '<svg class="donut" viewBox="0 0 220 220" role="img" aria-label="Spending by category donut chart">' +
    parts.join('') +
    '<text x="110" y="104" text-anchor="middle" class="donut-value">' + centreValue + '</text>' +
    '<text x="110" y="126" text-anchor="middle" class="donut-label">' + centreLabel + '</text></svg>';
}

// rows: [{ month, income, expenses }] — grouped vertical bars with a legend.
export function cashFlowChart(rows) {
  const max = Math.max(...rows.map((r) => Math.max(r.income, r.expenses))) * 1.12;
  const width = 560;
  const height = 240;
  const base = 205;
  const groupWidth = width / rows.length;
  const barWidth = 26;
  const parts = ['<svg class="bars" viewBox="0 0 ' + width + ' ' + height + '" role="img" aria-label="Income versus expenses by month">'];
  parts.push('<line x1="0" y1="' + base + '" x2="' + width + '" y2="' + base + '" class="bars-axis"/>');
  rows.forEach((row, i) => {
    const cx = i * groupWidth + groupWidth / 2;
    const incomeH = Math.round((row.income / max) * (base - 18));
    const expenseH = Math.round((row.expenses / max) * (base - 18));
    parts.push('<rect x="' + (cx - barWidth - 3) + '" y="' + (base - incomeH) + '" width="' + barWidth + '" height="' + incomeH + '" rx="4" class="bar-income"><title>' + row.month + ' income $' + row.income.toLocaleString('en-US') + '</title></rect>');
    parts.push('<rect x="' + (cx + 3) + '" y="' + (base - expenseH) + '" width="' + barWidth + '" height="' + expenseH + '" rx="4" class="bar-expense"><title>' + row.month + ' expenses $' + row.expenses.toLocaleString('en-US') + '</title></rect>');
    parts.push('<text x="' + cx + '" y="' + (base + 22) + '" text-anchor="middle" class="bars-month">' + row.month + '</text>');
  });
  parts.push('</svg>');
  return parts.join('');
}

export function progressBar(percent, tone) {
  const clamped = Math.max(0, Math.min(100, Math.round(percent)));
  return '<div class="progress" role="progressbar" aria-valuenow="' + clamped + '" aria-valuemin="0" aria-valuemax="100">' +
    '<span class="progress-fill tone-' + tone + '" style="width:' + clamped + '%"></span></div>';
}

export function budgetTone(spent, budget) {
  if (budget <= 0) return 'good';
  const ratio = spent / budget;
  if (ratio > 1) return 'over';
  if (ratio >= 0.9) return 'warn';
  return 'good';
}
