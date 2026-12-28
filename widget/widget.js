const { painted, GROUND } = (() => {
  const front = null, places = () => [];
  // The art only draws: these names are empty in it.
  const art = (function (fetch, connector, claude, storage, location, app, widget, globalThis, action, openUrl, Painting) { return (() => {
// 1 Composition: a whitewashed village bar seen flat from the street; its wooden counter in front, cut by the lower edge.
// 2 Light: the sky of the hour from above left; at dusk and night lamps, lanterns, window and door glow.
// 3 Name: on a panel of glazed tiles, or lettered on a canvas awning, by the length of the name. The valance carries type and town.
// 4 House: lime wall, moulded trims, roof terrace, balcony with geraniums, iron grille, tiled plinth. Models: La Puebla del Rio.
// 5 Paper lanterns: one for each place still to visit. 6 Counter: amber boards, steel edge, brass rail; glazed plate, torn paper label.
const GROUND = "#2B1C2A";
const SKY = [["#5E7FB4", "#E9A58B", "#FBDCA6"], ["#2F86C4", "#74B9DC", "#D3ECEC"], ["#33305F", "#B2486A", "#F6A25A"], ["#0B1230", "#1D2350", "#40336A"]];
const TIPO = { sushi: ["#B62B2B", "#F6E9D2", "#E7D9BE"], burger: ["#CF4526", "#FFDF8A", "#E9B49A"], pizza: ["#2C7547", "#F8F0DD", "#EFD7A0"], queso: ["#D18F16", "#FFF1CC", "#C9694A"], jarra: ["#1B657F", "#F8EACB", "#EFC25A"], oliva: ["#23509C", "#F5F7F8", "#F3EBDC"], pez: ["#17717E", "#ECF6F0", "#EDB694"], hoja: ["#437A2E", "#F3F3DA", "#EAD6A8"], dulce: ["#C9607C", "#FFF1E6", "#A9CBC2"], taco: ["#BF3269", "#FFE08C", "#F0B75A"], carne: ["#7B1E2A", "#F3DDBB", "#E4BE8C"], tapa: ["#96202F", "#F7E9CD", "#F0C057"], otro: ["#33597A", "#F5E9D2", "#EBCF9A"] };
const LONAS = ["#7D2433", "#1F5140", "#23405F"], MOLDURA = [["#D9982A", "#A86F14"], ["#A8492D", "#7B2F18"], ["#D3AE74", "#A98350"]], CAL = ["#FBF7EC", "#F7ECD4", "#FBF7EC"], MADERA = ["#6A371C", "#1F4F3B", "#7D4A26"];
const kn = d => (d.sitio ?? "").length, esToldo = d => d.f ? d.f.t === "toldo" : kn(d) % 2 === 0, lona = d => d.f ? d.f.fondo : LONAS[kn(d) % 3], mol = d => d.f ? [d.f.mol, hex(d.f.mol, -0.25)] : MOLDURA[(kn(d) >> 1) % 3], cal = d => d.f ? d.f.pared : CAL[kn(d) % 3], madera = d => d.f ? d.f.puerta : MADERA[(kn(d) >> 1) % 3];
const claro = s => { const [a, b, c] = rgb(s); return a * 0.3 + b * 0.59 + c * 0.11 > 0.55; };
const hex = (s, k = 0) => { const n = parseInt(s.slice(1), 16), f = v => Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k); return "#" + [n >> 16, n >> 8 & 255, n & 255].map(v => f(v).toString(16).padStart(2, "0")).join(""); };
const rgb = s => { const n = parseInt(s.slice(1), 16); return [(n >> 16) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };
const lin = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((k, i) => g.addColorStop(i / (s.length - 1), k)); return g; };
const box = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
// Words: the largest size at which the text fits its room, in at most `most` lines.
const wrap = (c, t, w) => { const out = []; let l = ""; for (const p of String(t).split(" ")) { const n = l ? l + " " + p : p; if (l && c.measureText(n).width > w) { out.push(l); l = p; } else l = n; } out.push(l); return out; };
const fit = (c, t, w, h, big, least, most, font) => { for (let z = big; ; z -= 1) { c.font = font(z); const l = wrap(c, t, w); if (z <= least || l.length <= most && l.length * z * 1.12 <= h && l.every(x => c.measureText(x).width <= w)) return { z, l: l.slice(0, most) }; } };
const lit = d => d.hora >= 2;

function sky(c, w, h, d) {
  const s = SKY[d.hora]; box(c, -40, -40, w + 80, h + 80, lin(c, 0, -10, 0, h, ...s));
  if (d.hora === 3) { c.seed(4); for (let i = 0; i < 40; i++) { c.globalAlpha = 0.3 + c.random() * 0.7; c.beginPath(); c.arc(c.random() * w, c.random() * h * 0.7, 0.4 + c.random() * 0.8, 0, 7); c.fillStyle = "#FFF6DC"; c.fill(); } c.globalAlpha = 1; }
  const x = w - 34, y = 24; const g = c.createRadialGradient(x, y, 2, x, y, 60); g.addColorStop(0, d.hora === 3 ? "rgba(255,244,214,.5)" : "rgba(255,240,190,.75)"); g.addColorStop(1, "rgba(255,230,180,0)"); c.fillStyle = g; c.fillRect(x - 60, y - 60, 120, 120);
}
function garland(c, x, y, w, d) { // farolillos de feria: uno por cada sitio pendiente
  const n = Math.min(d.quedan ?? 0, Math.floor(w / 17)), dip = 4, at = t => y + 4 * dip * t * (1 - t), col = ["#D8382E", "#F7F1E0", "#3E8E4F", "#F4C542", "#2A62B0"];
  c.strokeStyle = "rgba(30,18,28,.85)"; c.lineWidth = 1; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + w / 2, y + 2 * dip, x + w, y); c.stroke();
  for (let i = 0; i < n; i++) { const t = (i + 0.5) / n, px = x + w * t, py = at(t) + 7.5, k = col[i % 5]; if (lit(d)) { const g = c.createRadialGradient(px, py, 2, px, py, 13); g.addColorStop(0, "rgba(255,214,130,.6)"); g.addColorStop(1, "rgba(255,190,90,0)"); c.fillStyle = g; c.fillRect(px - 13, py - 13, 26, 26); }
    c.fillStyle = lin(c, px - 6, 0, px + 6, 0, hex(k, 0.25), hex(k, -0.2)); c.beginPath(); c.ellipse(px, py, 6.2, 5.6, 0, 0, 7); c.fill(); c.strokeStyle = "rgba(60,20,20,.35)"; c.lineWidth = 0.7; c.beginPath(); for (const q of [-3, 0, 3]) { c.moveTo(px - 5.6, py + q); c.lineTo(px + 5.6, py + q); } c.stroke(); c.fillStyle = "#3A2524"; c.fillRect(px - 2.2, py - 6.6, 4.4, 1.6); c.fillRect(px - 2.2, py + 5, 4.4, 1.6); }
}
function balcony(c, cx, y, h, d) {
  const w = 34, x = cx - w / 2, on = lit(d);
  box(c, x - 5, y - 3, w + 10, h + 3, mol(d)[0]); box(c, x - 9, y - 6, w + 18, 3, mol(d)[1]); c.fillStyle = mol(d)[0]; c.beginPath(); c.moveTo(x - 8, y - 6); c.quadraticCurveTo(x, y - 8, x + 3, y - 14); c.lineTo(x + w - 3, y - 14); c.quadraticCurveTo(x + w, y - 8, x + w + 8, y - 6); c.fill(); box(c, x - 1, y - 1, w + 2, h + 1, "#2A1B22");
  box(c, x, y, w, h, on ? lin(c, 0, y, 0, y + h, "#FFE29A", "#F39B3E") : lin(c, x, y, x + w, y + h, "#8FB6C6", "#38576B"));
  for (const s of [0, 1]) { const sx = s ? x + w - 9 : x; box(c, sx, y, 9, h, "#2F6B57"); c.fillStyle = "rgba(10,40,32,.5)"; for (let i = 3; i < h - 2; i += 3) c.fillRect(sx + 1.5, y + i, 6, 1); }
  box(c, cx - 0.8, y, 1.6, h, "#3A2524");
  const by = y + h, bw = w + 22, bx = cx - bw / 2; box(c, bx - 2, by, bw + 4, 4, "#D9C6A4"); box(c, bx - 2, by + 4, bw + 4, 3, "rgba(50,20,20,.3)");
  c.strokeStyle = "#1D1519"; c.lineWidth = 1.2; c.beginPath(); for (let i = 0; i <= 10; i++) { const q = bx + bw * i / 10; c.moveTo(q, by); c.lineTo(q, by - 17); } c.moveTo(bx, by - 17); c.lineTo(bx + bw, by - 17); c.moveTo(bx, by - 13); c.lineTo(bx + bw, by - 13); c.stroke();
  c.seed(cx | 0); for (const [tone, n, r] of [["#2F6A35", 26, 3], ["#549149", 18, 2.3], ["#D92F45", 15, 2], ["#FF7A86", 8, 1.2]]) { c.fillStyle = tone; c.beginPath(); for (let i = 0; i < n; i++) { const q = bx + 3 + c.random() * (bw - 6), v = by - 19 + c.random() * 11; c.moveTo(q + r, v); c.arc(q, v, r, 0, 7); } c.fill(); }
}
function sign(c, x, y, w, h, d) { // retablo de azulejos, o el nombre rotulado en la lona del toldo
  const t = d.sitio ?? "—", font = z => `700 ${z}px noto-serif`, put = (f, X, Y, col) => { c.font = font(f.z); c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = col; f.l.forEach((l, i) => c.fillText(l, X, Y + (i - (f.l.length - 1) / 2) * f.z * 1.1 + f.z * 0.03)); };
  if (esToldo(d)) { const q = lona(d), W = w + 10, X = x - 5, H = h + 3; box(c, X + 5, y + H, W - 10, 4, "rgba(20,5,10,.4)"); c.fillStyle = lin(c, 0, y, 0, y + 11, hex(q, 0.32), hex(q, 0.16)); c.beginPath(); c.moveTo(X + 7, y); c.lineTo(X + W - 7, y); c.lineTo(X + W, y + 11); c.lineTo(X, y + 11); c.fill(); box(c, X, y + 11, W, H - 11, lin(c, 0, y + 11, 0, y + H, hex(q, 0.07), hex(q, -0.14)));
    for (const k of [0.25, 0.5, 0.75]) box(c, X + W * k, y + 11, 1.4, H - 11, "rgba(0,0,0,.12)"); const f = fit(c, t, w - 18, h - 14, 40, 14, 4, font); put(f, x + w / 2 + 1, y + 18 + (H - 11) / 2 + 1.6, claro(q) ? "rgba(255,255,255,.5)" : "rgba(20,4,8,.6)"); put(f, x + w / 2, y + 18 + (H - 11) / 2, d.f ? d.f.letra : "#F8EBCB"); return; }
  if (d.f && d.f.t !== "azulejo") { const q = d.f.fondo; c.layer({ shadowColor: "rgba(20,5,20,.55)", shadowBlur: 5, shadowOffsetX: 1, shadowOffsetY: 3 }, () => box(c, x, y, w, h, hex(q, -0.3))); box(c, x + 2, y + 2, w - 4, h - 4, lin(c, x, y, x, y + h, hex(q, 0.1), q, hex(q, -0.12))); c.strokeStyle = d.f.letra; c.globalAlpha = 0.35; c.lineWidth = 1; c.strokeRect(x + 6.5, y + 6.5, w - 13, h - 13); c.globalAlpha = 1; // cartel pintado
    const f = fit(c, t, w - 30, h - 16, 40, 14, 4, font); put(f, x + w / 2 + 1, y + h / 2 + 1.6, claro(q) ? "rgba(255,255,255,.5)" : "rgba(0,0,0,.5)"); put(f, x + w / 2, y + h / 2, d.f.letra); return; }
  c.layer({ shadowColor: "rgba(30,10,20,.5)", shadowBlur: 5, shadowOffsetX: 1, shadowOffsetY: 3 }, () => box(c, x, y, w, h, "#7A4A24")); const X = x + 2.5, Y = y + 2.5, W = w - 5, H = h - 5; box(c, X, Y, W, H, "#23509C");
  c.strokeStyle = "#F2C23F"; c.lineWidth = 3; c.setLineDash([4, 4]); c.strokeRect(X + 3.6, Y + 3.6, W - 7.2, H - 7.2); c.setLineDash([]); const a = X + 7, b = Y + 7, A = W - 14, B = H - 14; box(c, a, b, A, B, lin(c, a, b, a + A, b + B, "#FFFDF4", "#EFE8D4"));
  c.seed(3); for (let i = 0; i * 19 < A; i++) for (let k = 0; k * 19 < B; k++) box(c, a + i * 19, b + k * 19, Math.min(18.3, A - i * 19), Math.min(18.3, B - k * 19), ["rgba(255,255,255,.35)", "rgba(210,200,175,.22)", "rgba(190,205,225,.2)"][c.random() * 3 | 0]);
  c.strokeStyle = "rgba(35,80,156,.8)"; c.lineWidth = 0.9; c.strokeRect(a + 2.5, b + 2.5, A - 5, B - 5); const f = fit(c, t, A - 26, B - 8, 38, 14, 4, font); put(f, x + w / 2, y + h / 2, "#173F8C"); c.fillStyle = "rgba(255,255,255,.2)"; c.beginPath(); c.moveTo(a, b + B); c.lineTo(a + B * 0.8, b); c.lineTo(a + B * 0.8 + 13, b); c.lineTo(a + 13, b + B); c.fill();
}
function awning(c, x, y, w, h, vh, d) { // lona lisa: sigue al rótulo, o toldo claro bajo el retablo
  const to = esToldo(d), q = to ? lona(d) : d.f && d.f.toldo ? d.f.toldo : "#DAC8A4", Y = y + h, n = Math.max(7, Math.round(w / 15)), s = w / n; c.fillStyle = "rgba(35,12,20,.32)"; c.fillRect(x + 8, Y + vh - 4, w - 14, 11);
  if (to) box(c, x, y, w, h + 1, lin(c, 0, y, 0, Y, hex(q, -0.12), hex(q, -0.02))); else { c.fillStyle = lin(c, 0, y, 0, Y, hex(q, -0.1), hex(q, 0.2)); c.beginPath(); c.moveTo(x + 8, y); c.lineTo(x + w - 8, y); c.lineTo(x + w, Y); c.lineTo(x, Y); c.fill(); for (const k of [0.33, 0.67]) { c.strokeStyle = "rgba(70,45,20,.16)"; c.lineWidth = 2; c.beginPath(); c.moveTo(x + 8 + (w - 16) * k, y); c.lineTo(x + w * k, Y); c.stroke(); } }
  c.fillStyle = lin(c, 0, Y, 0, Y + vh, hex(q, to || d.f && d.f.toldo ? 0.05 : 0.28), hex(q, to || d.f && d.f.toldo ? -0.06 : 0.12)); c.beginPath(); c.moveTo(x, Y); c.lineTo(x + w, Y); c.lineTo(x + w, Y + vh - 4); for (let i = n; i > 0; i--) c.quadraticCurveTo(x + s * (i - 0.5), Y + vh + 4, x + s * (i - 1), Y + vh - 4); c.closePath(); c.fill(); box(c, x, Y - 0.6, w, 1.3, "rgba(30,10,10,.3)");
  const t = d.clase ?? "—", font = z => `600 ${z}px sans-serif-condensed`; let l = t; c.font = font(14.5); if (c.measureText(l).width > w - 20) c.font = font(13); if (c.measureText(l).width > w - 16) l = t.split(" · ")[0]; c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = claro(hex(q, to ? 0 : 0.2)) ? "#3A1612" : "#FBF0D4"; c.fillText(l, x + w / 2, Y + vh / 2 - 1.5, w - 14);
}
function plinth(c, x, y, w, h, d) {
  if (d.f && !d.f.azul) { const p = hex(cal(d), -0.22, d); box(c, x, y, w, h, lin(c, 0, y, 0, y + h, p, hex(p, -0.2))); box(c, x, y - 2, w, 3, mol(d)[0]); return; }
  c.seed(7); const z = 9; box(c, x, y, w, h, "#E9E1CC"); const P = [[], []].map(() => new Path2D()); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
  for (let r = 0; r * z < h; r++) for (let i = 0; i * z < w; i++) { const X = x + i * z, Y = y + r * z; box(c, X + 0.4, Y + 0.4, z - 0.8, z - 0.8, ["#F5EEDC", "#EFE5CC", "#F9F4E6"][c.random() * 3 | 0]); const p = P[(i + r) % 2]; p.moveTo(X + z / 2, Y + 1); p.lineTo(X + z - 1, Y + z / 2); p.lineTo(X + z / 2, Y + z - 1); p.lineTo(X + 1, Y + z / 2); p.closePath(); }
  c.fillStyle = "#23509C"; c.fill(P[0]); c.fillStyle = "#D8942A"; c.fill(P[1]); c.restore(); box(c, x, y - 4, w, 4, "#2F6B57"); box(c, x, y - 4, w, 1, "rgba(255,255,255,.4)");
}
function door(c, x, y, w, h, d) {
  const a = madera(d), on = lit(d), [m, q] = mol(d); box(c, x - 6, y, w + 12, h, m); box(c, x + w + 4, y, 2, h, q); box(c, x - 1, y, w + 2, h, "#1E1218");
  for (const s of [0, 1]) { const X = x + s * w / 2 + 0.8, W = w / 2 - 1.6; box(c, X, y, W, h, lin(c, X, 0, X + W, 0, hex(a, 0.1), hex(a, -0.22)));
    box(c, X + 4, y + 7, W - 8, 21, on ? lin(c, 0, y, 0, y + 27, "#FFE7A6", "#F2963B") : "#53788A"); for (let k = y + 34; k < y + h - 6; k += 24) { box(c, X + 4, k, W - 8, 18, "rgba(0,0,0,.3)"); box(c, X + 5.5, k + 1.5, W - 11, 15, hex(a, 0.07)); } }
  for (const k of [-4, 4]) { c.beginPath(); c.arc(x + w / 2 + k, y + 31, 1.8, 0, 7); c.fillStyle = "#F0C65A"; c.fill(); }
}
function pane(c, x, y, w, h, d) {
  const on = lit(d); box(c, x - 4, y, w + 8, h + 4, "#4A2A22"); box(c, x, y, w, h, on ? lin(c, 0, y, 0, y + h, "#FFE9AE", "#F3A048", "#C9602C") : lin(c, x, y, x + w, y + h, "#A9CBD2", "#456A7C"));
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
  c.fillStyle = on ? "rgba(70,25,18,.75)" : "rgba(30,45,55,.6)"; for (let i = 0, X = x + 6; X < x + w; X += 11, i++) { const H = 12 + (i * 7) % 9; c.beginPath(); c.rect(X, y + h - H, 6, H); c.rect(X + 1.8, y + h - H - 6, 2.4, 7); c.fill(); }
  if (!on) { c.fillStyle = "rgba(255,255,255,.2)"; c.beginPath(); c.moveTo(x + 6, y); c.lineTo(x + 20, y); c.lineTo(x + 2, y + h); c.lineTo(x - 12, y + h); c.fill(); } c.restore(); box(c, x + w / 2 - 1.5, y, 3, h, "#4A2A22");
  c.strokeStyle = "#1B1519"; c.fillStyle = "#1B1519"; const n = Math.round((w + 8) / 9), z = (w + 8) / n; c.lineWidth = 1.5; c.beginPath(); for (let k = 0; k <= n; k++) { c.moveTo(x - 4 + k * z, y + 4); c.lineTo(x - 4 + k * z, y + h + 5); } c.stroke(); c.lineWidth = 2.2; c.beginPath(); for (const k of [y + h * 0.42, y + h * 0.78, y + h + 4]) { c.moveTo(x - 5, k); c.lineTo(x + w + 5, k); } c.stroke(); // reja de nudos
  for (const Y of [y + h * 0.42, y + h * 0.78]) for (let k = 1; k < n; k += 2) { const X = x - 4 + k * z; c.beginPath(); c.moveTo(X - 3, Y); c.lineTo(X, Y - 4); c.lineTo(X + 3, Y); c.lineTo(X, Y + 4); c.fill(); }
  box(c, x - 9, y + h + 5, w + 18, 5, mol(d)[0]); box(c, x - 9, y + h + 9, w + 18, 2, mol(d)[1]);
}
// The number of places left, on a domed enamel plate.
function enamel(c, x, y, w, h, d) {
  c.layer({ shadowColor: "rgba(20,5,20,.55)", shadowBlur: 4, shadowOffsetX: 1, shadowOffsetY: 3 }, () => { c.beginPath(); c.roundRect(x, y, w, h, 7); c.fillStyle = "#F7F2E4"; c.fill(); });
  c.beginPath(); c.roundRect(x + 2.5, y + 2.5, w - 5, h - 5, 5); c.fillStyle = lin(c, x, y, x + w, y + h, "#2F69BE", "#173C86"); c.fill();
  c.strokeStyle = "rgba(255,255,255,.55)"; c.lineWidth = 1.4; c.beginPath(); c.moveTo(x + 7, y + 5); c.quadraticCurveTo(x + w / 2, y + 3.6, x + w - 9, y + 5); c.stroke();
  c.fillStyle = "#FFFDF4"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `800 ${h * 0.46}px noto-serif`; c.fillText(d.quedan == null ? "—" : String(d.quedan), x + w / 2, y + h * 0.36); c.font = "600 13px sans-serif-condensed"; c.fillText(d.quedanDe, x + w / 2, y + h * 0.76, w - 8);
}
// The board that turns the idea over.
function turn(c, x, y, w, h, d) { // loseta esmaltada
  c.layer({ shadowColor: "rgba(20,5,10,.6)", shadowBlur: 6, shadowOffsetX: 1, shadowOffsetY: 4 }, () => { c.beginPath(); c.roundRect(x, y, w, h, 3); c.fillStyle = "#EDE5D0"; c.fill(); }); c.beginPath(); c.roundRect(x, y, w, h, 3); c.fillStyle = lin(c, x, y, x + w, y + h, "#FFFEF7", "#F1E9D4"); c.fill();
  c.strokeStyle = "#23509C"; c.lineWidth = 2.6; c.strokeRect(x + 5, y + 5, w - 10, h - 10); c.strokeStyle = "#F2C23F"; c.lineWidth = 1.2; c.strokeRect(x + 8, y + 8, w - 16, h - 16);
  c.font = `700 ${w < 125 ? 13 : 16}px noto-serif`; c.textBaseline = "middle"; c.textAlign = "left"; const tw = c.measureText(d.otra).width, g = w < 125 ? 16 : 18, X = x + (w - tw - g - 5) / 2, Y = y + h / 2; c.fillStyle = "#173F8C"; c.fillText(d.otra, X + g + 5, Y + 0.5, w - 34);
  c.strokeStyle = "#A02F22"; c.lineWidth = 2.4; c.lineCap = "round"; c.beginPath(); c.arc(X + 8, Y, 6.5, -2.4, 2.1); c.stroke(); c.beginPath(); c.moveTo(X + 1, Y - 9); c.lineTo(X + 2.4, Y - 3.6); c.lineTo(X + 7.4, Y - 5.4); c.stroke(); c.lineCap = "butt";
}
function wall(c, x, y, w, h, d) {
  const p = cal(d), [r, g, b] = rgb(p), k = [0.95, 0.99, 0.74, 0.44][d.hora], cool = [1, 1, 1.03, 1.3][d.hora];
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
  c.shade(x, y, w, h, (X, Y) => { const n = c.noise(X / 26, Y / 26) * 0.05 + c.noise(X / 5, Y / 7) * 0.03 - (Y - y) / h * 0.08 - (X - x) / w * 0.06; return [(r + n) * k, (g + n) * k, (b + n) * k * cool]; }, 4500); c.restore();
}
// The house: bottom up, door zone, awning, sign; what is left above is balcony, bunting and sky.
const lamp = (c, x, y, d) => { c.strokeStyle = "#1D2623"; c.lineWidth = 2; c.beginPath(); c.moveTo(x - 9, y - 4); c.quadraticCurveTo(x - 4, y - 12, x, y - 5); c.stroke(); if (lit(d)) { const g = c.createRadialGradient(x, y + 4, 2, x, y + 4, 34); g.addColorStop(0, "rgba(255,205,115,.8)"); g.addColorStop(1, "rgba(255,180,80,0)"); c.fillStyle = g; c.fillRect(x - 34, y - 30, 68, 68); } c.fillStyle = lit(d) ? "#FFE7A6" : "#E9E3CF"; c.beginPath(); c.moveTo(x - 6, y - 2); c.lineTo(x + 6, y - 2); c.lineTo(x + 4, y + 12); c.lineTo(x - 4, y + 12); c.fill(); c.fillStyle = "#1D2623"; c.beginPath(); c.moveTo(x - 8, y - 2); c.lineTo(x, y - 8); c.lineTo(x + 8, y - 2); c.fill(); c.fillRect(x - 5, y + 12, 10, 2.4); c.fillRect(x - 0.6, y - 2, 1.2, 14); };
function roof(c, x, y, w, d) { // azotea con pretil, pilares y baranda
  const [m, q] = mol(d), k = [0, 0, -0.2, -0.45][d.hora], b = y - 6, n = w > 220 ? 3 : 2; c.strokeStyle = "#1B1519"; c.lineWidth = 1.3; c.beginPath(); for (let i = x + 4; i < x + w; i += 6) { c.moveTo(i, b); c.lineTo(i, b - 12); } c.moveTo(x, b - 12); c.lineTo(x + w, b - 12); c.stroke();
  for (let i = 0; i <= n; i++) { const X = x + i * (w - 15) / n; box(c, X, b - 15, 15, 15, hex(cal(d), k)); box(c, X + 11, b - 15, 4, 15, "rgba(60,30,20,.15)"); box(c, X - 2, b - 18, 19, 4, hex(m, k)); } box(c, x - 4, b, w + 8, 7, lin(c, 0, b, 0, b + 7, hex(m, k), hex(q, k))); box(c, x, b + 7, w, 4, "rgba(60,20,30,.25)");
}
function house(c, x, y, w, h, d, o) {
  const X = x + 12, W = w - 24, dz = o.zone, vh = 22, ah = o.awn ?? 22, sy = y + h - dz - vh - ah, sh = o.sign, st = sy - sh - 3, top = o.top ?? Math.max(y + 32, 0), up = st - top;
  wall(c, x, top, w, y + h - top + 2, d); if (o.top == null) { roof(c, x, top, w, d); }
  if (up > 52 && !(d.f && !d.f.pl)) { const n = w > 260 ? 3 : w > 150 ? 2 : 1, H = Math.min(66, up - 22); for (let i = 0; i < n; i++) balcony(c, x + w * (i + 0.5) / n, st - H - 9, H, d); }
  if (dz > 24) { plinth(c, x, y + h - 26, w, 28, d); if (o.door) { const dw = 58; pane(c, X + 5, sy + ah + vh - 6, W - dw - 26, dz - 30, d); door(c, X + W - dw - 5, sy + ah + vh - 6, dw, dz + 8, d); if (dz > 60) lamp(c, X + W - dw - 22, sy + ah + vh + 16, d); } }
  sign(c, X, st, W, sh, d); awning(c, X - 5, sy, W + 10, ah, vh, d);
  if (lit(d)) { const g = c.createRadialGradient(x + w / 2, st + sh / 2, 10, x + w / 2, st + sh / 2, w * 0.65); g.addColorStop(0, "rgba(255,150,80,.2)"); g.addColorStop(1, "rgba(255,120,80,0)"); c.save(); c.globalCompositeOperation = "screen"; c.fillStyle = g; c.fillRect(x, top, w, y + h - top); c.restore(); }
  if (o.flags) garland(c, x - 2, o.flags, w + 4, d);
}
function cloth(c, x, y, w, h, d) { // la barra: tableros de madera entre listones de acero
  const k = [0.97, 1, 0.86, 0.66][d.hora]; c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
  c.shade(x, y, w, h, (X, Y) => { const g = c.noise(X / 46, Y / 5) * 0.1 + Math.sin(Y / 4 + c.noise(X / 50, Y / 14) * 5) * 0.035, l = Math.max(0, 1 - Math.hypot(X - x - w * 0.42, Y - y - h * 0.35) / (w * 0.9)) * (d.hora > 1 ? 0.24 : 0.06), q = k + g + l; return [0.8 * q, 0.5 * q, 0.19 * q]; }, 4500);
  for (let X = x + 24; X < x + w; X += 92) { box(c, X, y, 7, h, lin(c, X, 0, X + 7, 0, "#7F8587", "#E6EAEB", "#8C9295")); box(c, X + 7, y, 3, h, "rgba(40,15,5,.3)"); } c.restore();
}
const FOOD = {
  carne: (c, r) => { blob(c, r * 0.8, "#7A3014"); for (const [x, y, a] of [[-14, -11, -0.5], [6, 2, -0.35], [16, 18, -0.6]]) { c.save(); c.translate(x, y); c.rotate(a); oval(c, 0, 1.5, 17, 10, "#4B1D10"); oval(c, -1, -1, 15.5, 8.5, lin2(c, "#C9704A", "#8A3B24")); c.strokeStyle = "rgba(60,18,8,.55)"; c.lineWidth = 1.5; c.beginPath(); for (const i of [-7, -1, 5]) { c.moveTo(i, -7); c.lineTo(i + 4, 5); } c.stroke(); c.restore(); } for (let i = 0; i < 6; i++) { const a = 2 + i * 0.32; c.save(); c.translate(Math.cos(a) * r * 0.62, Math.sin(a) * r * 0.6); c.rotate(i * 1.3); box(c, -7, -3, 14, 6, lin(c, 0, -3, 0, 3, "#FFD56E", "#D9942A")); c.restore(); } },
  pez: (c, r) => { blob(c, r * 0.76, "#F1D79C"); c.save(); c.rotate(-0.4); c.fillStyle = "#5B7F92"; c.beginPath(); c.moveTo(24, 0); c.lineTo(42, -13); c.lineTo(38, 0); c.lineTo(42, 13); c.fill(); oval(c, -4, 0, 32, 14, lin(c, 0, -14, 0, 14, "#5F8396", "#A9C0CA", "#F2F5F2")); c.strokeStyle = "rgba(60,90,110,.5)"; c.lineWidth = 1.2; for (let i = -14; i < 18; i += 6) { c.beginPath(); c.arc(i, 0, 9, -1.1, 1.1); c.stroke(); } oval(c, -25, -3, 2.6, 2.6, "#FFF"); oval(c, -25, -3, 1.4, 1.4, "#1C1C24"); c.restore(); oval(c, 20, 25, 11, 11, "#F2CB2E"); oval(c, 20, 25, 9, 9, "#FFF3A6"); },
  hoja: (c, r) => { for (let i = 0; i < 46; i++) { const a = c.random() * 7, q = Math.sqrt(c.random()) * r * 0.72; c.save(); c.translate(Math.cos(a) * q, Math.sin(a) * q); c.rotate(c.random() * 7); oval(c, 0, 0, 13, 6, ["#3F7D32", "#5B9A3C", "#7DB84F", "#A9CF66"][i & 3]); box(c, -11, -0.5, 22, 1, "rgba(255,255,230,.5)"); c.restore(); } for (const [x, y] of [[-18, 8], [12, -16], [19, 14]]) { oval(c, x, y, 8, 8, "#C2301F"); oval(c, x, y, 5.6, 5.6, "#F0705A"); } },
  olla: (c, r) => { oval(c, 0, 0, r * 0.84, r * 0.84, "#9C4A1E"); oval(c, 0, 1, r * 0.77, r * 0.77, lin2(c, "#EBA14E", "#C96D28")); for (let i = 0; i < 40; i++) { const a = c.random() * 7, q = Math.sqrt(c.random()) * r * 0.66; oval(c, Math.cos(a) * q, Math.sin(a) * q, 5, 3.8, i % 3 ? "#F6D795" : "#8E3A1C"); } },
  salsa: (c, r) => { oval(c, 0, 0, r * 0.68, r * 0.68, "#FFFDF4"); oval(c, 0, 0, r * 0.57, r * 0.57, lin2(c, "#F6D871", "#DDA62F")); c.strokeStyle = "#FFF6CC"; c.lineWidth = 4; c.lineCap = "round"; c.beginPath(); for (let i = 0; i < 40; i++) { const a = i * 0.36, q = i * r * 0.0115; c.lineTo(Math.cos(a) * q, Math.sin(a) * q); } c.stroke(); c.lineCap = "butt"; },
  dulce: (c, r) => { c.save(); c.rotate(-0.2); c.fillStyle = "#7E4125"; c.beginPath(); c.moveTo(-34, 14); c.lineTo(28, 20); c.lineTo(28, 4); c.lineTo(-34, 2); c.fill(); c.fillStyle = lin2(c, "#FFF7EE", "#F3C9B8"); c.beginPath(); c.moveTo(-34, 2); c.lineTo(20, -22); c.quadraticCurveTo(30, -12, 28, 4); c.fill(); for (const [x, y] of [[2, -8], [14, -12], [18, -3]]) { oval(c, x, y, 5, 5, "#B81E40"); oval(c, x - 1.5, y - 1.7, 1.4, 1.4, "#FFB9C4"); } c.restore(); },
  oliva: (c, r) => { blob(c, r * 0.78, "#B9432A"); c.save(); c.rotate(-0.15); for (const [y, h, a] of [[12, 13, "#5A2540"], [3, 9, "#A9492A"], [-6, 9, "#5A2540"]]) box(c, -27, y, 54, h, a); box(c, -29, -19, 58, 14, lin(c, 0, -19, 0, -5, "#FFEDB8", "#EBC877")); for (const x of [-17, 2, 16]) oval(c, x, -13, 6, 3.4, "#C97F31"); c.restore(); for (const [x, y] of [[-26, 24], [8, 33], [30, 20]]) { oval(c, x, y, 5, 4.4, "#33233A"); oval(c, x - 1.4, y - 1.4, 1.3, 1.1, "#A895B5"); } },
  vacio: () => {},
};
const oval = (c, x, y, a, b, f) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, a, b, 0, 0, 7); c.fill(); }, lin2 = (c, a, b) => lin(c, -20, -20, 20, 20, a, b);
const blob = (c, r, f) => { c.fillStyle = f; c.beginPath(); for (let i = 0; i <= 24; i++) { const a = i / 24 * 6.283, q = r * (1 + 0.09 * Math.sin(a * 3 + 1) + 0.05 * Math.sin(a * 5)); c.lineTo(Math.cos(a) * q, Math.sin(a) * q); } c.fill(); };
function plate(c, x, y, r, d) {
  const k = FOOD[d.platoTipo] ? d.platoTipo : "olla", ink = { carne: "#23509C", pez: "#1D7F8C", hoja: "#23509C", olla: "#2F7D4A", salsa: "#8F1D2C", dulce: "#C9607C", oliva: "#23509C", vacio: "#23509C" }[k];
  c.layer({ shadowColor: "rgba(40,5,10,.6)", shadowBlur: 10, shadowOffsetX: 4, shadowOffsetY: 7 }, () => oval(c, x, y, r, r, "#EDE4D0"));
  c.save(); c.beginPath(); c.arc(x, y, r, 0, 7); c.clip(); c.shade(x - r, y - r, 2 * r, 2 * r, (X, Y) => { const q = Math.hypot(X - x, Y - y) / r, u = ((X - x) + (Y - y)) / r / 1.4, e = q > 0.92 ? -0.12 * u : q > 0.7 ? 0.05 * -u : q > 0.62 ? 0.16 * u : 0.02 * u, s = Math.max(0, 1 - Math.hypot(X - x + r * 0.55, Y - y + r * 0.6) / (r * 0.34)) ** 2 * 0.16; const v = 0.95 + e + s; return [v, v * 0.98, v * 0.93]; }, 2600); c.restore();
  c.save(); c.translate(x, y); c.strokeStyle = ink; c.lineWidth = 1.6; c.beginPath(); c.arc(0, 0, r * 0.945, 0, 7); c.stroke(); c.lineWidth = 0.8; c.beginPath(); c.arc(0, 0, r * 0.715, 0, 7); c.stroke();
  const n = 18; for (let i = 0; i < n; i++) { c.save(); c.rotate(i / n * 6.283); c.translate(0, -r * 0.83); oval(c, 0, 0, 2.4, 5, ink); oval(c, -4.6, 1.5, 1.4, 3, hex(ink, 0.3)); oval(c, 4.6, 1.5, 1.4, 3, hex(ink, 0.3)); c.restore(); }
  const s = r / 56; c.scale(s, s); c.seed(9); FOOD[k](c, 48); if (k !== "vacio" && k !== "dulce") for (let i = 0; i < 12; i++) { const a = c.random() * 7, q = c.random() * 32; c.save(); c.translate(Math.cos(a) * q, Math.sin(a) * q); c.rotate(a * 3); oval(c, 0, 0, 3, 1.4, i % 2 ? "#4C8A35" : "#79B254"); c.restore(); }
  c.restore(); c.strokeStyle = "rgba(255,255,255,.75)"; c.lineWidth = r * 0.035; c.lineCap = "round"; c.beginPath(); c.arc(x, y, r * 0.9, 3.5, 4.4); c.stroke(); c.lineCap = "butt";
}
function label(c, x, y, w, h, d) {
  const path = (o = 0) => { c.seed(12); c.beginPath(); c.moveTo(x + o, y + 2 + o); for (let i = 1; i <= 12; i++) c.lineTo(x + w * i / 12 + o, y + c.random() * 3 + o); for (let i = 1; i <= 6; i++) c.lineTo(x + w - c.random() * 2.4 + o, y + h * i / 6 + o); for (let i = 11; i >= 0; i--) c.lineTo(x + w * i / 12 + o, y + h - c.random() * 3.4 + o); c.closePath(); };
  c.layer({ shadowColor: "rgba(40,5,10,.55)", shadowBlur: 5, shadowOffsetX: 1, shadowOffsetY: 3 }, () => { path(); c.fillStyle = "#FFFAEC"; c.fill(); }); path(); c.fillStyle = lin(c, x, y, x + w, y + h, "#FFFCF1", "#F1E5C9"); c.fill();
  const font = z => `700 ${z}px noto-serif`, room = Math.floor((h - 8) / 14.6); let s = d.plato ?? "—"; c.font = font(13); if (wrap(c, s, w - 18).length > room) s = s.split(" (")[0]; while (wrap(c, s, w - 18).length > room && s.includes(" ")) s = s.replace(/…$/, "").split(" ").slice(0, -1).join(" ") + "…"; const f = fit(c, s, w - 18, h - 8, 22, 13, room, font); c.font = font(f.z); c.fillStyle = "#3A1620"; c.textAlign = "center"; c.textBaseline = "middle"; f.l.forEach((l, i) => c.fillText(l, x + w / 2, y + h / 2 + (i - (f.l.length - 1) / 2) * f.z * 1.12, w - 12));
}
const edge = (c, x, y, w) => { box(c, x, y - 5, w, 5, "rgba(25,8,14,.35)"); box(c, x, y, w, 5, lin(c, 0, y, 0, y + 5, "#F4F6F6", "#A3A9AB")); box(c, x, y + 5, w, 5, lin(c, 0, y + 5, 0, y + 10, "#C9804A", "#6E3517")); box(c, x, y + 10, w, 3, "rgba(30,10,5,.35)"); for (let X = x + 26; X < x + w; X += 78) { box(c, X, y + 2, 9, 10, lin(c, 0, y + 2, 0, y + 12, "#FBE39A", "#B77F22")); } };

function large(c, w, h, d) {
  const T = h - 132, sg = Math.min(54, 50 + (h - 300) * 0.2); sky(c, w, T, d);
  house(c, 14, 0, w - 28, T, d, { zone: Math.min(60, 46 + (h - 300) * 0.4), door: true, sign: sg, awn: 24, flags: 6 }); enamel(c, 30, T - 48, 78, 44, d);
  cloth(c, -40, T, w + 80, 175, d); edge(c, -40, T, w + 80); plate(c, 70, T + 67, 58, d); label(c, 122, T + 12, w - 138, 58, d); turn(c, 146, h - 58, w - 162, 48, d);
}
function wide(c, w, h, d) {
  const L = Math.round(w * 0.57), sg = Math.min(74, h - 104); sky(c, L, h, d); wall(c, -40, 24, L + 40, h + 40, d); box(c, -40, 20, L + 40, 5, mol(d)[0]); front2(c, L, h, d, sg);
  cloth(c, L, -40, w - L + 40, h + 80, d); box(c, L - 6, -40, 6, h + 80, lin(c, L - 6, 0, L, 0, "rgba(25,8,14,0)", "rgba(25,8,14,.5)")); box(c, L, -40, 2.5, h + 80, "rgba(255,250,235,.85)");
  const R = (h - 66) * 0.5, X = L + (w - L) / 2; plate(c, X + 8, R - 6, R + 8, d); label(c, L + 10, h - 62 - 56, w - L - 24, 54, d); turn(c, L + 10, h - 61, w - L - 25, 47, d);
}
function front2(c, L, h, d, sg) { // the shop front without its roof, for the narrow frames
  const zone = 50, ah = 20, vh = 22, sy = h - zone - vh - ah; plinth(c, -40, h - 24, L + 40, 70, d); door(c, L - 74, sy + ah + vh - 6, 54, zone + 40, d); sign(c, 12, sy - sg - 2, L - 26, sg, d); awning(c, 7, sy, L - 16, ah, vh, d); enamel(c, 22, h - zone - 4, 82, 42, d); garland(c, -4, 2, L, d);
}
function small(c, w, h, d) {
  if (d.turno === "mesa") { cloth(c, -40, -40, w + 80, h + 80, d); plate(c, w / 2, h * 0.27, h * 0.33, d); label(c, 14, h - 124, w - 28, 62, d); turn(c, 14, h - 58, w - 28, 48, d); return; }
  const sg = h - 58 - 44 - 22; sky(c, w, 60, d); wall(c, -40, 20, w + 80, h + 60, d); box(c, -40, 16, w + 80, 5, mol(d)[0]); plinth(c, -40, h - 40, w + 80, 80, d); sign(c, 12, 20, w - 24, sg, d); awning(c, 7, 22 + sg, w - 14, 20, 22, d); garland(c, -4, 0, w + 8, d); turn(c, 14, h - 58, w - 28, 48, d);
}
function tall(c, w, h, d) {
  const T = h - 176, sg = Math.min(84, T - 58); sky(c, w, T, d); wall(c, -40, 24, w + 80, T, d); box(c, -40, 20, w + 80, 5, mol(d)[0]);
  const zone = Math.max(6, Math.min(56, T - 150)), sy = T - zone - 42; if (sy - sg > 88) { balcony(c, 46, 36, sy - sg - 48, d); balcony(c, w - 46, 36, sy - sg - 48, d); } if (zone > 40) { plinth(c, -40, T - 18, w + 80, 20, d); enamel(c, 14, T - zone + 6, 82, 42, d); door(c, w - 66, T - zone - 4, 46, zone + 4, d); } sign(c, 12, sy - sg - 2, w - 24, sg, d); awning(c, 7, sy, w - 14, 20, 22, d); garland(c, -4, 2, w + 8, d);
  cloth(c, -40, T, w + 80, 220, d); edge(c, -40, T, w + 80); plate(c, w / 2, T + 50, 56, d); label(c, 14, T + 62, w - 28, 54, d); turn(c, 14, h - 58, w - 28, 48, d);
}
function flat(c, w, h, d) {
  const L = w - 124; if (d.turno === "mesa") { cloth(c, -40, -40, w + 80, h + 80, d); plate(c, 18, h / 2, h * 0.52, d); label(c, 42, 14, L - 38, h - 28, d); }
  else { wall(c, -40, -40, w + 80, h + 80, d); plinth(c, -40, h - 18, w + 80, 58, d); sign(c, 12, 8, L - 6, h - 58, d); awning(c, 7, h - 48, L + 4, 14, 22, d); }
  turn(c, w - 112, (h - 48) / 2, 100, 48, d);
}
function places(frame, w, h, d) {
  if (frame === "large") return [{ name: "otra", x: 146, y: h - 58, w: w - 162, h: 48 }, { name: "sitio", x: 26, y: 30, w: w - 52, h: h - 132 - 34 }, { name: "receta", x: 12, y: h - 126, w: w - 26, h: 66 }];
  if (frame === "wide") { const L = Math.round(w * 0.57); return [{ name: "otra", x: L + 10, y: h - 61, w: w - L - 25, h: 47 }, { name: "sitio", x: 16, y: 16, w: L - 26, h: h - 32 }, { name: "receta", x: L + 10, y: 16, w: w - L - 26, h: h - 82 }]; }
  if (frame === "tall") return [{ name: "otra", x: 14, y: h - 58, w: w - 28, h: 48 }, { name: "sitio", x: 16, y: 16, w: w - 32, h: h - 176 - 20 }, { name: "receta", x: 12, y: h - 172, w: w - 24, h: 110 }];
  const it = d.turno === "mesa" ? "receta" : "sitio"; return frame === "small" ? [{ name: "otra", x: 14, y: h - 58, w: w - 28, h: 48 }, { name: it, x: 16, y: 16, w: w - 32, h: h - 80 }] : [{ name: "otra", x: w - 112, y: (h - 48) / 2, w: 100, h: 48 }, { name: it, x: 16, y: 16, w: w - 136, h: h - 32 }];
}

;return { GROUND, small, wide, tall, large, flat, front, places };
  })(); })();
  // The frame that suits the cell: its width, its least and its most height. What is left of the cell shows the ground around it, which fades into GROUND.
  const FRAMES = { small: [170, 160, 200], wide: [340, 160, 200], tall: [170, 300, 400], large: [340, 300, 400], flat: [260, 96, 96] };
  return {
    GROUND: art.GROUND,
    painted(ctx, d, says, nodeFor = () => null) {
      const { width: W, height: H } = ctx, name = H < 135 && W > 1.6 * H ? 'flat' : W < (W > 1.6 * H ? 285 : 300) ? (H > 1.5 * W ? 'tall' : 'small') : H > 0.72 * W ? 'large' : 'wide';
      const [w, least, most] = FRAMES[name], k = Math.min(W / w, H / least), h = Math.round(Math.min(H / k, most)), left = (W / k - w) / 2, top = (H / k - h) / 2;
      const key = JSON.stringify({ ...d, now: undefined }), told = (place, node) => (globalThis.__place?.(place, !!node), node);
      const all = art.places(name, w, h, d), shown = Math.max(0, ...all.map(one => new Set(all.flatMap(other => (other.name === one.name ? other.index ?? [] : []))).size));
      // All sizes share state.from. Try item 0 first: a size that holds the whole list has no place to page, and shows it from there.
      if (ctx.atFirst && !(ctx.atFirst.fits = shown >= d.total && !all.some(one => /^more$/.test(one.name)))) return null;
      if (!ctx.atFirst && ctx.state?.from > 0 && widget.actions?.more) { const atFirst = {}, whole = widget.render({ ...ctx, atFirst, state: { ...ctx.state, from: 0 } }); if (atFirst.fits) return whole; }
      if (typeof says === 'function') says = says(shown);
      const sheet = (props, draw) => Painting(Modifier.size(W, H), { viewport: [W / k, H / k], ...props }, c => { c.translate(left, top); draw(c); });
      const fade = c => {
        for (let i = 0; i < 64; i++) c.restore();
        for (const [x, y, u, v, ...box] of left > 30 ? [[-8, 0, -38, 0, -left, 0, left, h], [w + 8, 0, w + 38, 0, w, 0, left, h]] : top > 30 ? [[0, -8, 0, -38, 0, -top, w, top], [0, h + 8, 0, h + 38, 0, h, w, top + 1]] : []) {
          c.fillStyle = c.createLinearGradient(x, y, u, v); c.fillStyle.addColorStop(0, 'transparent'); c.fillStyle.addColorStop(1, art.GROUND); c.fillRect(...box);
        }
      };
      return CompositionLocalProvider(LocalLayoutDirection.provides(LayoutDirection.Ltr), Box(Modifier.fillMaxSize().background(art.GROUND),
        sheet({ key, contentDescription: says }, c => { c.fillStyle = art.GROUND; c.fillRect(-left, -top, W / k, H / k); c.save(); c.fillStyle = '#000'; art[name](c, w, h, Object.defineProperty({ ...d }, 'now', { enumerable: false, get() { throw new Error('only front() reads d.now'); } })); fade(c); }),
        art.front && sheet({}, c => art.front(c, name, w, h, d)),
        all.map(({ x, y, w, h, size, ...place }) => told(place.name, nodeFor({ ...place, shown, size: size && size * k, m: Modifier.absoluteOffset((left + x) * k, (top + y) * k).size(w * k, h * k) })))));
    },
  };
})();
// LIVE PART: all below
const DAY = 86400000;
const dayAt = (year, month, day) => Date.UTC(year, month - 1, day) / DAY;
const FORMATS = new Map(), formatOf = (locale, options) => { const key = locale + JSON.stringify(options); if (!FORMATS.has(key)) FORMATS.set(key, new Intl.DateTimeFormat(locale, options)); return FORMATS.get(key); };
const dayOf = (when, zone) => {  
  if (typeof when === "string" && /^\d{4}-\d{2}-\d{2}([T ][\d:.]+)?$/.test(when)) return dayAt(+when.slice(0, 4), +when.slice(5, 7), +when.slice(8, 10));
  if (typeof when === "number" && Math.abs(when) < 1e7) return when;  
  const date = new Date(typeof when === "number" && when >= 1e9 && when < 4e9 ? when * 1000 : when ?? NaN), p = {};  
  if (isNaN(date)) return NaN;
  for (const { type, value } of formatOf("en-US", { timeZone: zone, year: "numeric", month: "numeric", day: "numeric" }).formatToParts(date)) p[type] = +value;
  return dayAt(p.year, p.month, p.day);
};
const count = (n, one, many = one + "s") => n + " " + (+n === 1 ? one : many);
const midnights = (now, n = 3) => Array.from({ length: n }, (_, i) => { const d = new Date(now); return { at: new Date(d.getFullYear(), d.getMonth(), d.getDate() + i + 1).getTime() + 1000, state: {} }; });
// Comida: propone un sitio por visitar y una receta. Solo lee; los cambios se hacen en la aplicación.
const FEED = "https://script.google.com/macros/s/DIRECCION_DEL_SCRIPT/exec", APP = "https://salvagzpr.github.io/sitios-y-recetas/";
const clean = l => (Array.isArray(l) ? l : []).filter(x => x && x.id && x.n).slice(0, 45).map(x => ({ id: String(x.id), n: String(x.n), cat: String(x.cat ?? ""), dir: String(x.dir ?? ""), ...(x.f ? { f: String(x.f).slice(0, 500) } : {}) }));
const llano = t => String(t ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const corta = (t, n) => { if (t.length <= n) return t; const c = t.slice(0, n - 1), i = c.lastIndexOf(" "); return (i > n / 2 ? c.slice(0, i) : c) + "…"; };
// El mismo reparto por palabras de la categoría que usa la aplicación (TIPOS en js/dibujos.js).
const CLASES = [[/sushi|asi|japon|chin|thai|corea/, "sushi"], [/hamburg/, "burger"], [/ital|pizz|pasta/, "pizza"], [/ques/, "queso"], [/terraz|cerve|copas/, "jarra"], [/mexic|taco/, "taco"], [/grieg|arab|turc|liban/, "oliva"], [/pesc|marisc/, "pez"], [/carne|asad|parrill/, "carne"], [/veg|verdur|ensalad/, "hoja"], [/dulc|cafe|postre|helad|desayun/, "dulce"], [/tapa|tradic|arroz/, "tapa"]];
const deSitio = x => (CLASES.find(([r]) => r.test(llano(x.cat))) ?? [0, "otro"])[1];
const dePlato = x => { const n = llano(x.n), k = llano(x.cat); return /carne|solomillo|pollo|cerdo|ternera|cordero/.test(k + " " + n) && !/berenjena|musaca|bechamel/.test(n) ? "carne" : /calabac|tomate|lechuga|ensalad|verdur|veget/.test(n + " " + k) ? "hoja" : /berenjena|musaca|lasan/.test(n) ? "oliva" : /pesc|marisc|pez|almej|gamba/.test(k + " " + n) ? "pez" : /salsa|vinagret|alino/.test(k + " " + n) ? "salsa" : /dulc|postre|tarta|bizcoch/.test(k + " " + n) ? "dulce" : /grieg|ital|pasta/.test(k) ? "oliva" : "olla"; };
// Salida y puesta del sol del día en Sevilla (error de pocos minutos): 0 amanecer, 1 día, 2 atardecer, 3 noche.
const sol = ms => { const day = Math.floor(ms / 86400000), n = (day - Math.floor(Date.UTC(new Date(ms).getUTCFullYear(), 0, 1) / 86400000)) + 1, b = 2 * Math.PI * (n - 81) / 364, dec = 0.4093 * Math.sin(2 * Math.PI * (n - 80) / 365.25), eq = 9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b), noon = day * 86400000 + (720 + 5.98 * 4 - eq) * 60000, half = Math.acos(-Math.tan(0.6525) * Math.tan(dec)) / Math.PI * 720 * 60000 + 200000; return [noon - half, noon + half]; };
const MIN = 60000, cortes = ms => { const [a, b] = sol(ms); return [[a - 25 * MIN, 0], [a + 45 * MIN, 1], [b - 45 * MIN, 2], [b + 25 * MIN, 3]]; };
const fase = now => [...cortes(now - 86400000), ...cortes(now)].filter(x => x[0] <= now).pop()[1];
const turno = (ctx, s = ctx.state) => {
  const day = dayOf(ctx.now, ctx.timeZone), k = day + s.skip, P = s.places ?? [], R = s.dishes ?? [], una = ctx.size === "small" || ctx.height < 160;
  const mesa = una && R.length > 0 && (k % 2 === 1 || !P.length), at = una ? Math.floor(k / 2) : k;
  return { P, R, mesa, place: P[at % (P.length || 1)], dish: R[at % (R.length || 1)] };
};
// Rasgos de la fachada real, si se conocen. Solo se admiten colores y valores conocidos.
const real = x => { let f; try { f = JSON.parse(x?.f); } catch { return null; } const c = (v, d) => /^#[0-9a-f]{6}$/i.test(v) ? v : d, R = f?.rot ?? {}; if (!f || !c(R.f)) return null;
  return { t: ["toldo", "cartel", "pared", "azulejo"].includes(R.t) ? R.t : "cartel", fondo: R.f, letra: c(R.l, "#FFF6E0"), pared: f.lad === "rojo" ? "#B8693F" : f.lad === "claro" ? "#D9B384" : c(f.pared, "#F6EFDF"), mol: c(f.mol, "#C9C2B4"), puerta: c(f.puerta, "#5A3320"), toldo: c(f.toldo, ""), azul: f.zoc === "azulejo", pl: Number(f.pl) || 0, x: typeof R.x === "string" ? R.x.slice(0, 24) : "" }; };
