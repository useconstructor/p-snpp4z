import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: 'Project 1788200943761',
  description: 'A serene yoga studio website for Breathe Space featuring class schedules, instructor profiles, and online booking with a grounded, wellness-focused aesthetic.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body style={{ backgroundColor: '#F5F0EB', margin: 0 }}>
        {children}
      </body>
    </html>
  );
}
