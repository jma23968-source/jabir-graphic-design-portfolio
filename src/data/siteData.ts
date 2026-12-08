import { siteConfig } from '../config/siteConfig';
import {
  NavItem,
  SoftwareProficiency,
  SkillGroup,
  ServiceItem,
  ProcessStep,
  TrainingItem,
} from '../types';

export interface PrimarySkill {
  number: string;
  name: string;
  summary: string;
  iconName: 'Layout' | 'Image' | 'PenTool' | 'Share2' | 'Sparkles';
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home',      href: '#home' },
  { label: 'About',     href: '#about' },
  { label: 'Skills',    href: '#skills' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Services',  href: '#services' },
  { label: 'Contact',   href: '#contact' },
];

export const DESIGNER = {
  fullName:             siteConfig.name,
  displayName:          siteConfig.displayName,
  brandName:            `${siteConfig.brand} — ${siteConfig.name}`,
  monogram:             siteConfig.brand,
  role:                 siteConfig.role,
  positioning:          siteConfig.positioning,
  location:             siteConfig.location,
  experience:           siteConfig.experienceFull,
  experienceShort:      siteConfig.experience,
  eyebrow:              'INDEPENDENT GRAPHIC DESIGNER · COMILLA, BANGLADESH',
  heroHeadline:         'Designing Visuals That Make Ideas Stand Out.',
  heroDescription:      "I'm a graphic designer based in Bangladesh, focused on creating clean and engaging visual designs.",
  heroExperienceLabel:  '2 Years of Learning & Personal Practice.',
  primaryCTA:           'Explore My Work',
  secondaryCTA:         'Contact Me',
  aboutSectionTitle:    'About Me',
  aboutHeading:         'Designing With Purpose, Simplicity & Creativity.',
  bio:                  "I'm a graphic designer based in Bangladesh, focused on creating clean and engaging visual designs. I work with Adobe Photoshop and Illustrator to create graphic designs, social media visuals, and photo edits. I'm interested in working with both local and international clients.",
  email:                siteConfig.email,
  phone:                siteConfig.phone,
  whatsappUrl:          siteConfig.whatsappUrl,
  behance:              siteConfig.social.behance,
  linkedin:             siteConfig.social.linkedin,
  facebook:             siteConfig.social.facebook,
  formspreeEndpoint:    siteConfig.contactEndpoint,
  tagline:              siteConfig.tagline,
} as const;

export const PRIMARY_SKILLS: PrimarySkill[] = [
  {
    number: '01',
    name: 'Graphic Design',
    summary: 'Visual hierarchy, typography, composition, alignment, and balanced layouts.',
    iconName: 'Layout',
  },
  {
    number: '02',
    name: 'Adobe Photoshop',
    summary: 'Photo retouching, raster manipulation, lighting contrast, and subject compositing.',
    iconName: 'Image',
  },
  {
    number: '03',
    name: 'Adobe Illustrator',
    summary: 'Vector marks, geometric logo concepts, print layouts, and scalable artwork.',
    iconName: 'PenTool',
  },
  {
    number: '04',
    name: 'Social Media Design',
    summary: 'Clean, engaging promotional visuals tailored for digital platforms.',
    iconName: 'Share2',
  },
  {
    number: '05',
    name: 'Photo Editing',
    summary: 'Color correction, detail cleanup, tonal balance, and product enhancement.',
    iconName: 'Sparkles',
  },
];

export const SOFTWARE_PROFICIENCY: SoftwareProficiency[] = [
  {
    name: 'Adobe Photoshop',
    level: 'Advanced',
    focus: 'Photo editing, retouching, visual composition, and raster graphics',
  },
  {
    name: 'Adobe Illustrator',
    level: 'Intermediate',
    focus: 'Vector marks, logo concepts, typography, and print layouts',
  },
  {
    name: 'Canva',
    level: 'Intermediate',
    focus: 'Social media templates, layouts, and promotional graphics',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    groupName: 'VISUAL DESIGN',
    tagline: 'Core Principles',
    iconName: 'Layout',
    skills: ['Graphic Design', 'Visual Composition', 'Layout Design'],
  },
  {
    groupName: 'DESIGN SOFTWARE',
    tagline: 'Production Tools',
    iconName: 'PenTool',
    skills: ['Adobe Photoshop', 'Adobe Illustrator', 'Canva'],
  },
  {
    groupName: 'DIGITAL CONTENT',
    tagline: 'Campaign & Media',
    iconName: 'Share2',
    skills: [
      'Social Media Design',
      'Poster Design',
      'Promotional Banner Design',
      'Thumbnail Design',
    ],
  },
  {
    groupName: 'IMAGE EDITING',
    tagline: 'Post-Production',
    iconName: 'Image',
    skills: ['Photo Editing', 'Image Composition', 'Photo Retouching'],
  },
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    number: '01',
    title: 'Logo Design',
    description: 'Simple and distinctive logo concepts for visual identity projects.',
    iconName: 'Compass',
  },
  {
    number: '02',
    title: 'Poster Design',
    description: 'Visually structured posters for promotions, events, and communication.',
    iconName: 'FileText',
  },
  {
    number: '03',
    title: 'YouTube Thumbnail Design',
    description: 'Clear and attention-grabbing thumbnail compositions.',
    iconName: 'Tv',
  },
  {
    number: '04',
    title: 'Social Media Graphics',
    description: 'Clean and engaging visual graphics designed for social media platforms.',
    iconName: 'Share2',
  },
  {
    number: '05',
    title: 'Promotional Banner Design',
    description: 'Visual banners for products, promotions, and campaigns.',
    iconName: 'Sparkles',
  },
  {
    number: '06',
    title: 'Photo Editing',
    description: 'Careful editing, retouching, and visual enhancement.',
    iconName: 'Image',
  },
];

export const CREATIVE_PROCESS: ProcessStep[] = [
  {
    number: '01',
    title: 'Understand',
    description: 'Understand the purpose, audience, and requirements.',
  },
  {
    number: '02',
    title: 'Plan',
    description: 'Establish layout, design direction, and visual hierarchy.',
  },
  {
    number: '03',
    title: 'Create',
    description: 'Develop the visual design using appropriate tools.',
  },
  {
    number: '04',
    title: 'Refine',
    description: 'Improve typography, composition, contrast, alignment, and details.',
  },
  {
    number: '05',
    title: 'Deliver',
    description: 'Prepare final artwork in the required format.',
  },
];

export const TRAINING_DATA: TrainingItem = {
  title: 'Graphic Design Training',
  institution: 'Twinsoft Training Institute, Feni',
  location: 'Feni, Bangladesh',
  batch: 'Batch 506',
  experienceNote: '2 Years of Learning & Personal Practice.',
  description:
    'Formal foundational training covering raster image manipulation, vector construction, layout hierarchy, and practical visual communication workflows.',
  certificatePlaceholderNote:
    'Verified certificate documentation can be added here once available.',
};

export const CTA_DATA = {
  headline: 'Have an Idea Worth Designing?',
  supportingText: "Let's turn your ideas into clear, engaging visual designs.",
  primaryCTA: "Let's Work Together",
  secondaryCTA: 'Explore My Work',
};

export const CONTACT_DATA = {
  headline: "Let's Create Something Together.",
  supportingText: 'Have a project, collaboration idea, or design requirement? Get in touch.',
};