const view = ctx => {
  const { P, mesa, place, dish } = turno(ctx), listo = !!ctx.state.places, town = place?.dir ? place.dir.split(",").pop().replace(/\b\d{5}\b/, "").trim() : "";
  const f = real(place);
  return { f, sitio: place ? f?.x || corta(place.n, 37) : listo ? "Todo visitado" : null, clase: place ? corta([place.cat || "Por visitar", town].filter(Boolean).join(" · "), 41) : listo ? "Añada otro sitio" : null, tipo: place ? deSitio(place) : "otro", quedan: listo ? P.length : null, quedanDe: "por visitar", hora: fase(ctx.now), plato: dish ? corta(dish.n, 44) : listo ? "Sin recetas" : null, platoTipo: dish ? dePlato(dish) : "vacio", turno: mesa ? "mesa" : "calle", otra: "Otra idea" };
};
const ficha = x => APP + (x ? "?id=" + encodeURIComponent(x.id) : "");

widget = {
  initialState: { places: null, dishes: [], seen: 0, skip: 0 },
  refreshMinutes: 120,
  async load(ctx) {
    const r = await fetch(FEED); if (!r.ok) throw new Error("respuesta " + r.status);
    const o = await r.json(); if (!o.ok || !Array.isArray(o.sitios)) throw new Error("respuesta no válida");
    ctx.state.places = clean(o.sitios); ctx.state.dishes = clean(o.recetas); ctx.state.seen = Number(o.vistos) || 0;
  },
  actions: { another(ctx) { ctx.state.skip = (ctx.state.skip + 1) % 9973; } },
  timeline(ctx) { // otra propuesta cada día y la luz de cada hora
    return [...midnights(ctx.now, 2), ...cortes(ctx.now), ...cortes(ctx.now + 86400000)].map(x => ({ at: Array.isArray(x) ? x[0] + 1000 : x.at, state: {} })).filter(x => x.at > ctx.now).sort((a, b) => a.at - b.at).slice(0, 7);
  },
  render(ctx) {
    const d = view(ctx), { mesa, place, dish } = turno(ctx), una = ctx.size === "small" || ctx.height < 160;
    const calle = d.sitio ? (place ? "Sitio para comer: " + place.n + ", " + d.clase + ". " + count(d.quedan, "sitio") + " por visitar" : d.sitio) : "Sitios para comer, sin datos todavía", plato = dish ? "Receta: " + dish.n : "Sin recetas todavía";
    return painted(ctx, d, una ? (mesa ? plato : calle) : calle + ". " + plato, ({ name, m }) =>
      name === "otra" ? (place || dish ? Box(m.clickable(action("another")).semantics({ contentDescription: "Otra idea" })) : Box(m.clickable(openUrl(APP)).semantics({ contentDescription: "Abrir la aplicación" })))
      : name === "sitio" ? Box(m.clickable(openUrl(ficha(place))).semantics({ contentDescription: place ? "Abrir " + place.n : "Abrir los sitios" }))
      : name === "receta" ? Box(m.clickable(openUrl(dish ? ficha(dish) : APP + "?v=recetas")).semantics({ contentDescription: dish ? "Abrir la receta " + dish.n : "Abrir las recetas" })) : null);
  },
};
