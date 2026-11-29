

export type LegalSection = {
  title: string
  paragraphs: string[]
  items?: string[]
}

export const legalLastUpdated = 'November 28, 2026'

export const termsSections: LegalSection[] = [
  {
    title: '1. Acceptance of Terms',
    paragraphs: [
      'By accessing and using ClashZone, you agree to comply with these Terms of Use. If you do not agree with these terms, please discontinue using the website.',
    ],
  },
  {
    title: '2. Purpose of the Website',
    paragraphs: [
      'ClashZone is an independent informational and educational reference website dedicated to Clash of Clans.',
      'It is developed as a personal learning project and is intended to provide an organized way to explore game-related information.',
    ],
  },
  {
    title: '3. Intellectual Property',
    paragraphs: [
      "ClashZone's original website code, design, and independently created content belong to their respective creators.",
      'Clash of Clans, including its name, characters, artwork, images, logos, and other associated intellectual property, belongs to Supercell and its respective owners.',
      'ClashZone does not claim ownership of third-party intellectual property displayed on the website.',
    ],
  },
  {
    title: '4. Acceptable Use',
    paragraphs: ['Users agree not to:'],
    items: [
      'Use the website for unlawful purposes.',
      'Attempt to disrupt, damage, or compromise the website.',
      'Misrepresent ClashZone as an official Supercell website.',
      'Redistribute original website content without appropriate permission.',
    ],
  },
  {
    title: '5. Accuracy of Information',
    paragraphs: [
      'ClashZone aims to provide useful and organized game information. However, game content, statistics, and mechanics may change as the game receives updates.',
      'We do not guarantee that all information is always complete, accurate, or up to date.',
    ],
  },
  {
    title: '6. External Links',
    paragraphs: [
      'ClashZone may provide links to third-party websites and services for reference purposes.',
      'We are not responsible for the content, availability, policies, or practices of external websites.',
    ],
  },
  {
    title: '7. Changes to the Website and Terms',
    paragraphs: [
      'ClashZone may be updated, modified, or discontinued as development progresses.',
      'These Terms of Use may also be revised when necessary. Updated terms will be published on this page.',
    ],
  },
]

export const privacySections: LegalSection[] = [
  {
    title: '1. Introduction',
    paragraphs: [
      'Your privacy matters. This Privacy Policy explains how information may be handled when you access and use ClashZone.',
    ],
  },
  {
    title: '2. Information Collection',
    paragraphs: [
      'ClashZone does not currently require users to register an account or submit personal information to browse the website.',
      "However, the website's hosting provider or other infrastructure services may automatically process technical information, such as IP addresses, browser details, device information, and server logs, for security and operational purposes.",
    ],
  },
  {
    title: '3. Cookies and Tracking',
    paragraphs: [
      'ClashZone does not intentionally use tracking technologies for advertising or user profiling.',
      'Third-party services used to host or operate the website may have their own cookie and data collection practices.',
    ],
  },
  {
    title: '4. Third-Party Services',
    paragraphs: [
      'ClashZone may use third-party libraries, services, and game information sources to support its features and display content.',
      'These third-party services operate under their own privacy policies and terms.',
    ],
  },
  {
    title: '5. Data Security',
    paragraphs: [
      'Reasonable measures are taken to maintain the website and protect its operation. However, no online service or internet transmission can be guaranteed to be completely secure.',
    ],
  },
  {
    title: '6. Changes to This Policy',
    paragraphs: [
      'This Privacy Policy may be updated as ClashZone develops, introduces new features, or changes the services it uses.',
      'Any revisions will be published on this page.',
    ],
  },
  {
    title: '7. Contact',
    paragraphs: [
      'For privacy-related questions or concerns, you may contact the developer through the contact links provided on the About page.',
    ],
  },
]
