'use client'

import Link from 'next/link'
import { useFooter } from '@/hooks/useFooter'

export function FooterNavigation() {
  const { footerSections } = useFooter()

  return (
    <nav
      className="flex flex-wrap md:flex-nowrap justify-start md:justify-end items-start gap-9"
      aria-label="Footer navigation"
    >
      {footerSections.map((section) => (
        <div
          key={section.title}
          className="inline-flex flex-col justify-start items-start gap-3.5"
        >
          <h2 className="text-light-gray-500 text-sm font-normal">
            {section.title}
          </h2>
          <ul className="flex flex-col justify-start items-start gap-2">
            {section.links.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-periwinkle-100 text-base font-medium transition-opacity duration-150 hover:opacity-80"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  )
}
