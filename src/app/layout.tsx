import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Task Force — Property Management',
  description: 'Task Force PM Platform — KSA & Canada',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
