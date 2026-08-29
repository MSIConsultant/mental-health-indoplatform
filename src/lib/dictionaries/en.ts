import { brand } from '../brand';
import type { Dictionary } from './types';

/**
 * English — TRANSLATION of the Indonesian source (dictionaries/id.ts).
 * When copy changes, it changes in Bahasa first. A missing key here is a
 * compile error, which is deliberate.
 */
export const dictionaryEn: Dictionary = {
  meta: {
    title: `${brand.product} — Talk to a licensed psychologist`,
    description:
      'Connect with licensed Indonesian psychologists, wherever you are. Free screening, no account needed.',
  },

  nav: {
    home: 'Home',
    screening: 'Free screening',
    psychologists: 'Find a psychologist',
    pricing: 'Pricing',
    business: 'For organisations',
    about: 'About us',
    help: 'Need help now',
    menu: 'Menu',
    close: 'Close',
    skipToContent: 'Skip to main content',
  },

  common: {
    languageLabel: 'Language',
    perSession: 'per 50-minute session',
    verified: 'Licence verified',
    verifiedShort: 'Verified',
    years: 'years practising',
    nextAvailable: 'Next available',
    viewProfile: 'View profile',
    back: 'Back',
    startScreening: 'Start free screening',
    findPsychologist: 'Find a psychologist',
    minutes: 'minutes',
    readMore: 'Read more',
  },

  crisisBar: {
    text: 'In an emergency, or thinking about ending your life?',
    link: 'Get help now',
  },

  home: {
    heroKicker: 'Indonesian psychologists, licensed and verified',
    heroTitle: 'Talk to someone actually trained to listen.',
    heroBody:
      'You do not have to wait until things feel bad enough. Start with a short screening — free, no account, and only you see the result.',
    heroPrimary: 'Start free screening',
    heroSecondary: 'Meet our psychologists',
    heroNote: '5 minutes · no account · nothing stored',

    trustTitle: 'Why we work only with licensed psychologists',
    trustBody:
      'In Indonesia, anyone can call themselves a counsellor. Not everyone can call themselves a Psikolog. The difference is professional training, a registration certificate, and a practice permit that can be revoked.',
    trustPoints: [
      {
        title: 'We check STR and SIPP',
        body: 'Every psychologist has their licence verified before taking clients, and re-checked every year.',
      },
      {
        title: 'An expired permit closes the calendar',
        body: 'Our system automatically blocks bookings the moment a practice permit expires. No exceptions.',
      },
      {
        title: 'We measure whether it works',
        body: 'We re-measure every four sessions. If nothing is shifting, we change the approach rather than simply carrying on.',
      },
    ],

    howTitle: 'How it works',
    howSteps: [
      {
        title: 'A short screening',
        body: 'Nine questions about mood, seven about anxiety. You get the result immediately, with an explanation of what it means and what it does not.',
      },
      {
        title: 'Three suggestions',
        body: 'Not forty names to sort through yourself. Three psychologists, each with the reason we think they fit.',
      },
      {
        title: 'A first session',
        body: 'Video, voice, or chat — whichever feels easiest. If it does not click, you can change psychologist free within 24 hours.',
      },
    ],

    accessTitle: 'Distance should not be the reason',
    accessBody:
      'Most Indonesian psychologists are concentrated in a handful of large cities. If you live in Kupang, Pontianak, or Balikpapan, there may be almost no in-person option — while a psychologist in another city has empty slots. That is a solvable problem.',
    accessStat: 'Our psychologists practise across 8 provinces',

    formatTitle: 'Not everyone is comfortable on video',
    formatBody:
      'You can choose voice-only or chat instead. Voice uses far less data, and you do not need to find a tidy place to sit.',

    privacyTitle: 'What we do with your data',
    privacyBody:
      'Your screening answers are not sent anywhere until you decide to create an account. The name you display does not have to be your real one. Your billing statement does not mention mental health services.',
    privacyLink: 'Read the privacy policy',

    ctaTitle: 'Start with the smallest possible step',
    ctaBody: 'A five-minute screening. No account, no cost, no commitment.',
  },

  screener: {
    title: 'Mental health screening',
    intro:
      'This screening uses two questionnaires used widely by health professionals worldwide: PHQ-9 for mood and GAD-7 for anxiety.',
    introPoints: [
      'About 5 minutes, 16 questions.',
      'Your answers are processed on your own device and are not sent to our servers.',
      'The result is not a diagnosis. Only a psychologist can diagnose, and that takes a conversation.',
    ],
    start: 'Begin',
    questionOf: 'Question {current} of {total}',
    progressLabel: 'Screening progress',
    previous: 'Previous',
    next: 'Next',
    finish: 'See result',
    restart: 'Start again',
    answerRequired: 'Choose an option to continue.',

    resultTitle: 'Your screening result',
    resultDisclaimer:
      'This is not a diagnosis. These scores describe how you have felt over the last two weeks, and they can change.',
    moodScore: 'Mood (PHQ-9)',
    anxietyScore: 'Anxiety (GAD-7)',
    outOf: 'of',

    severity: {
      minimal: { label: 'Minimal', body: 'The symptoms you reported are at a low level.' },
      mild: { label: 'Mild', body: 'There are some things bothering you, though not severely.' },
      moderate: { label: 'Moderate', body: 'The symptoms are significant and usually affect daily life.' },
      severe: { label: 'Severe', body: 'The symptoms you reported are at a high level.' },
    },

    recommendation: {
      minimal:
        'You do not need a serious problem to be allowed to talk to a psychologist. If something is weighing on you, that is reason enough.',
      mild: 'This is a good moment to talk to someone, before small things pile up.',
      moderate:
        'We suggest talking to a licensed psychologist. At this level, change usually comes faster with support.',
      severe:
        'We strongly suggest talking to a licensed psychologist soon. You do not have to handle this on your own.',
    },

    seeMatches: 'See psychologists who fit',
    saveNote: 'This result disappears when you close the page. We deliberately do not store it.',

    riskTitle: 'Before we go on — we want to make sure you are safe',
    riskBody:
      'You answered that you have had thoughts of hurting yourself, or that you would be better off gone. Thank you for being honest. That is not easy.',
    riskBody2:
      'If you feel in danger right now, please contact one of the services below. You are not being a burden to anyone.',
    riskContinue: 'I am safe for now, continue',
    riskSeeHelp: 'See all emergency support',
  },

  directory: {
    title: 'Our psychologists',
    subtitle:
      'Every psychologist here has had their registration certificate and practice permit verified. No unlicensed counsellors.',
    filterConcern: 'Concern',
    filterFormat: 'Session format',
    filterLanguage: 'Language',
    filterAll: 'All',
    resultCount: '{count} psychologists',
    noResults: 'No psychologists match those filters. Try loosening your selection.',
    clearFilters: 'Clear filters',
    licenceTitle: 'Licence',
    licenceVerifiedOn: 'Verified',
    licenceExpires: 'Valid until',
    approachTitle: 'Approach',
    concernsTitle: 'Areas of focus',
    languagesTitle: 'Session languages',
    formatsTitle: 'Session formats',
    faithSensitive: 'Open to faith-sensitive practice',
    acceptsAdolescents: 'Accepts adolescent clients',
    bookCta: 'Book a session',
    bookNote: 'Booking is not live yet. This is a preview of the site.',
  },

  concerns: {
    kecemasan: 'Anxiety',
    depresi: 'Depression & mood',
    'stres-kerja': 'Work stress & burnout',
    hubungan: 'Relationships & couples',
    keluarga: 'Family',
    remaja: 'Adolescents',
    trauma: 'Trauma',
    duka: 'Loss & grief',
    tidur: 'Sleep problems',
    akademik: 'Academic pressure',
  },

  formats: {
    video: 'Video',
    audio: 'Voice only',
    chat: 'Chat',
  },

  pricing: {
    title: 'Pricing',
    subtitle:
      'The price appears before you enter any payment details. No hidden fees, no subscription that quietly keeps running.',
    tiers: [
      {
        name: 'Chat',
        price: 'Rp 149,000',
        unit: '7-day pack',
        body: 'Written messages with a psychologist, answered once each working day.',
        note: 'Not an emergency service.',
        featured: false,
      },
      {
        name: 'Standard session',
        price: 'Rp 249,000',
        unit: 'per 50-minute session',
        body: 'Video, voice, or live chat with a licensed psychologist.',
        note: 'The most common choice.',
        featured: true,
      },
      {
        name: 'Senior session',
        price: 'Rp 399,000',
        unit: 'per 50-minute session',
        body: 'With a psychologist of 5+ years experience or a specific specialisation.',
        note: 'For more specific needs.',
        featured: false,
      },
    ],
    packageTitle: 'Four-session package',
    packageBody: 'Rp 899,000 for four standard sessions — around 10% less.',
    subsidyTitle: 'If cost is the barrier',
    subsidyBody:
      'We keep a number of subsidised sessions available each month, and work with universities and employers who cover the cost for their people. Cost should not be the reason someone goes without help.',
    guaranteeTitle: 'Change psychologist, free',
    guaranteeBody:
      'If the first session does not feel right, you can ask to change psychologist within 24 hours at no extra cost. Fit matters, and it is not always found on the first try.',
    cancelTitle: 'Cancellation',
    cancelBody:
      'Free if cancelled at least 24 hours ahead. If the psychologist cancels, you get a full refund.',
  },

  business: {
    title: 'For organisations and universities',
    subtitle:
      'Mental health services for employees and students, with licensed Indonesian psychologists and data that never leaves Indonesia.',
    pointsTitle: 'Why organisations choose us',
    points: [
      {
        title: 'Your data stays in Indonesia',
        body: 'All personal and health data is stored and processed onshore. This is a requirement regional providers hosted abroad cannot meet.',
      },
      {
        title: 'HR never sees who used it',
        body: 'Reporting is aggregate only, with a minimum group size. That is a contractual term, not just a promise.',
      },
      {
        title: 'Licensed Indonesian psychologists',
        body: 'Not counsellors with a short-course certificate, and not psychologists from other countries without an Indonesian practice permit.',
      },
      {
        title: 'Measured outcomes',
        body: 'Quarterly reporting covers utilisation and aggregate change in scores — not just a session count.',
      },
    ],
    packagesTitle: 'How we work together',
    packages: [
      { name: 'EAP Essential', body: 'Screening, self-help library, 2 sessions per employee per year, aggregate dashboard.' },
      { name: 'EAP Plus', body: '6 sessions per year, manager training, crisis support, quarterly review.' },
      { name: 'Campus', body: 'Student access, tooling for the campus counselling unit, cohort-level reporting.' },
    ],
    ctaTitle: 'Want to discuss what your organisation needs?',
    ctaBody: 'Get in touch and we will put together something matched to your headcount and sector.',
    ctaButton: 'Contact us',
  },

  about: {
    title: `About ${brand.product}`,
    lead: `${brand.product} is a psychology services platform from ${brand.company}.`,
    bodyTitle: 'Why we are building this',
    body: [
      'Indonesia has around 280 million people and only a few thousand practising clinical psychologists. Most are concentrated in Jakarta, Bandung, Surabaya, and a handful of other large cities.',
      'Two things follow at once. People in big cities wait weeks. People outside Java often have no option at all — while newly qualified psychologists in other cities sit with empty calendars.',
      'And the problem is not only numbers. Right now it is nearly impossible for an ordinary person to tell a licensed psychologist from someone who calls themselves a counsellor. When quality cannot be judged, price is all that is left to compare — and the good psychologists leave.',
      'We built this platform to close both gaps: verify who is genuinely licensed, and connect them with the people who need them, wherever those people live.',
    ],
    parentTitle: `Part of ${brand.company}`,
    parentBody: `${brand.product} is developed as part of ${brand.company}.`,
    principlesTitle: 'What we hold to',
    principles: [
      'Every clinical judgement has a licensed psychologist accountable for it by name.',
      'We collect as little data as possible — only what the service genuinely needs and the law requires.',
      'We are not a crisis service, and we will never claim to be one.',
      'No AI therapy. AI helps psychologists with paperwork; it does not replace them.',
      'We do not claim results our own data does not support.',
    ],
    statusTitle: 'Status',
    statusBody:
      'This site is a preview. Session booking is not live, and the psychologist profiles shown are examples.',
  },

  help: {
    title: 'Need help now',
    lead: 'If you or someone near you is in danger, contact one of the services below. Do not wait.',
    notCrisisTitle: `${brand.product} is not a crisis service`,
    notCrisisBody:
      'We do not have staff on standby around the clock for emergencies. For urgent situations, the services below are the right ones.',
    resourcesTitle: 'Emergency services',
    noPhoneNote: 'Number being verified',
    stayTitle: 'If you are getting through tonight',
    stayBody: [
      'Tell one person you trust, whoever that is. You do not have to explain everything.',
      'Put distance between you and anything you could use to hurt yourself, or ask someone to hold it.',
      'Try not to be alone. Go towards people, not an empty room.',
      'This feeling can change, even when right now that seems impossible.',
    ],
    devNoticeTitle: 'Internal note — not ready to publish',
    devNoticeBody:
      'The numbers on this page have not been verified. Publishing a dead crisis number is the most serious failure this product can have. See docs/99-verification-checklist.md rows X1–X6.',
  },

  footer: {
    tagline: 'Psychology services from licensed Indonesian psychologists.',
    navTitle: 'Pages',
    legalTitle: 'Legal',
    privacy: 'Privacy policy',
    terms: 'Terms of service',
    contact: 'Contact',
    crisisTitle: 'In an emergency',
    crisisBody: 'Call 112, or see the emergency help page.',
    disclaimer:
      'This site does not provide emergency services. If there is immediate danger to life, call 112.',
    preview: 'Preview version — booking is not live and psychologist profiles are examples.',
    rights: 'All rights reserved.',
  },
};
