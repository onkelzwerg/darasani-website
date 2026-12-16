import type { SiteText } from './types.ts';

const en = {
  reviewed: true,
  skipLink: 'Skip to content',
  homeLabel: 'darasani, start page',
  languageLabel: 'Language',
  header: {
    navLabel: 'Main',
    nav: {
      features: 'Features',
      roles: 'For your school',
      offline: 'Offline',
      privacy: 'Data protection',
      faq: 'FAQ',
    },
    contact: 'Contact us',
    menuOpen: 'Menu',
    menuClose: 'Close menu',
  },
  footer: {
    tagline: 'School management for Tanzania, in English and Kiswahili.',
    navLabel: 'Footer',
    contact: 'Contact',
    guide: 'User guide',
    legalNotice: 'Legal notice',
    privacy: 'Privacy policy',
  },
  meta: {
    home: {
      title: 'darasani – School management for Tanzania',
      description:
        'Students, attendance, fees, exams and boarding in one place, in English and Kiswahili. Works on the phones a school already has, even when the network is down.',
    },
    contact: {
      title: 'Contact – darasani',
      description:
        'Tell us about your school. We show you darasani and answer your questions, in English or Kiswahili.',
    },
    legalNotice: {
      title: 'Legal notice – darasani',
      description: 'Who provides this website, and how to reach them.',
    },
    privacy: {
      title: 'Privacy policy – darasani',
      description:
        'How this website handles personal data: no cookies, no tracking, nothing loaded from other servers.',
    },
  },
  home: {
    hero: {
      eyebrow: 'School management for Tanzania',
      title: 'Run your school from a phone. Even when the network is down.',
      lead: 'Students, attendance, fees, exams and boarding in one place, in English and Kiswahili. Built together with a pilot school in Tanzania.',
      primary: 'Book a demo',
      secondary: 'See what it does',
    },
    reasons: {
      eyebrow: 'Why schools switch',
      title: 'What we hear from schools.',
      lead: 'Private schools live from their fees, keep their registers on paper and work with whatever network and power there is. darasani starts from there.',
      items: [
        {
          title: 'Fees come in parts',
          text: 'Parents pay in instalments, in cash and by M-Pesa. The bursar needs to know who still owes what.',
        },
        {
          title: 'Results take weeks',
          text: 'Marks on paper, averages by hand, rank lists typed twice. Report cards are late.',
        },
        {
          title: 'Network and power fail',
          text: 'A system that only works online is not used in the classroom or in the dorm at night.',
        },
        {
          title: 'Boarders need a count',
          text: 'Every evening the Matron and Patron must know that every child is in the dorm, and what to do if not.',
        },
        {
          title: 'Registers get lost',
          text: 'Admission book, Daftari la mahudhurio, receipt book: one fire or one rainy season and they are gone.',
        },
        {
          title: "Children's data must be protected",
          text: 'Since the Personal Data Protection Act 2022, schools must show who can see what.',
        },
      ],
    },
    fees: {
      eyebrow: 'Fees · Ada',
      title: 'Know who still owes what, before the term ends.',
      text: 'Set the fees per level and year, split them into instalments and add sibling discounts or sponsors. The bursar records each payment, in cash or M-Pesa; the balance and the arrears list are right at once.',
      points: [
        'A fee account per child, with the statement as PDF',
        'Payment reminders in Kiswahili from the arrears list',
        'Reversals stay visible; only the director can reverse a payment',
      ],
    },
    areas: [
      {
        eyebrow: 'Attendance · Mahudhurio',
        title: 'The register, filled in on the phone.',
        text: 'P, L, A and E as on paper. The monthly Daftari la mahudhurio comes out as PDF, ready to print and sign.',
      },
      {
        eyebrow: 'Exams · Mitihani',
        title: 'Marks in, result lists out.',
        text: 'Teachers enter the marks, the school leadership checks and publishes the results. Grading scales per school; totals, averages and positions are calculated, as PDF and Excel.',
      },
      {
        eyebrow: 'Boarding · Bweni',
        title: 'Every boarder counted, every evening.',
        text: 'Roll call and dorm check in every dorm. If a child is missing, the alarm chain shows who to call, in order.',
      },
    ],
    offline: {
      eyebrow: 'Offline · Bila mtandao',
      title: 'No network in the classroom? Take attendance anyway.',
      text: 'Attendance and the evening counts in the dorms work without network. The phone keeps the entries and sends them as soon as there is network again. A bar at the top always says what is still waiting.',
      points: [
        { title: 'Any phone with a browser', text: 'No app store needed.' },
        {
          title: 'Class lists stay on the phone',
          text: 'For 7 days without network, then they are deleted for safety.',
        },
        {
          title: 'Nothing is lost',
          text: 'Entries waiting to be sent stay on the phone, also after signing out.',
        },
      ],
    },
    roles: {
      eyebrow: 'For your school',
      title: 'One system, and each person sees their part.',
      lead: 'For a single school or an organisation with several schools: pre-primary, primary and secondary, day and boarding.',
      items: [
        {
          role: 'Director',
          other: 'Mkurugenzi',
          text: 'All schools of the organisation: students, fees, exams, users and roles.',
        },
        {
          role: 'Head teacher',
          other: 'Mwalimu mkuu',
          text: 'Their school: streams, registers and results; corrects attendance and marks until the end of the term.',
        },
        {
          role: 'Academic teacher',
          other: 'Mwalimu wa taaluma',
          text: 'Exams, mark lists and the results of the school.',
        },
        {
          role: 'Bursar',
          other: 'Mhasibu',
          text: 'Fee accounts, payments, reminders and the arrears list.',
        },
        {
          role: 'Secretary',
          other: 'Katibu',
          text: 'Admissions, enrolments and the contacts of the children.',
        },
        {
          role: 'Teachers, Matron, Patron',
          other: 'Walimu, Matroni, Patroni',
          text: 'Attendance of their class and the counts in their dorms, on the phone.',
        },
      ],
    },
    privacy: {
      eyebrow: 'Data protection · Ulinzi wa taarifa',
      title: "Children's data, handled with care.",
      lead: 'darasani helps your school meet the Personal Data Protection Act 2022. Each school organisation has its own data, strictly apart from all others.',
      items: [
        {
          strong: 'Roles decide who sees what.',
          text: "A child's confidential background is shown only to those allowed to read it, and every version keeps its author.",
        },
        {
          strong: 'Every change is recorded',
          text: 'in the audit log. Deleted records go to a recycle bin and can be restored.',
        },
        {
          strong: 'Train in a sandbox',
          text: 'with made-up children before real data goes in.',
        },
        { strong: 'Daily backups', text: 'and sign-in with a second factor.' },
      ],
    },
    start: {
      eyebrow: 'How to start',
      title: 'Try it with your staff first.',
      steps: [
        {
          title: 'Talk to us',
          text: 'By phone, WhatsApp or email. Tell us about your school, and we show you darasani.',
        },
        {
          title: 'Practise in the sandbox',
          text: 'Your staff try every step with made-up data, in their own language.',
        },
        {
          title: 'Go live when you are ready',
          text: 'Switch on only the parts you need: attendance first, fees or boarding later.',
        },
      ],
    },
    faq: {
      title: 'Questions',
      items: [
        {
          question: 'Do we need new devices?',
          answer:
            'No. darasani runs in the browser of the phones and computers your staff already have.',
        },
        {
          question: 'Is everything available in Kiswahili?',
          answer:
            'Yes. Every screen of the app is in English and Kiswahili, and each person chooses their language. Payment reminders for parents are always in Kiswahili.',
        },
        {
          question: 'Can we manage several schools?',
          answer:
            'Yes. An organisation with several schools works in one system. The director sees all schools, the staff of a school see their own.',
        },
        {
          question: 'Does it work without internet?',
          answer:
            'Attendance and the evening counts in the dorms work without network. The phone keeps the entries and sends them when the network is back.',
        },
        {
          question: 'What does it cost?',
          answer:
            'That depends on what your school needs. Tell us about your school, and we will talk about it together.',
          contact: 'Talk to us',
        },
      ],
    },
    cta: {
      title: 'Would you like to see darasani at your school?',
      primary: 'Contact us',
      secondary: 'Read the user guide',
    },
    screens: {
      school: 'Upendo Primary',
      register: {
        label:
          'The attendance register of Standard IV A in the darasani app, without network: two entries are waiting to be sent.',
        stream: 'Standard IV A',
      },
      fees: {
        label:
          'The fee account of a child in the darasani app: balance, instalments and payments in cash and M-Pesa.',
      },
    },
  },
  contact: {
    title: 'Talk to us.',
    lead: 'Tell us about your school. We show you darasani with demo data and answer your questions, in English or Kiswahili.',
    details: {
      email: 'Email',
      phone: 'Phone',
      whatsapp: 'WhatsApp',
      whatsappLink: 'Write on WhatsApp',
      reply: 'We reply',
      replyTime: (days) => `within ${days} working days`,
    },
    form: {
      label: 'Contact form',
      name: 'Your name',
      role: 'Your role',
      roleNone: 'Please choose',
      roles: ['Director', 'Head teacher', 'Bursar', 'Other'],
      school: 'School or organisation',
      phone: 'Phone or WhatsApp',
      email: 'Email',
      optional: '(optional)',
      message: 'Message',
      consent: 'I agree that darasani uses my details to answer my request.',
      privacyLink: 'Privacy policy',
      submit: 'Send message',
      honeypot: 'Leave this field empty',
    },
    errors: {
      name: 'Please enter your name.',
      school: 'Please enter your school or organisation.',
      phone: 'Please enter a phone or WhatsApp number.',
      email: 'Please enter a valid email address, or leave the field empty.',
      message: 'Please write a message.',
      consent: 'Please agree so that we can answer your request.',
    },
    done: {
      title: 'Your email is ready.',
      before: 'Your email program should open with your message. If it does not, ',
      link: 'open the prepared email',
      after: ' or write to us directly.',
    },
  },
} satisfies SiteText;

export default en;
