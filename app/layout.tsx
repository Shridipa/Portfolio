import type { Metadata } from 'next';
import './globals.css';
import { Inter } from 'next/font/google';
import { Navbar } from '../components/navbar';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'Shridipa Dhar — AI Research & Machine Learning',
  description: 'Shridipa Dhar — machine learning engineer, research consultant and student leader working across research, quantitative modelling and applied AI.',
  keywords: ['AI Research Engineer','Machine Learning Engineer','WorldQuant','Cyveon Systems','Indian Statistical Institute','KIIT'],
  metadataBase: new URL('https://portfolio-shridipas-projects.vercel.app'),
  openGraph: {
    title: 'Shridipa Dhar — AI Research & Machine Learning',
    description: 'Research, machine learning engineering, quantitative thinking and technical leadership.',
    type: 'website'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} bg-background text-text antialiased`}>
        <Navbar />
        <main className="w-full flex flex-col pb-0 pt-20">
          {children}
        </main>
      </body>
    </html>
  );
}
