'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Subscribe', href: '/subscribe' },
  { label: 'Workshops', href: '/workshops' },
  { label: 'The Desk', href: '/submit' },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-[#E6DFD3]/80 bg-[#FCFBF9]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="inline-block h-2.5 w-2.5 rotate-45 border border-[#C5A059] bg-[#FAF0F2] transition-transform group-hover:rotate-90" />
          <span className="font-serif text-xl font-semibold tracking-wide text-[#23272A]">
            The Atelier of Verse
          </span>
        </Link>

        <nav className="flex items-center gap-2 sm:gap-6">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wider uppercase transition-all ${
                  active
                    ? 'btn-gold'
                    : 'text-[#4A5056] hover:bg-[#EEF4EF] hover:text-[#23272A]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
