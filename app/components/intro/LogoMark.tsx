/**
 * LogoMark — "Cl∞ts" wordmark.
 *
 * The ∞ Unicode character is fully crawlable by Google.
 * aria-label="Cloots" ensures screen-readers and search engines
 * understand the brand name correctly.
 */

interface LogoMarkProps {
  /** px size for the text — controls everything proportionally */
  size?: number;
  className?: string;
}

export default function LogoMark({ size = 72, className = '' }: LogoMarkProps) {
  return (
    <span
      aria-label="Cloots"
      role="img"
      className={`logo-mark inline-flex items-center select-none ${className}`}
      style={{ fontSize: size, lineHeight: 1 }}
    >
      <span className="logo-text">Cl</span>
      <span className="logo-infinity" aria-hidden="true" style={{ fontSize: size * 1.35 }}>∞</span>
      <span className="logo-text">ts</span>
    </span>
  );
}
