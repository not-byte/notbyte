'use client'

import { useFooter, type SocialLink } from '@/hooks/useFooter'
import {
  FacebookIcon,
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
} from './icons'

const socialIconMap: Record<SocialLink['icon'], () => React.JSX.Element> = {
  linkedin: LinkedInIcon,
  facebook: FacebookIcon,
  instagram: InstagramIcon,
  github: GitHubIcon,
}

export function FooterSocials() {
  const { socialLinks } = useFooter()

  return (
    <div className="flex justify-center items-center gap-2">
      {socialLinks.map((social) => {
        const Icon = socialIconMap[social.icon]
        return (
          <a
            key={social.name}
            href={social.href}
            aria-label={social.name}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center transition-opacity duration-150 hover:opacity-80"
          >
            <Icon />
          </a>
        )
      })}
    </div>
  )
}
