// Animated shopping cart SVG loader modeled after the uploaded cart reference GIF.
// Renders inline (inside a page/card) by default, or as a centered screen overlay when overlay={true}.
export default function CartLoader({ label = "Loading…", sublabel = "", overlay = false, size = 84 }) {
  const height = Math.round(size * 0.84);
  const content = (
    <div className="cart-loader-box" role="status" aria-live="polite" aria-busy="true">
      <div className="cart-loader-badge" aria-hidden="true">
        <svg
          className="cart-svg"
          width={size}
          height={height}
          viewBox="0 0 100 84"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Animated road ticks underneath the wheels */}
          <g className="cart-track" strokeLinecap="round" strokeWidth="3.2">
            <line className="cart-dash d1" x1="18" y1="78" x2="34" y2="78" />
            <line className="cart-dash d2" x1="48" y1="78" x2="72" y2="78" />
            <line className="cart-dash d3" x1="82" y1="78" x2="92" y2="78" />
          </g>

          {/* Main cart body that tilts/rocks and bounces as it rolls */}
          <g className="cart-body">
            {/* Handle + outer basket frame */}
            <path
              d="M9 14H19.5C21.6 14 23.4 15.5 23.8 17.6L31.2 52.8C31.6 54.9 33.4 56.4 35.6 56.4H75.2C77.3 56.4 79.2 55 79.7 52.9L86 28.4C86.6 25.9 84.7 23.5 82.1 23.5H25.2"
              stroke="var(--brand)"
              strokeWidth="7.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Three vertical basket slats that compress upward into dots mid-roll */}
            <line className="cart-slat s1" x1="40.5" y1="33.5" x2="40.5" y2="46.5" stroke="var(--brand)" strokeWidth="6.6" strokeLinecap="round" />
            <line className="cart-slat s2" x1="54.5" y1="33.5" x2="54.5" y2="46.5" stroke="var(--brand)" strokeWidth="6.6" strokeLinecap="round" />
            <line className="cart-slat s3" x1="68.5" y1="33.5" x2="68.5" y2="46.5" stroke="var(--brand)" strokeWidth="6.6" strokeLinecap="round" />
          </g>

          {/* Wheels with gentle bounce */}
          <circle className="cart-wheel w1" cx="38.5" cy="68.5" r="5.6" fill="var(--brand)" />
          <circle className="cart-wheel w2" cx="72" cy="68.5" r="5.6" fill="var(--brand)" />

          {/* Subtle saffron motion sparkle behind the handle */}
          <circle className="cart-spark" cx="11" cy="28" r="2.6" fill="var(--saffron)" />
        </svg>
      </div>
      {label && <p className="cart-loader-label">{label}</p>}
      {sublabel && <p className="cart-loader-sub">{sublabel}</p>}
    </div>
  );

  if (overlay) {
    return <div className="cart-loader-overlay">{content}</div>;
  }
  return <div className="cart-loader-inline">{content}</div>;
}
