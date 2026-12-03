import type { Metadata } from 'next';

// The dashboard is private: keep it out of Google.
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function AdminRoot({ children }: { children: React.ReactNode }) {
  return children;
}
