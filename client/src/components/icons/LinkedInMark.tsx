export default function LinkedInMark({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <circle cx="4" cy="4" r="2.25" />
      <path d="M2 8h4v14H2zM9 8h4v1.9c.9-1.4 2.3-2.2 4.3-2.2 3.5 0 4.7 2.4 4.7 6V22h-4v-7.6c0-2-.6-3.1-2.3-3.1-1.8 0-2.7 1.3-2.7 3.4V22H9z" />
    </svg>
  );
}
