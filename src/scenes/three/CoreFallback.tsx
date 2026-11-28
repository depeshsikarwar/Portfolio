export function CoreFallback() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 flex items-center justify-end overflow-hidden opacity-25 md:pr-16"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 420 420"
        className="h-[340px] w-[340px] md:h-[460px] md:w-[460px]"
        fill="none"
      >
        <rect x="70" y="70" width="280" height="280" rx="16" stroke="#27272a" strokeWidth="1.5" />
        <polygon
          points="210,55 345,132 345,288 210,365 75,288 75,132"
          stroke="#d4b483"
          strokeWidth="1.5"
          strokeDasharray="6 4"
        />
        <polygon
          points="210,110 296,160 296,260 210,310 124,260 124,160"
          fill="#101013"
          stroke="#d6d2c8"
          strokeWidth="1.5"
        />
        <rect x="175" y="175" width="70" height="70" rx="8" fill="#18181d" stroke="#b39567" strokeWidth="1.5" />
        <circle cx="210" cy="210" r="10" fill="#d4b483" />
      </svg>
    </div>
  );
}
