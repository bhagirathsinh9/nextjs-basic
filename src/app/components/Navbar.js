'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const pathname = usePathname()

  return (
    <nav className="bg-white text-black px-6 py-4 flex gap-6 items-center justify-center">
      <Link
        href="/"
        className={pathname === '/' ? 'underline' : ''}
      >
        Home
      </Link>

      <Link
        href="/about"
        className={pathname === '/about' ? 'underline' : ''}
      >
        About
      </Link>
    </nav>
  )
}
