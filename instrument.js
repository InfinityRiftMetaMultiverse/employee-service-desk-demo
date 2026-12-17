const views = {
  "employee-service-desk": [
    "Employee requests",
    "Time off & equipment",
    "#ffc58c",
    "Requests",
    "See how remaining leave and purchase limits change the handoff.",
  ],
};
function instrument(p, k, selected = -1) {
  const [title, label, a] = views[p.slug],
    st = {},
    rs = p.rows,
    results = rs.map((r) => p.f(r, k, st)),
    ink = "#e7eef6",
    muted = "#9aafbf",
    tone = (i) =>
      ({ auto: a, block: "#ff918c", review: "#ffd887" })[results[i].r];
  const text = (x, y, t, c = ink, z = 13, anchor = "start") =>
      `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${z}" fill="${c}">${t}</text>`,
    line = (x, y, u, v, c = muted, w = 1, d = "") =>
      `<path d="M${x} ${y}L${u} ${v}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${d}" stroke-linecap="round"/>`,
    box = (x, y, w, h, c = a, r = 4) =>
      `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`,
    dot = (x, y, r, c = a) =>
      `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`,
    each = (f) =>
      rs
        .map((r, i) => {
          let y = 30 + 34 * i;
          return `<g data-point="${i}" opacity="${selected < 0 || i === selected ? 1 : 0.54}">${f(r, i, y)}</g>`;
        })
        .join(""),
    arc = (x, y, v, r = 25) =>
      `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${a}" stroke-width="6" transform="rotate(-90 ${x} ${y})" pathLength="100" stroke-dasharray="${v} 100"/>`;
  let art = "";

  art = each(
    (r, i, y) =>
      text(8, y + 4, r.id, muted) +
      text(
        79,
        y + 4,
        r.d
          ? r.d + " days requested"
          : r.p
            ? "Equipment · $" + r.p
            : "Security request",
      ) +
      (r.d
        ? Array.from({ length: 9 }, (_, j) =>
            box(
              238 + j * 14,
              y - 7,
              10,
              14,
              j < r.d ? tone(i) : j < r.left ? "#536477" : "#212d39",
            ),
          ).join("")
        : text(
            365,
            y + 4,
            r.p ? "Limit $" + k : "Restricted",
            tone(i),
            13,
            "end",
          )),
  );
  return `<svg viewBox="0 0 380 194" role="img" aria-label="${label}">${art}</svg>`;
}
