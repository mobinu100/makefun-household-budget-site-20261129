// Small charts drawn with plain HTML and SVG — no library, no network.
import { money, money0, pct1 } from './format.js';

const PALETTE = ['#1e7a4c', '#2a9d8f', '#e9c46a', '#e76f51', '#457b9d', '#7d5ba6', '#c08497', '#8a9a5b', '#d97706', '#6b7280'];

export function barRow(label, spent, planned, index) {
  const width = Math.min(100, Math.round((spent / planned) * 100));
  const color = PALETTE[index % PALETTE.length];
  const left = Math.max(0, planned - spent);
  return '<div class="bar-row"><div class="bar-top"><span>' + label + '</span><span><strong>' + money(spent) + '</strong> of ' + money(planned) + '</span></div>'
    + '<div class="bar-track"><div class="bar-fill" style="width:' + width + '%;background:' + color + '"></div></div>'
    + '<div class="bar-sub">' + width + '% spent · ' + money(left) + ' left</div></div>';
}

// The bar alone, for pages that already print the label and amounts above it.
export function barOnly(spent, planned, index) {
  const width = Math.min(100, Math.round((spent / planned) * 100));
  const color = PALETTE[index % PALETTE.length];
  const left = Math.max(0, planned - spent);
  return '<div class="bar-row"><div class="bar-track"><div class="bar-fill" style="width:' + width + '%;background:' + color + '"></div></div>'
    + '<div class="bar-sub">' + width + '% spent · ' + money(left) + ' left</div></div>';
}

export function donut(categories, spentBy) {
  const total = categories.reduce((sum, c) => sum + (spentBy[c.id] || 0), 0) || 1;
  let offset = 25;
  const parts = categories.map((c, i) => {
    const share = (spentBy[c.id] || 0) / total;
    const dash = share * 100;
    const seg = '<circle r="15.915" cx="21" cy="21" fill="none" stroke="' + PALETTE[i % PALETTE.length] + '" stroke-width="7" stroke-dasharray="' + dash.toFixed(1) + ' ' + (100 - dash).toFixed(1) + '" stroke-dashoffset="' + offset.toFixed(1) + '"></circle>';
    offset -= dash;
    return seg;
  }).join('');
  const legend = categories.map((c, i) => '<li><span class="dot" style="background:' + PALETTE[i % PALETTE.length] + '"></span>' + c.name + ' — <strong>' + money(spentBy[c.id] || 0) + '</strong> (' + pct1(spentBy[c.id] || 0, total) + '%)</li>').join('');
  return '<div class="donut-wrap"><svg viewBox="0 0 42 42" class="donut" role="img" aria-label="Spending by category">' + parts
    + '<text x="21" y="20" class="donut-big">' + money0(total) + '</text><text x="21" y="25" class="donut-small">spent in Nov</text></svg>'
    + '<ul class="legend">' + legend + '</ul></div>';
}

// A horizontal savings-progress bar for one goal.
export function goalBar(name, saved, goal) {
  const width = Math.min(100, Math.round((saved / goal) * 100));
  return '<div class="bar-row"><div class="bar-top"><span>' + name + '</span><span><strong>' + money(saved) + '</strong> of ' + money(goal) + '</span></div>'
    + '<div class="bar-track"><div class="bar-fill" style="width:' + width + '%;background:#1e7a4c"></div></div>'
    + '<div class="bar-sub">' + width + '% saved</div></div>';
}
