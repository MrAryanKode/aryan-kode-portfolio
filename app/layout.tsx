import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Aryan Kode — Developer & Product Builder',
  description: 'I turn ambitious ideas into thoughtful digital products. Explore projects in AI, cybersecurity, desktop experiences and developer tools.',
  metadataBase: new URL('https://mraryankode.vercel.app'),
  openGraph: { title: 'Aryan Kode — Developer & Product Builder', description: 'Building ideas into reality.', type: 'website' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
