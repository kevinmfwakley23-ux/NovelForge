import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: "Author's Forge",
  description: 'A focused writing studio for serious authors.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
