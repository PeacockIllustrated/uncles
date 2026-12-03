// Static mallard ground with two soft blooms. No scroll work, no blending:
// it paints once and costs nothing while scrolling.
export default function AmbientBackground() {
  return <div className="ambient" aria-hidden="true" />;
}
