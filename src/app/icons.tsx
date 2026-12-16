type IconName =
  | "spark"
  | "question"
  | "compare"
  | "calculator"
  | "book"
  | "layers"
  | "check"
  | "close"
  | "uncertain"
  | "arrow";

export function Icon({
  name,
  className,
}: {
  name: IconName;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {name === "spark" && (
        <>
          <path d="m12 2 1.9 6.1L20 10l-6.1 1.9L12 18l-1.9-6.1L4 10l6.1-1.9L12 2Z" />
          <path d="M19 17v5m-2.5-2.5h5M4 17v3m-1.5-1.5h3" />
        </>
      )}
      {name === "question" && (
        <>
          <path d="M20 11.5a8 8 0 0 1-8 8 8.5 8.5 0 0 1-3.2-.6L4 20l1.1-4.8A8 8 0 1 1 20 11.5Z" />
          <path d="M9.5 9a2.5 2.5 0 0 1 5 0c0 1.5-2.5 2-2.5 3.5M12 16h.01" />
        </>
      )}
      {name === "compare" && (
        <>
          <path d="M4 8h16m-4-4 4 4-4 4M20 16H4m4-4-4 4 4 4" />
        </>
      )}
      {name === "calculator" && (
        <>
          <rect x="5" y="2.5" width="14" height="19" rx="2.5" />
          <path d="M8 7.5h8M8 12h1m3 0h1m3 0h.01M8 16h1m3 0h1m3 0h.01" />
        </>
      )}
      {name === "book" && (
        <>
          <path d="M12 5c-2.2-1.5-5-1.8-8-1v15c3-.8 5.8-.5 8 1 2.2-1.5 5-1.8 8-1V4c-3-.8-5.8-.5-8 1ZM12 5v15" />
          <path d="M6.5 8.5c1.2-.1 2.2.1 3 .5M14.5 9c.8-.4 1.8-.6 3-.5" />
        </>
      )}
      {name === "layers" && (
        <>
          <path d="m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5" />
        </>
      )}
      {name === "check" && (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="m8 12 2.7 2.7L16 9.4" />
        </>
      )}
      {name === "close" && (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="m9 9 6 6m0-6-6 6" />
        </>
      )}
      {name === "uncertain" && (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M9.5 9a2.5 2.5 0 0 1 5 0c0 1.5-2.5 2-2.5 3.5M12 16h.01" />
        </>
      )}
      {name === "arrow" && <path d="M4 12h16m-6-6 6 6-6 6" />}
    </svg>
  );
}
