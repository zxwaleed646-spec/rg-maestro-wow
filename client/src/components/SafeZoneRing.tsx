/* Tactical Broadcast style note: the ring is the brand's recurring safe-zone signal, used sparingly around high-value information. */
type SafeZoneRingProps = { label?: string; className?: string };

export function SafeZoneRing({ label, className = "" }: SafeZoneRingProps) {
  return (
    <div className={`safe-zone-wrap ${className}`} aria-hidden="true">
      <div className="safe-zone-ring">
        <i className="ring-line" />
        <i className="ring-line two" />
        <i className="ring-line three" />
      </div>
      {label ? <span className="zone-label">{label}</span> : null}
    </div>
  );
}

export function OrbitMark({ label = "ZONE LOCKED" }: { label?: string }) {
  return (
    <div className="feature-orbit" aria-hidden="true">
      <i className="orbit-center" />
      <span className="orbit-label">{label}</span>
    </div>
  );
}
