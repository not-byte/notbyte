'use client'

import Link from 'next/link'
import { useFooter } from '@/hooks/useFooter'
import { useMouseGlow } from '@/hooks/useMouseGlow'
import { FooterCta } from './FooterCta'
import { FooterLanguageSelector } from './FooterLanguageSelector'
import { FooterNavigation } from './FooterNavigation'
import { FooterSocials } from './FooterSocials'
import { NotbyteLogo } from './icons'

export function NotbyteFooter() {
  const { legalLinks } = useFooter()
  const { glowStyle } = useMouseGlow()

  return (
    <footer className="flex w-full flex-col" style={glowStyle}>
      <div className="relative w-full h-px bg-gray-stroke-500" aria-hidden="true">
        <div className="footer-border-glow absolute inset-0 pointer-events-none" />
      </div>

      <div className="w-full px-4 md:px-[84px]">
        <div className="relative w-full px-6 py-[53px] border-x border-gray-stroke-500 flex flex-col md:flex-row justify-between items-start gap-[27px]">
          <div className="footer-border-glow absolute -left-px inset-y-0 w-px pointer-events-none" aria-hidden="true" />
          <div className="footer-border-glow absolute -right-px inset-y-0 w-px pointer-events-none" aria-hidden="true" />

          <Link href="/" className="inline-flex shrink-0" aria-label="notbyte home">
            <NotbyteLogo />
          </Link>

          <div className="flex flex-col lg:flex-row items-start gap-12 lg:gap-16">
            <FooterNavigation />
            <FooterCta />
          </div>
        </div>
      </div>

      <div className="relative w-full h-px bg-gray-stroke-500" aria-hidden="true">
        <div className="footer-border-glow absolute inset-0 pointer-events-none" />
      </div>

      <div className="w-full px-4 md:px-[84px]">
        <div className="relative w-full p-6 border-x border-gray-stroke-500 flex flex-col md:flex-row justify-between items-start md:items-center gap-[26px]">
          <div className="footer-border-glow absolute -left-px inset-y-0 w-px pointer-events-none" aria-hidden="true" />
          <div className="footer-border-glow absolute -right-px inset-y-0 w-px pointer-events-none" aria-hidden="true" />

          <div className="flex flex-wrap justify-start items-center gap-6">
            <p className="text-light-gray-500 text-xs font-normal text-center">
              Copyright <span className="font-medium">©</span>️ notbyte. All rights reserved.
            </p>
            <ul className="flex justify-center items-center gap-2">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-light-gray-500 text-xs font-normal underline transition-colors duration-150 hover:text-periwinkle-100"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap justify-start items-center gap-6">
            <FooterSocials />
            <FooterLanguageSelector />
          </div>
        </div>
      </div>
    </footer>
  )
}
