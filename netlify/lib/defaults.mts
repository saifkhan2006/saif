// The portfolio content that shipped before the admin dashboard existed.
// It is shown until the first save from /admin, so the live site looks exactly
// the same before and after the dashboard is introduced.
import type { SiteContent } from './types.mts'

export const DEFAULT_CONTENT: SiteContent = {
  revision: 0,
  updatedAt: null,
  profile: {
    name: 'Mr Saif',
    eyebrow: 'SEO Executive · Digital Growth',
    intro:
      'I’m an SEO Executive at Infoican Technology and a BCA student at Invertis University. I’m focused on improving website visibility through thoughtful SEO, keyword research and website optimization.',
    bio: 'I am a BCA student at Invertis University and currently working as an SEO Executive at Infoican Technology. I enjoy learning how search engines work and applying SEO practices to help websites become more discoverable. I’m continuously developing my skills and documenting my professional journey.',
    photo: null,
    photoNote: 'Replace this placeholder with your profile photo',
    highlights: [
      { label: 'Education', value: 'BCA' },
      { label: 'University', value: 'Invertis University' },
      { label: 'Current role', value: 'SEO Executive' },
      { label: 'Company', value: 'Infoican Technology' },
    ],
    footerText: 'SEO Executive Portfolio',
  },
  seo: {
    title: 'Mr Saif | SEO Executive Portfolio',
    description:
      'Mr Saif is an SEO Executive at Infoican Technology, a BCA student at Invertis University, and a digital marketing enthusiast focused on search visibility and organic growth.',
    ogTitle: 'Mr Saif | SEO Executive',
    ogDescription: 'SEO Executive passionate about search visibility, website optimization and organic growth.',
    canonicalUrl: '',
  },
  experience: [
    {
      title: 'SEO Executive',
      organization: 'Infoican Technology',
      period: '25 May 2026 – Present',
      description:
        'Working on SEO activities including on-page optimization, off-page SEO, technical SEO, keyword research and Google Search Console. Responsibilities and achievements will be updated as my experience grows.',
    },
  ],
  education: [
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      school: 'Invertis University',
      period: 'Present',
      description: 'Building a foundation in computing and technology while developing practical digital marketing and SEO skills.',
    },
  ],
  skills: ['On-Page SEO', 'Off-Page SEO', 'Technical SEO', 'Keyword Research', 'Google Search Console'],
  projectsNote:
    'My project case studies and SEO work samples will be added here. I’ll include project goals, the work completed, tools used and measurable results where available. No results or client work are claimed until verified.',
  projects: [],
  certificates: [],
  workSamples: [],
  contact: {
    email: 'saifkhanmohd505@gmail.com',
    phone: '',
    linkedin: 'https://www.linkedin.com/in/er-saif-khan-614b67348/',
    location: '',
    links: [],
  },
}
