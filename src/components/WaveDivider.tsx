export function WaveDivider({ flip = false, color = "#F8FAFD", className = "" }: { flip?: boolean; color?: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      className={`block w-full h-[60px] ${flip ? "rotate-180" : ""} ${className}`}
      aria-hidden="true"
    >
      <path
        d="M0,32 C240,80 480,80 720,48 C960,16 1200,16 1440,48 L1440,80 L0,80 Z"
        fill={color}
      />
    </svg>
  );
}
