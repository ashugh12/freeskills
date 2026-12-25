export function Mark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="#17171b" />
      <g fill="#fff">
        <rect x="7" y="7" width="8" height="8" rx="2.5" />
        <rect x="17" y="7" width="8" height="8" rx="2.5" opacity=".75" />
        <rect x="7" y="17" width="8" height="8" rx="2.5" opacity=".75" />
        <rect x="17" y="17" width="8" height="8" rx="2.5" opacity=".45" />
      </g>
    </svg>
  );
}
