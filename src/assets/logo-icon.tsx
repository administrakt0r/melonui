export default function LogoIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M8 24c0 13.255 10.745 24 24 24s24-10.745 24-24H8Z"
        fill="#10B981"
      />
      <path
        d="M14 24c0 9.941 8.059 18 18 18s18-8.059 18-18H14Z"
        fill="#FB7185"
      />
      <circle cx="24" cy="31" r="2.1" fill="#0A0A0A" />
      <circle cx="32" cy="34.5" r="2.1" fill="#0A0A0A" />
      <circle cx="40" cy="31" r="2.1" fill="#0A0A0A" />
      <path
        d="M8 24h48"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
