// Concentric ring + checkmark shopping bag illustration matching the Figma hero banner.
export default function HeroBagArt({ compact = false }) {
  return (
    <div className={"hero-bag-art" + (compact ? " compact" : "")} aria-hidden="true">
      <svg viewBox="0 0 280 280" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="140" cy="140" r="126" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
        <circle cx="140" cy="140" r="98" stroke="rgba(255,255,255,0.14)" strokeWidth="1.5" />
        <circle cx="140" cy="140" r="70" fill="rgba(255,255,255,0.10)" />
        {/* Accent orbital dots matching Figma */}
        <circle cx="230" cy="54" r="5" fill="#f5a623" />
        <circle cx="48" cy="212" r="4.2" fill="#b7c6ff" />
        {/* White outlined shopping bag */}
        <g stroke="#ffffff" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M122 117V106C122 96.059 130.059 88 140 88C149.941 88 158 96.059 158 106V117" />
          <path d="M106 117H174L167 173C166.3 178.7 161.5 183 155.8 183H124.2C118.5 183 113.7 178.7 113 173L106 117Z" />
          <path d="M128 150.5L136.5 159L153 142" />
        </g>
      </svg>
    </div>
  );
}
