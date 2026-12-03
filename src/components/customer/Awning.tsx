// The striped shop awning with its scalloped hem: mallard and cream, the
// way an Italian deli front reads from across the street.
export default function Awning({ flip = false }: { flip?: boolean }) {
  return <div className={`awning${flip ? ' flip' : ''}`} aria-hidden="true" />;
}
