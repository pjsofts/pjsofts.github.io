export const SITE = {
  name: 'PJ AI Engineering',
  /** Older and longer forms of the name, for WebSite.alternateName. */
  alternateNames: ['AI Engineering', 'Pouria Jahandideh Mentoring', 'دوره مهندسی هوش مصنوعی پوریا جهاندیده'],
  tagline: 'Build an AI agent from scratch',
  url: 'https://pjsofts.github.io',
  description:
    'Hands-on AI engineering course for experienced software engineers moving into AI: build and evaluate an AI agent from scratch in 12 weeks. Free starter lab.',
  instructor: {
    name: 'Pouria Jahandideh',
    role: 'AI Engineer · Engineering Team Lead',
    linkedin: 'https://www.linkedin.com/in/pouria-jahandideh/',
    website: 'https://pouriajahandideh.com/',
    github: 'https://github.com/pjsofts',
    email: 'pjsofts@gmail.com',
    location: 'Yerevan, Armenia · Remote',
    jobTitle: 'AI Engineer',
  },
  /** The LinkedIn company page that posts the daily lessons. */
  org: {
    name: 'Pouria Jahandideh Mentoring',
    linkedin: 'https://www.linkedin.com/company/pouria-jahandideh-mentoring/',
    logo: 'https://pjsofts.github.io/logo-mark.png',
  },
  /** Telegram channel where the job board is posted. */
  telegram: {
    handle: '@pjmentoring',
    href: 'https://t.me/pjmentoring',
  },
  /** The paid 12-week mentorship cohort. A new cohort starts on the 1st of every month. */
  cohort: {
    price: 100,
    currency: 'USD',
    priceLabel: '$100',
    weeks: 12,
    starts: 'the 1st of every month',
  },
  /**
   * Email signup. Static site, so the form posts straight to the mailing-list provider.
   * Set `action` to the provider's form URL to switch the form on; while it is empty no form renders.
   *   Buttondown: https://buttondown.com/api/emails/embed-subscribe/<username>   field: 'email'
   *   Kit:        https://app.kit.com/forms/<form-id>/subscriptions             field: 'email_address'
   */
  newsletter: {
    action: '',
    field: 'email',
  },
  // Contact for the live mentorship.
  cta: {
    label: 'Message me on LinkedIn',
    href: 'https://www.linkedin.com/in/pouria-jahandideh/',
  },
} as const;

export const NAV = [
  { label: 'Course', href: '/#course' },
  { label: 'Curriculum', href: '/curriculum' },
  { label: 'Certification', href: '/certification' },
  { label: 'Teach', href: '/teach' },
  { label: 'Blog', href: '/blog' },
  { label: 'Instructor', href: '/resume' },
] as const;

/** Persian navigation. Pages without a Persian version link to the English one. */
export const NAV_FA = [
  { label: 'دوره', href: '/fa/#course' },
  { label: 'مخاطب دوره', href: '/fa/#audience' },
  { label: 'سرفصل‌ها', href: '/fa/curriculum/' },
  { label: 'ثبت‌نام', href: '/fa/#mentorship' },
  { label: 'وبلاگ (انگلیسی)', href: '/blog' },
] as const;
