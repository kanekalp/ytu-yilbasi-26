// components/ui/WavySeparator.js
export default function WavySeparator({ color, className = "" }) {
  return (
    <svg
      className={`w-full h-auto ${className}`}
      viewBox="0 0 1440 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
    >
      <path
        d="M0 50 Q 72 0 144 50 T 288 50 T 432 50 T 576 50 T 720 50 T 864 50 T 1008 50 T 1152 50 T 1296 50 T 1440 50 V 100 H 0 V 50 Z"
        fill={color}
      />
    </svg>
  );
}