// Canvas charts for the budget site: a spending donut and an income-vs-
// expenses bar chart. Plain canvas 2D, no library — the site's first load
// stays small and nothing is fetched from anywhere.

function setupCanvas(canvas) {
  const ratio = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  const width = Math.max(1, Math.round(rect.width));
  const height = Math.max(1, Math.round(rect.height));
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  return { ctx, width, height };
}

function moneyShort(amount) {
  if (amount >= 1000) return '$' + (amount / 1000).toFixed(1) + 'k';
  return '$' + Math.round(amount);
}

// Donut of spending by category. slices: [{label, value, color}]
export function drawDonut(canvas, slices, total) {
  const { ctx, width, height } = setupCanvas(canvas);
  ctx.clearRect(0, 0, width, height);
  const cx = width / 2;
  const cy = height / 2;
  const outer = Math.min(width, height) / 2 - 8;
  const inner = outer * 0.62;
  if (!slices.length || total <= 0) {
    ctx.beginPath();
    ctx.arc(cx, cy, outer, 0, Math.PI * 2);
    ctx.fillStyle = '#e9e4d8';
    ctx.fill();
    ctx.fillStyle = '#6c757d';
    ctx.font = '600 13px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('No spending yet', cx, cy + 5);
    return;
  }
  let start = -Math.PI / 2;
  for (const s of slices) {
    const sweep = (s.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(cx, cy, outer, start, start + sweep);
    ctx.arc(cx, cy, inner, start + sweep, start, true);
    ctx.closePath();
    ctx.fillStyle = s.color;
    ctx.fill();
    start += sweep;
  }
  ctx.fillStyle = '#22312a';
  ctx.font = '700 20px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(moneyShort(total), cx, cy - 2);
  ctx.fillStyle = '#6c757d';
  ctx.font = '12px system-ui, sans-serif';
  ctx.fillText('spent', cx, cy + 16);
}

// Grouped bars: income (green) vs expenses (terracotta) per month.
// points: [{label, income, expenses}]
export function drawTrend(canvas, points) {
  const { ctx, width, height } = setupCanvas(canvas);
  ctx.clearRect(0, 0, width, height);
  const padLeft = 44;
  const padRight = 8;
  const padTop = 12;
  const padBottom = 26;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;
  const max = Math.max(1, ...points.flatMap((p) => [p.income, p.expenses]));
  const top = Math.ceil(max / 1000) * 1000;

  ctx.strokeStyle = '#e3ddd0';
  ctx.fillStyle = '#6c757d';
  ctx.font = '11px system-ui, sans-serif';
  ctx.textAlign = 'right';
  for (let i = 0; i <= 4; i++) {
    const value = (top / 4) * i;
    const y = padTop + plotH - (plotH * value) / top;
    ctx.beginPath();
    ctx.moveTo(padLeft, y);
    ctx.lineTo(width - padRight, y);
    ctx.stroke();
    ctx.fillText(moneyShort(value), padLeft - 6, y + 4);
  }

  const groupW = plotW / points.length;
  const barW = Math.min(26, groupW * 0.28);
  ctx.textAlign = 'center';
  points.forEach((p, i) => {
    const gx = padLeft + groupW * i + groupW / 2;
    const incomeH = (plotH * p.income) / top;
    const expenseH = (plotH * p.expenses) / top;
    ctx.fillStyle = '#2f6f4f';
    ctx.beginPath();
    ctx.roundRect(gx - barW - 3, padTop + plotH - incomeH, barW, incomeH, [3, 3, 0, 0]);
    ctx.fill();
    ctx.fillStyle = '#d96a4f';
    ctx.beginPath();
    ctx.roundRect(gx + 3, padTop + plotH - expenseH, barW, expenseH, [3, 3, 0, 0]);
    ctx.fill();
    ctx.fillStyle = '#22312a';
    ctx.font = '12px system-ui, sans-serif';
    ctx.fillText(p.label, gx, height - 8);
  });
}
