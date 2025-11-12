'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';

export default function Home() {
  const pathname = usePathname();
  const containerClass = clsx('container', { 'dark-mode': pathname === '/dark-mode' });

  return (
    <main className={containerClass}>
      <h1>Home</h1>
      <p>
        Dark mode activates when you navigate to <code>/dark-mode</code>. Light mode is used on
        <code> /light-mode</code> and other routes.
      </p>

      <div className="btn-row">
        <Link href="/dark-mode" className="btn">Dark-Mode</Link>
        <Link href="/light-mode" className="btn">Light-Mode</Link>
      </div>
    </main>
  );
}