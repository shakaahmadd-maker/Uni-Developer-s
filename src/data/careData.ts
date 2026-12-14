export type PageRoute = 'home' | 'services';

export interface CareService {
  id: string;
  number: string;
  title: string;
  previewSummary: string;
  description: string;
  highlights: string[];
  iconName:
    | 'heart-handshake'
    | 'sparkles'
    | 'utensils'
    | 'hand-heart'
    | 'calendar-check'
    | 'shield-check'
    | 'sun';
  featuredOnLanding?: boolean;
  image?: string;
  imageAlt?: string;
}

export interface TrustPillar {
  id: string;
  title: string;
  description: string;
  iconName: 'heart' | 'shield' | 'clock' | 'clipboard-list';
}

export const AGENCY_CONTACT = {
  brandName: 'Home Care Services',
  tagline: 'Compassionate Care. Right at Home.',
  phoneDisplay: '(587) 320-5362',
  phoneHref: 'tel:+15873205362',
  whatsappHref:
    'https://wa.me/5873205362?text=Hello%20Home%20Care%20Services%2C%20I%20would%20like%20to%20inquire%20about%20senior%20home%20care%20for%20my%20loved%20one.',
  hours: 'Available 7 Days a Week · 24/7 Care Coordination',
};

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_caregiver_senior_1797242790047.jpg',
  alt: 'A compassionate caregiver smiling and sharing warm tea with a senior woman in a sunlit living room',
};

export const PROMISE_IMAGE = {
  src: '/src/assets/images/promise_family_care_1797242788576.jpg',
  alt: 'A warm caregiver helping an older gentleman arrange fresh cream roses at a sunlit oak table at home',
};

