export function MarqueeTicker({ text }) {
  const items = [0, 1, 2, 3];

  return (
    <div className="marquee-strip" aria-label={text}>
      <div className="marquee-track">
        {[0, 1].map((dup) => (
          <div key={dup} className="marquee-group" aria-hidden={dup === 1}>
            {items.map((idx) => (
              <span key={idx} className="marquee-item heading-md">
                {text}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
