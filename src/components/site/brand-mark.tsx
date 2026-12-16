export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 100 124"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M50 4C78 38 96 60 96 78A46 46 0 1 1 4 78C4 60 22 38 50 4Z" fill="var(--brand-sun)" />
      <path
        d="M50 20C72 48 84 64 84 78A34 34 0 1 1 16 78C16 64 28 48 50 20Z"
        fill="var(--brand-sky)"
      />
      <path
        d="M50 34C66 56 74 68 74 78A24 24 0 1 1 26 78C26 68 34 56 50 34Z"
        fill="var(--brand-sun)"
      />
      <path
        d="M50 50C60 64 64 72 64 78A14 14 0 1 1 36 78C36 72 40 64 50 50Z"
        fill="var(--brand-sky)"
      />
    </svg>
  );
}
