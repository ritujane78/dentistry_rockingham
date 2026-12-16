export default function Logo({ className = "h-7 w-7" }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      {/* Circular green background */}
      <circle cx="20" cy="20" r="20" fill="#1F4D3A" />

      {/* Mountain outline */}
      <path
        d="M2 27 L16 2 L31 27 L35 20 L39 27"
        fill="none"
        stroke="#F4F7F1"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Smiling face */}
      <g fill="none" stroke="#F4F7F1" strokeWidth="1.8">
        <circle cx="16" cy="19" r="8" />

        {/* Smile */}
        <path
          className="smile-line"
          d="M12 21 Q16 26 20 21"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}
