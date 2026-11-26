// Charts drawn with plain canvas code — no chart library is loaded.
// Every chart is drawn from the numbers passed in, with labelled axes,
// so a reader can check each value against the tables beside it.
export const PALETTE = ['#0f766e', '#d97706', '#12395b', '#b45309', '#2f6f6a', '#7c3f16'];

function setupCanvas(canvas, height) {
  const dpr = window.devicePixelRatio || 1;
  const width = canvas.clientWidth || canvas.parentElement.clientWidth || 640;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  canvas.style.height = height + 'px';
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  return { ctx, width, height };
}

function niceMax(max) {
  const pow = Math.pow(10, Math.floor(Math.log10(max)));
  const n = max / pow;
  const steps = [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10];
  const step = steps.find((s) => s >= n) || 10;
  return step * pow;
}

// Tick labels: whole numbers when the axis spans 10 or more, else 1 decimal.
function tickLabel(v, span) {
  return span >= 10 ? v.toFixed(0) : v.toFixed(1);
}

function drawAxes(ctx, x0, y0, x1, y1, yTicks, yLabel) {
  ctx.strokeStyle = '#cbd5d1';
  ctx.fillStyle = '#5b6b66';
  ctx.font = '11px system-ui, sans-serif';
  ctx.textAlign = 'right';
  ctx.lineWidth = 1;
  yTicks.forEach((t) => {
    const y = y0 - (t.value / t.max) * (y0 - y1);
    ctx.beginPath();
    ctx.moveTo(x0, y);
    ctx.lineTo(x1, y);
    ctx.stroke();
    ctx.fillText(t.label, x0 - 8, y + 4);
  });
  ctx.textAlign = 'right';
  ctx.fillStyle = '#12395b';
  ctx.font = 'bold 11px system-ui, sans-serif';
  ctx.fillText(yLabel, x1, y1 - 8);
}

export function drawLineChart(canvas, labels, values, options) {
  const height = (options && options.height) || 260;
  const { ctx, width } = setupCanvas(canvas, height);
  const pad = { left: 56, right: 16, top: 26, bottom: 28 };
  const x0 = pad.left, x1 = width - pad.right;
  const y0 = height - pad.bottom, y1 = pad.top;
  const dataMin = Math.min(...values);
  const dataMax = Math.max(...values);
  // When the series sits in a narrow band well above zero, start the axis
  // just below the data instead of at zero, so the movement stays visible.
  let min = Math.min(0, dataMin);
  if (dataMin > 0 && dataMax - dataMin < 0.3 * dataMax) {
    const step = Math.pow(10, Math.floor(Math.log10(dataMax - dataMin))) / 2;
    min = Math.floor(dataMin / step) * step;
  }
  const max = niceMax(dataMax * 1.02);
  const span = max - min;
  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((f) => {
    const v = min + span * f;
    return { value: v - min, max: span, label: tickLabel(v, span) };
  });
  drawAxes(ctx, x0, y0, x1, y1, yTicks, options.unit || '');
  const px = (i) => x0 + (i / (labels.length - 1)) * (x1 - x0);
  const py = (v) => y0 - ((v - min) / span) * (y0 - y1);
  ctx.strokeStyle = options.color || PALETTE[0];
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  values.forEach((v, i) => (i === 0 ? ctx.moveTo(px(i), py(v)) : ctx.lineTo(px(i), py(v))));
  ctx.stroke();
  ctx.fillStyle = options.color || PALETTE[0];
  values.forEach((v, i) => {
    ctx.beginPath();
    ctx.arc(px(i), py(v), 3.5, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.fillStyle = '#33413d';
  ctx.font = '11px system-ui, sans-serif';
  ctx.textAlign = 'center';
  labels.forEach((label, i) => {
    if (i % 2 === 0 || i === labels.length - 1) ctx.fillText(String(label).slice(2), px(i), height - 8);
  });
  const last = values[values.length - 1];
  ctx.textAlign = 'right';
  ctx.font = 'bold 13px system-ui, sans-serif';
  ctx.fillStyle = options.color || PALETTE[0];
  ctx.fillText(String(last), px(values.length - 1) - 10, py(last) + 4);
}

export function drawBarChart(canvas, labels, values, options) {
  const height = (options && options.height) || 260;
  const { ctx, width } = setupCanvas(canvas, height);
  const pad = { left: 56, right: 16, top: 26, bottom: 28 };
  const x0 = pad.left, x1 = width - pad.right;
  const y0 = height - pad.bottom, y1 = pad.top;
  const min = Math.min(0, ...values);
  const max = niceMax(Math.max(...values) * 1.05);
  const span = max - min;
  const yTicks = [0, 0.5, 1].map((f) => {
    const v = min + span * f;
    return { value: v - min, max: span, label: tickLabel(v, span) };
  });
  drawAxes(ctx, x0, y0, x1, y1, yTicks, options.unit || '');
  const slot = (x1 - x0) / labels.length;
  const barW = Math.min(46, slot * 0.62);
  values.forEach((v, i) => {
    const bx = x0 + slot * i + (slot - barW) / 2;
    const by = y0 - ((v - min) / span) * (y0 - y1);
    ctx.fillStyle = (options.colors && options.colors[i % options.colors.length]) || PALETTE[0];
    ctx.fillRect(bx, by, barW, y0 - by);
    ctx.fillStyle = '#33413d';
    ctx.font = 'bold 11px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(String(v), bx + barW / 2, by - 6);
    ctx.font = '11px system-ui, sans-serif';
    ctx.fillText(labels[i], bx + barW / 2, height - 8);
  });
}

// Horizontal bars for ranked categories (CPI groups, regions): the label
// sits to the left of each bar so long names stay readable on a phone.
export function drawHorizontalBars(canvas, items, options) {
  const rowH = 34;
  const height = items.length * rowH + 30;
  const { ctx, width } = setupCanvas(canvas, height);
  const max = niceMax(Math.max(...items.map((i) => i.value)) * 1.1);
  const labelW = (options && options.labelWidth) || 190;
  const x0 = labelW, x1 = width - 52;
  items.forEach((item, i) => {
    const y = 14 + i * rowH;
    const barW = ((item.value / max) * (x1 - x0));
    ctx.fillStyle = PALETTE[i % PALETTE.length];
    ctx.fillRect(x0, y, Math.max(2, barW), 18);
    ctx.fillStyle = '#33413d';
    ctx.font = '12px system-ui, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(item.name, x0 - 10, y + 14);
    ctx.textAlign = 'left';
    ctx.font = 'bold 12px system-ui, sans-serif';
    ctx.fillText(String(item.value) + (options.unitSuffix || ''), x0 + barW + 8, y + 14);
  });
}

export function drawDonut(canvas, items, options) {
  const size = (options && options.size) || 240;
  const { ctx, width } = setupCanvas(canvas, size);
  const cx = width / 2;
  const cy = size / 2;
  const radius = size / 2 - 14;
  const inner = radius * 0.58;
  let angle = -Math.PI / 2;
  items.forEach((item, i) => {
    const sweep = (item.share / 100) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, radius, angle, angle + sweep);
    ctx.closePath();
    ctx.fillStyle = PALETTE[i % PALETTE.length];
    ctx.fill();
    angle += sweep;
  });
  ctx.beginPath();
  ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.fillStyle = '#12395b';
  ctx.font = 'bold 15px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(options.centerLabel || '', cx, cy - 2);
  ctx.font = '11px system-ui, sans-serif';
  ctx.fillStyle = '#5b6b66';
  ctx.fillText(options.centerSub || '', cx, cy + 16);
}
