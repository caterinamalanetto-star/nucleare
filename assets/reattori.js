/* Illustrazioni SVG di centrali (torre di raffreddamento con vapore, edificio reattore).
   Uso: Reattore.tower(d3Selection, {x, y, w, fill, stroke, steam, dashed, delay, ink}) con x al centro e y alla base. */
(function () {
  var TOWER = "M0,1 C0.18,0.8 0.2,0.5 0.17,0.3 C0.16,0.18 0.13,0.08 0.12,0 L0.88,0 C0.87,0.08 0.84,0.18 0.83,0.3 C0.8,0.5 0.82,0.8 1,1 Z";
  var DOME = "M0,1 L0,0.5 C0,0.15 0.28,0 0.5,0 C0.72,0 1,0.15 1,0.5 L1,1 Z";
  function scaled(d, w, h) {
    return d.replace(/(-?[\d.]+),(-?[\d.]+)/g, function (m, a, b) { return (a * w).toFixed(2) + "," + (b * h).toFixed(2); });
  }
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function tower(parent, o) {
    var w = o.w || 24, h = w * 1.1;
    var g = parent.append("g").attr("class", "n-tower" + (o.dashed ? " n-ghost" : "") + (o.cls ? " " + o.cls : ""))
      .attr("transform", "translate(" + (o.x - w / 2) + "," + (o.y - h) + ")");
    var p = g.append("path").attr("d", scaled(TOWER, w, h));
    if (o.dashed) {
      p.style("fill", "none").style("stroke", o.stroke || "var(--grey-3)").style("stroke-width", 1.2).style("stroke-dasharray", "2.5 2");
    } else {
      p.style("fill", o.fill || "var(--blue-1)");
      if (o.stroke) p.style("stroke", o.stroke).style("stroke-width", o.strokeWidth || 1.2);
    }
    if (o.steam !== false && !o.dashed) {
      var col = o.ink || "var(--ink-2)";
      var rise = -Math.max(8, w * 0.5);
      [[0.45, 0.16, 0], [0.58, 0.12, 1.5]].forEach(function (s, i) {
        g.append("circle").attr("class", "n-steam").attr("cx", w * s[0]).attr("cy", -w * 0.1).attr("r", Math.max(1.8, w * s[1] * 1.15))
          .style("fill", col).style("--rise", rise + "px")
          .style("animation-delay", ((o.delay || 0) + s[2]) + "s");
      });
    }
    return g;
  }

  function dome(parent, o) {
    var w = o.w || 24, h = w * 0.8;
    var g = parent.append("g").attr("class", "n-dome").attr("transform", "translate(" + (o.x - w / 2) + "," + (o.y - h) + ")");
    g.append("path").attr("d", scaled(DOME, w, h)).style("fill", o.fill || "var(--blue-1)");
    return g;
  }

  /* centrale completa: torre + edificio reattore, per illustrazioni più grandi */
  function plant(parent, o) {
    var w = o.w || 60;
    var g = parent.append("g").attr("class", "n-plant").attr("transform", "translate(" + o.x + "," + o.y + ")");
    tower(g, { x: -w * 0.2, y: 0, w: w * 0.55, fill: o.fill, steam: o.steam, delay: o.delay, ink: o.ink });
    dome(g, { x: w * 0.28, y: 0, w: w * 0.36, fill: o.fill2 || o.fill });
    return g;
  }

  window.Reattore = { tower: tower, dome: dome, plant: plant, reduced: reduced };
})();
