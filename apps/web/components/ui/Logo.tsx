/** Friendly green robot with a graduation cap. */
export function Logo({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label="ដៃគូសិក្សា AI">
      <path d="M32 6 6 17l26 11 26-11L32 6Z" fill="#0F172A" />
      <path d="M16 24v8c0 3 7 6 16 6s16-3 16-6v-8l-16 7-16-7Z" fill="#0F172A" />
      <path d="M56 18v12" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="10" y="30" width="44" height="26" rx="10" fill="#059669" />
      <circle cx="23" cy="43" r="5" fill="#fff" />
      <circle cx="41" cy="43" r="5" fill="#fff" />
      <circle cx="24" cy="44" r="2.4" fill="#0F172A" />
      <circle cx="42" cy="44" r="2.4" fill="#0F172A" />
      <path d="M27 51c3 2 7 2 10 0" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    </svg>
  );
}
