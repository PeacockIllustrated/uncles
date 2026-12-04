// The brand's three motifs: diamond, hairline rule, section title band.

export function Diamond({ className = '' }: { className?: string }) {
  return <span className={`dia ${className}`} aria-hidden="true" />;
}

export function Band({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`band ${className}`}>
      <span className="band-line" />
      <Diamond />
      <span className="band-text">{children}</span>
      <Diamond />
      <span className="band-line r" />
    </div>
  );
}

// Double hairline frame with diamond corners, at page scale.
export function Frame() {
  return (
    <div className="frame" aria-hidden="true">
      <span className="frame-c tl" />
      <span className="frame-c tr" />
      <span className="frame-c bl" />
      <span className="frame-c br" />
    </div>
  );
}
