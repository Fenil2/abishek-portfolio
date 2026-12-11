// Dark red shade at the top of a section, so it eases in from the section above
// instead of starting on a hard black edge. Layer it over the section's own background:
//   style={{ background: `${sectionTopShade}, #000000` }}
export const sectionTopShade =
  'linear-gradient(to bottom, #1a0303 0px, rgba(26, 3, 3, 0.6) 115px, transparent 288px)';
