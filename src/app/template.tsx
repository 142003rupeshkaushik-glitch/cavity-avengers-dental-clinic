/** Short, CSS-only page entrance on every navigation (disabled for reduced motion). */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-in">{children}</div>;
}
