'use client'

import { useState } from 'react'

export interface FooterLink {
  label: string
  href: string
}

export interface FooterSection {
  title: string
  links: FooterLink[]
}

export interface SocialLink {
  name: string
  href: string
  icon: 'linkedin' | 'facebook' | 'instagram' | 'github'
}

const footerSections: FooterSection[] = [
  {
    title: 'Services',
    links: [
      { label: 'Custom applications', href: '/services/custom-applications' },
      { label: 'Process automation', href: '/services/process-automation' },
      { label: 'Business websites', href: '/services/business-websites' },
      { label: 'System integrations', href: '/services/system-integrations' },
      { label: 'MVPs and prototypes', href: '/services/mvps-and-prototypes' },
      { label: 'AI agents for business', href: '/services/ai-agents' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About us', href: '/about' },
      { label: 'How we work', href: '/how-we-work' },
      { label: 'Careers', href: '/careers' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Projects', href: '/projects' },
      { label: 'Interactive demo', href: '/demo' },
      { label: 'Guides', href: '/guides' },
      { label: 'FAQ', href: '/faq' },
    ],
  },
]

const legalLinks: FooterLink[] = [
  { label: 'Terms of use', href: '/terms-of-use' },
  { label: 'Privacy policy', href: '/privacy-policy' },
  { label: 'How we use cookies', href: '/cookies' },
]

const socialLinks: SocialLink[] = [
  { name: 'LinkedIn', href: 'https://linkedin.com', icon: 'linkedin' },
  { name: 'Facebook', href: 'https://facebook.com', icon: 'facebook' },
  { name: 'Instagram', href: 'https://instagram.com', icon: 'instagram' },
  { name: 'GitHub', href: 'https://github.com', icon: 'github' },
]

const availableLanguages: string[] = ['English', 'Polski', 'Deutsch']

const footerCta = {
  title: 'Ready to build something great?',
  description: "Tell us about your project and let's ship it together.",
  buttonLabel: 'Get in touch',
  buttonHref: '/contact',
}

export function useFooter() {
  const [isLanguageMenuOpen, setIsLanguageMenuOpen] = useState(false)
  const [currentLanguage, setCurrentLanguage] = useState(availableLanguages[0] ?? 'English')

  function toggleLanguageMenu() {
    setIsLanguageMenuOpen((prev) => !prev)
  }

  function selectLanguage(lang: string) {
    setCurrentLanguage(lang)
    setIsLanguageMenuOpen(false)
  }

  return {
    footerSections,
    legalLinks,
    socialLinks,
    availableLanguages,
    footerCta,
    isLanguageMenuOpen,
    currentLanguage,
    toggleLanguageMenu,
    selectLanguage,
  }
}
