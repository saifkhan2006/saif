export type MediaCategory = 'profile' | 'project' | 'certificate' | 'sample' | 'other'

export interface MediaItem {
  id: string
  key: string // blob key, also the public file name under /media/
  category: MediaCategory
  alt: string
  type: string
  bytes: number
  width: number | null
  height: number | null
  originalName: string
  uploadedAt: string
  githubPath: string
  synced: boolean // true once the current file is committed to GitHub
}

export interface SiteContent {
  revision: number
  updatedAt: string | null
  profile: {
    name: string
    eyebrow: string
    intro: string
    bio: string
    photo: string | null // media id
    photoNote: string
    highlights: { label: string; value: string }[]
    footerText: string
  }
  seo: {
    title: string
    description: string
    ogTitle: string
    ogDescription: string
    canonicalUrl: string
  }
  experience: { title: string; organization: string; period: string; description: string }[]
  education: { degree: string; school: string; period: string; description: string }[]
  skills: string[]
  projectsNote: string
  projects: { title: string; description: string; tools: string; link: string; images: string[] }[]
  certificates: { title: string; issuer: string; date: string; link: string; image: string | null }[]
  workSamples: { title: string; description: string; image: string | null }[]
  contact: {
    email: string
    phone: string
    linkedin: string
    location: string
    links: { label: string; url: string }[]
  }
}

export interface SyncState {
  pendingDeletes: string[] // repo paths to remove
  contentDirty: boolean
  lastSyncAt: string | null
  lastCommitUrl: string | null
  lastError: string | null
}
