import type { Metadata } from 'next';
import '@fontsource/ibm-plex-sans-arabic/400.css';
import '@fontsource/ibm-plex-sans-arabic/600.css';
import '@fontsource/reem-kufi/600.css';
import '../globals.css';

export const metadata: Metadata = { title: 'لوحة التحكم — EGYPT Beyond Time', robots: { index: false, follow: false } };

export default function AdminRoot({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="min-h-screen bg-night">{children}</body>
    </html>
  );
}