export const CARE_SERVICES: CareService[] = [
  {
    id: 'companionship',
    number: '01',
    title: 'Companionship & Friendly Visits',
    previewSummary:
      'Warm conversation, shared hobbies, neighborhood walks, and genuine human connection to brighten every day.',
    description:
      'Meaningful social engagement is essential to emotional well-being. Our caregivers spend unhurried, attentive time enjoying conversation, favorite games, reading aloud, light outdoor walks, and cherished daily routines alongside your loved one.',
    highlights: [
      'Engaging conversation and active listening',
      'Board games, puzzles, reading, and memory activities',
      'Accompanied walks and social outings',
    ],
    iconName: 'heart-handshake',
    featuredOnLanding: true,
    image: '/src/assets/images/service_companionship_1797242788828.jpg',
    imageAlt: 'Caregiver and senior gentleman enjoying a friendly game of chess by a sunlit window',
  },
  {
    id: 'light-housekeeping',
    number: '02',
    title: 'Light Housekeeping',
    previewSummary:
      'Tidy, serene living spaces with laundry, linen changes, dusting, and clutter-free walkways.',
    description:
      'A clean, orderly home promotes both peace of mind and everyday safety. We gently maintain kitchens, bedrooms, and shared living spaces so your loved one can relax in a fresh, comfortable environment without physical strain.',
    highlights: [
      'Dusting, vacuuming, and floor tidying',
      'Fresh bed linens, laundry, and folding',
      'Dishwashing and kitchen surface sanitization',
    ],
    iconName: 'sparkles',
  },
  {
    id: 'meal-preparation',
    number: '03',
    title: 'Meal Preparation & Cooking',
    previewSummary:
      'Nourishing, home-cooked meals tailored to dietary preferences, hydration needs, and family recipes.',
    description:
      'Wholesome nutrition keeps energy steady and spirits high. From planning balanced weekly menus to cooking warm, appetizing meals together and tidying up afterward, we honor personal tastes and physician-recommended diets.',
    highlights: [
      'Nutritious breakfast, lunch, and dinner prep',
      'Low-sodium, diabetic-friendly, and soft-food options',
      'Hydration encouragement and shared mealtimes',
    ],
    iconName: 'utensils',
    featuredOnLanding: true,
    image: '/src/assets/images/service_meal_prep_1797242789333.jpg',
    imageAlt: 'Caregiver and senior woman preparing fresh colorful vegetables together in a bright kitchen',
  },
  {
    id: 'personal-assistance',
    number: '04',
    title: 'Personal Assistance',
    previewSummary:
      'Respectful, gentle support with bathing, dressing, grooming, and safe mobility around the home.',
    description:
      'We approach intimate daily care with patience, warmth, and complete respect for personal dignity. Trained caregivers provide steady physical assistance with morning and evening routines, helping seniors feel confident and comfortable.',
    highlights: [
      'Dignified bathing, showering, and skincare support',
      'Hair care, dressing, and daily grooming assistance',
      'Safe transferring, walking, and mobility support',
    ],
    iconName: 'hand-heart',
    featuredOnLanding: true,
  },
  {
    id: 'daily-living-support',
    number: '05',
    title: 'Daily Living Support',
    previewSummary:
      'Reliable help with grocery errands, prescription pickups, appointment reminders, and daily organization.',
    description:
      'Consistent daily structure makes independent living effortless. Our caregivers coordinate household errands, provide timely medication reminders, assist with mail organization, and keep everyday schedules running smoothly.',
    highlights: [
      'Timely, gentle medication reminders',
      'Grocery shopping and pharmacy pickups',
      'Appointment coordination and household organization',
    ],
    iconName: 'calendar-check',
  },
  {
    id: 'wellness-safety-checks',
    number: '06',
    title: 'Wellness & Safety Checks',
    previewSummary:
      'Attentive home safety observation, fall-prevention awareness, and reassuring updates for family members.',
    description:
      'Proactive observation gives families lasting peace of mind. During every visit, caregivers monitor home trip hazards, note shifts in appetite or mobility, and provide thoughtful updates so families stay informed even from afar.',
    highlights: [
      'Home fall-hazard and lighting awareness',
      'Observation of daily comfort, appetite, and rest',
      'Clear, timely communication with family contacts',
    ],
    iconName: 'shield-check',
    featuredOnLanding: true,
  },
  {
    id: 'respite-care',
    number: '07',
    title: 'Respite Care for Family Caregivers',
    previewSummary:
      'Dependable short-term relief so family caregivers can rest, travel, or tend to personal commitments.',
    description:
      'Caring for an aging loved one is deeply rewarding, yet family caregivers also need time to recharge. Step away with complete confidence knowing a vetted, compassionate caregiver is seamlessly maintaining your loved one’s comfort and routine.',
    highlights: [
      'Flexible coverage for a few hours, weekends, or travel',
      'Seamless continuation of existing home routines',
      'Restorative peace of mind for family caregivers',
    ],
    iconName: 'sun',
  },
];

export const TRUST_PILLARS: TrustPillar[] = [
  {
    id: 'compassionate',
    title: 'Compassionate Care',
    description:
      'Every caregiver is chosen for genuine empathy, warmth, and patience—treating your loved one with the respect we would offer our own family.',
    iconName: 'heart',
  },
  {
    id: 'trusted',
    title: 'Trusted & Reliable',
    description:
      'Thorough background checks, verified references, and ongoing caregiver training ensure dependable, accountable support in every home.',
    iconName: 'shield',
  },
  {
    id: 'flexible',
    title: 'Flexible Scheduling',
    description:
      'From a few supportive hours each week to daily visits and respite coverage, schedules adapt gracefully as your family’s needs evolve.',
    iconName: 'clock',
  },
  {
    id: 'personalized',
    title: 'Personalized Care Plans',
    description:
      'We begin with a complimentary in-home assessment to craft a tailored care plan honoring your loved one’s habits, tastes, and pace.',
    iconName: 'clipboard-list',
  },
];

export const CONSULTATION_SERVICE_OPTIONS = [
  'Free In-Home Care Assessment',
  ...CARE_SERVICES.map((service) => service.title),
  'Request a Callback',
];

export const PREFERRED_TIME_OPTIONS = [
  'Morning (8:00 AM – 12:00 PM)',
  'Afternoon (12:00 PM – 4:00 PM)',
  'Evening (4:00 PM – 7:00 PM)',
  'As Soon as Possible',
];
