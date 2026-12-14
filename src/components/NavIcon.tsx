// Matching path commands let the SVG interpolate real outlines on hover and focus.
const shapes = {
  work: [
    "M2 7L2 5L9 5L11 7L22 7L22 19L2 19Z M2 19L3 10L21 10L22 19",
    "M2 7L2 4L9 4L11 6L20 6L20 19L2 19Z M2 19L5 9L23 9L20 19",
  ],
  about: [
    "M12 3C17 3 17 11 12 11C7 11 7 3 12 3Z M4 21C4 11 20 11 20 21",
    "M15 2C20 2 20 10 15 10C10 10 10 2 15 2Z M5 21C6 13 22 10 21 21",
  ],
  contact: [
    "M2 6L12 6L22 6L22 19L2 19Z M2 6L12 14L22 6",
    "M2 9L12 2L22 9L22 21L2 21Z M2 9L12 16L22 9",
  ],
};

export function NavIcon({ kind, label, href, onNavigate }: {
  kind: keyof typeof shapes;
  label: string;
  href: string;
  onNavigate: () => void;
}) {
  const [rest, active] = shapes[kind];
  const morph = (link: HTMLAnchorElement) => {
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      link.querySelector("animate")?.beginElement();
    }
  };
  return (
    <a href={href} className="nav-icon-link" onClick={onNavigate}
      onPointerEnter={event => morph(event.currentTarget)}
      onFocus={event => morph(event.currentTarget)}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d={rest}>
          <animate attributeName="d" values={rest + ";" + active + ";" + rest}
            dur="0.85s" begin="indefinite" />
        </path>
      </svg>
      {label}
    </a>
  );
}
