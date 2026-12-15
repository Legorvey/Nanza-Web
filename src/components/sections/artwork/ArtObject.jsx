// Placement, assembly and pointer depth each have their own coordinate space.
export function ArtObject({ name, placement, compact, depth, children }) {
  return (
    <g className={compact ? 'art-placement' : 'art-placement art-wide'}
      style={{ '--placement': placement, '--compact': compact }}>
      <g data-art-object={name}>
        <g data-art-depth={depth}>{children}</g>
      </g>
    </g>
  );
}
