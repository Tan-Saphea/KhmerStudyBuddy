// A template re-mounts on every navigation, so the entry animation replays per page.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-in">{children}</div>;
}
