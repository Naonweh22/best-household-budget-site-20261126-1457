// Small SVG chart helpers, drawn by hand with no library:
// a spending donut and horizontal bars. Both take plain arrays of
// { label, value, color } and return an SVG string.

function donutSVG(slices, size) {
  const total = slices.reduce((s, x) => s + x.value, 0);
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 14;
  const inner = r * 0.62;
  if (total <= 0) {
    return '<svg viewBox="0 0 ' + size + ' ' + size + '" role="img" aria-label="No spending yet">'
      + '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#e8e2d4"/></svg>';
  }
  let start = -Math.PI / 2;
  let paths = '';
  slices.forEach((s) => {
    const frac = s.value / total;
    const end = start + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x1 = cx + r * Math.cos(start);
    const y1 = cy + r * Math.sin(start);
    const x2 = cx + r * Math.cos(end);
    const y2 = cy + r * Math.sin(end);
    const ix1 = cx + inner * Math.cos(end);
    const iy1 = cy + inner * Math.sin(end);
    const ix2 = cx + inner * Math.cos(start);
    const iy2 = cy + inner * Math.sin(start);
    paths += '<path d="M ' + x1.toFixed(1) + ' ' + y1.toFixed(1)
      + ' A ' + r + ' ' + r + ' 0 ' + large + ' 1 ' + x2.toFixed(1) + ' ' + y2.toFixed(1)
      + ' L ' + ix1.toFixed(1) + ' ' + iy1.toFixed(1)
      + ' A ' + inner.toFixed(1) + ' ' + inner.toFixed(1) + ' 0 ' + large + ' 0 ' + ix2.toFixed(1) + ' ' + iy2.toFixed(1)
      + ' Z" fill="' + s.color + '"><title>' + s.label + ': ' + money(s.value) + '</title></path>';
    start = end;
  });
  return '<svg viewBox="0 0 ' + size + ' ' + size + '" role="img" aria-label="Spending by category">'
    + paths
    + '<text x="' + cx + '" y="' + (cy - 6) + '" text-anchor="middle" class="donut-total">' + money(total) + '</text>'
    + '<text x="' + cx + '" y="' + (cy + 16) + '" text-anchor="middle" class="donut-caption">spent in November</text>'
    + '</svg>';
}

function hbarSVG(rows, width) {
  const rowH = 30;
  const height = rows.length * rowH + 8;
  const max = Math.max.apply(null, rows.map((r) => Math.max(r.value, r.compare || 0)).concat([1]));
  const labelW = 118;
  const valueW = 76;
  const barW = width - labelW - valueW;
  let out = '<svg viewBox="0 0 ' + width + ' ' + height + '" role="img" aria-label="Monthly comparison chart">';
  rows.forEach((r, i) => {
    const y = 8 + i * rowH;
    const w = Math.max(2, (r.value / max) * barW);
    const cw = r.compare ? Math.max(2, (r.compare / max) * barW) : 0;
    out += '<text x="0" y="' + (y + 15) + '" class="chart-label">' + r.label + '</text>';
    if (r.compare) {
      out += '<rect x="' + labelW + '" y="' + (y + 2) + '" width="' + cw.toFixed(1) + '" height="9" rx="4" fill="#c9bfa8"/>';
    }
    out += '<rect x="' + labelW + '" y="' + (y + 13) + '" width="' + w.toFixed(1) + '" height="9" rx="4" fill="' + r.color + '"/>';
    out += '<text x="' + (labelW + barW + 8) + '" y="' + (y + 15) + '" class="chart-value">' + money(r.value) + '</text>';
  });
  return out + '</svg>';
}

function monthBarsSVG(thisMonth, lastMonth, width) {
  const max = Math.max(thisMonth, lastMonth, 1);
  const height = 190;
  const base = 160;
  const bw = 64;
  const gap = 46;
  const x1 = width / 2 - bw - gap / 2;
  const x2 = width / 2 + gap / 2;
  const h1 = (lastMonth / max) * 120;
  const h2 = (thisMonth / max) * 120;
  return '<svg viewBox="0 0 ' + width + ' ' + height + '" role="img" aria-label="October versus November spending">'
    + '<line x1="0" y1="' + base + '" x2="' + width + '" y2="' + base + '" stroke="#d8d0bd" stroke-width="1"/>'
    + '<rect x="' + x1 + '" y="' + (base - h1) + '" width="' + bw + '" height="' + h1 + '" rx="6" fill="#c9bfa8"><title>October: ' + money(lastMonth) + '</title></rect>'
    + '<rect x="' + x2 + '" y="' + (base - h2) + '" width="' + bw + '" height="' + h2 + '" rx="6" fill="#2e6b4f"><title>November: ' + money(thisMonth) + '</title></rect>'
    + '<text x="' + (x1 + bw / 2) + '" y="' + (base - h1 - 8) + '" text-anchor="middle" class="chart-value">' + money(lastMonth) + '</text>'
    + '<text x="' + (x2 + bw / 2) + '" y="' + (base - h2 - 8) + '" text-anchor="middle" class="chart-value">' + money(thisMonth) + '</text>'
    + '<text x="' + (x1 + bw / 2) + '" y="' + (base + 18) + '" text-anchor="middle" class="chart-label">October</text>'
    + '<text x="' + (x2 + bw / 2) + '" y="' + (base + 18) + '" text-anchor="middle" class="chart-label">November</text>'
    + '</svg>';
}
