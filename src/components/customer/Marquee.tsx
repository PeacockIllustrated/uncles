// A slow ribbon of the signature names between the hero and the menu.
export default function Marquee({ words }: { words: string[] }) {
  if (!words.length) return null;
  const run = [...words, ...words, ...words];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((k) => (
          <div className="marquee-run" key={k}>
            {run.map((w, i) => (
              <span key={i} className={i % 2 ? 'o' : ''}>
                {w}
                <i className="dia" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
