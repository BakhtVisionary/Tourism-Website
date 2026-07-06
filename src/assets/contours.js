// Topographic contour-line pattern, encoded as a data-URI SVG background.
// Used sparingly (hero + footer) as the site's signature visual motif —
// echoes elevation-map contour lines from trekking/expedition maps.
export const contourPattern = (stroke = "%231b2a2e", opacity = 0.08) =>
  `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400' viewBox='0 0 400 400'%3E%3Cg fill='none' stroke='${stroke}' stroke-width='1' opacity='${opacity}'%3E%3Cpath d='M-20 60 Q 100 20, 200 60 T 420 60'/%3E%3Cpath d='M-20 110 Q 100 70, 200 110 T 420 110'/%3E%3Cpath d='M-20 160 Q 100 200, 200 160 T 420 160'/%3E%3Cpath d='M-20 210 Q 100 250, 200 210 T 420 210'/%3E%3Cpath d='M-20 280 Q 100 240, 200 280 T 420 280'/%3E%3Cpath d='M-20 330 Q 100 370, 200 330 T 420 330'/%3E%3C/g%3E%3C/svg%3E")`;
