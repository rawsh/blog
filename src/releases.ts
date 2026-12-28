export type Release = {
  title: string
  href: string
  venue: string
  year: string
  links: {
    label: string
    href: string
  }[]
}

export const releases: Release[] = [
  {
    title: 'ZAYA1.5-8B-Diffusion',
    href: 'https://www.zyphra.com/our-work/zaya1.5-8b-diffusion',
    venue: 'Fast Agentic Diffusion',
    year: '2026',
    links: [
      { label: 'Blog', href: 'https://www.zyphra.com/our-work/zaya1.5-8b-diffusion' },
      { label: 'Model', href: 'https://huggingface.co/Zyphra/ZAYA1.5-8B-Diffusion' },
    ],
  },
  {
    title: 'ZAYA1-8B',
    href: 'https://arxiv.org/abs/2605.05365',
    venue: 'ZAYA1-8B Technical Report',
    year: '2026',
    links: [
      { label: 'Paper', href: 'https://arxiv.org/abs/2605.05365' },
      { label: 'Model', href: 'https://huggingface.co/Zyphra/ZAYA1-8B' },
      { label: 'Blog', href: 'https://www.zyphra.com/post/zaya1-8b' },
    ],
  },
  {
    title: 'ZAYA1-base',
    href: 'https://arxiv.org/abs/2511.17127',
    venue: 'Training Foundation Models on a Full-Stack AMD Platform',
    year: '2025',
    links: [
      { label: 'Paper', href: 'https://arxiv.org/abs/2511.17127' },
      { label: 'Model', href: 'https://huggingface.co/Zyphra/ZAYA1-base' },
    ],
  },
]

// Zyphra inference posts, newest first
export const inferencePosts = [
  { title: 'GLM-5.3 on AMD MI300X', href: 'https://www.zyphra.com/our-work/glm-5.3-on-amd-mi300x', date: new Date('2026-12-28') },
  { title: 'DeepSeek-V4.1-Flash on AMD MI300X', href: 'https://www.zyphra.com/our-work/optimizing-deepseek-v4.1-flash-on-amd-mi300x', date: new Date('2026-12-11') },
]
