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
  legalSummary: 'In short',
  legal: {
    before: 'This is a translation. Only the German version is legally binding: ',
    legalNotice: 'Impressum (German)',
    privacy: 'Datenschutzerklärung (German)',
    after: '.',
  },
  meta: {
    home: {
      title: 'darasani – School management for Tanzania',
      description:
        'Fees, attendance, exam results and boarding for private schools in Tanzania, in English and Kiswahili. Attendance and dorm counts also work without network.',
    },
    contact: {
      title: 'Contact – darasani',
      description:
        'Tell us about your school. We show you darasani and answer your questions, in English or Kiswahili.',
    },
  },
  home: {
    hero: {
      eyebrow: 'School management for Tanzania',
      title: 'Know who has paid, who is in class and who is in the dorm tonight.',
      lead: 'darasani keeps the fees, attendance, exam results and boarding of private schools in Tanzania in one system. Your staff use it in English or Kiswahili, on the phones they already have.',
      primary: 'Book a demo',
      secondary: 'See how it works',
    },
    problem: {
      eyebrow: 'The problem',
      title: 'Where the work piles up today.',
      lead: 'We learned much of this from the school organisation we are building darasani with. Perhaps your school knows it too.',
      items: [
        {
          title: 'Payments come in from everywhere',
          text: 'One parent pays at the bank, the next by M-Pesa or Airtel Money, another in cash. The bursar has to work out which child each payment is for.',
        },
        {
          title: 'Old balances are hard to prove',
          text: 'A family says it has paid. The answer is in a receipt book, on a bank slip or in a message on somebody’s phone.',
        },
        {
          title: 'A boarder is missing at roll call',
          text: 'The Matron needs the right phone numbers at once. They are in a file in the office.',
        },
        {
          title: 'The register stays in the classroom',
          text: 'To find out who was absent this week, the head teacher has to collect the books.',
        },
        {
          title: 'Marks are added up by hand',
          text: 'Totals, averages and positions take several evenings, and one wrong mark changes the order of the whole list.',
        },
        {
          title: 'The network goes down',
          text: 'If a system only works online, teachers go back to paper the first time the internet fails during a lesson.',
        },
      ],
    },
    amplify: {
      eyebrow: 'What it costs',
      title: 'One wrong line in the fee book.',
      paragraphs: [
        'Say a mother pays for two children with one M-Pesa message, and the whole amount is written down under one name. At the end of the term her second child is on the list of unpaid fees. She is upset, and the bursar spends an afternoon looking for one payment.',
        'If this happens with twenty families, nobody trusts the list any more. Reminders go out late or to the wrong parents, while salaries, food and repairs still have to be paid every month.',
        'In the dorm a gap like this is dangerous. When a child is not there at nine in the evening, the phone number of the parents must not be in an office that is already locked.',
      ],
    },
    story: {
      eyebrow: 'Where darasani comes from',
      title: 'Built together with a school organisation in Tanzania.',
      paragraphs: [
        'We started with one organisation that runs a kindergarten, a primary school and a secondary school with boarding. We asked how fees are paid there, who counts the children in the evening and who signs which list, and built darasani around the answers.',
        'Teachers there tried it with made-up students and told us what did not fit. They compared our monthly register with their own Daftari la mahudhurio. They also teach on Saturdays, which we had not planned for. Now darasani can do that.',
        'darasani is still young. If your school joins now, you talk directly to the people who build it.',
      ],
    },
    fees: {
      eyebrow: 'Fees · Ada',
      title: 'Every payment under the right child.',
      text: 'You set the fees for each level and year and split them into instalments. The bursar records a payment from the bank slip or the mobile money message and can divide it among brothers and sisters. The new balance is there straight away.',
      points: [
        'Bank, M-Pesa, Mixx by Yas, Airtel Money, HaloPesa and cash',
        'A list of overdue fees, and reminder letters in Kiswahili to print for the parents',
        'A payment confirmation as PDF, with the new balance of each child',
        'Only the director can reverse a payment, and the reversal stays visible',
      ],
    },
    areas: [
      {
        eyebrow: 'Boarding · Bweni',
        title: 'A count in every dorm, every evening',
        text: 'The Matron or Patron marks each child at roll call and again in the dorm. If a child is missing, the phone shows whom to call first, followed by the numbers of the parents.',
      },
      {
        eyebrow: 'Attendance · Mahudhurio',
        title: 'The class register on the phone',
        text: 'Teachers mark each child as present, late, absent or excused. At the end of the month you print the Daftari la mahudhurio as a PDF and sign it.',
      },
      {
        eyebrow: 'Exams · Mitihani',
        title: 'Results without the calculator',
        text: 'Subject teachers enter their marks. darasani works out totals, averages, grades and positions. The school leadership checks the results and publishes them, as PDF or Excel.',
      },
    ],
    offline: {
      eyebrow: 'Offline · Bila mtandao',
      title: 'Attendance and dorm counts work without network.',
      text: 'The phone keeps what your staff enter and sends it when the network is back. A bar at the top shows how many entries are still waiting. Other parts, such as fees and exams, need a connection.',
      points: [
        {
          title: 'Nothing to install',
          text: 'Your staff open darasani in the browser of their phone.',
        },
        {
          title: 'Class lists for 7 days',
          text: 'They stay on the phone for up to 7 days without network. After that they are deleted to protect the children.',
        },
        {
          title: 'Entries wait on the phone',
          text: 'They are sent within 7 days, once the same person is signed in and has network. Anyone who signs out earlier gets a warning first.',
        },
      ],
    },
    roles: {
      eyebrow: 'For your school',
      title: 'What changes for your staff.',
      lead: 'Each person sees the part of the school they work with. An organisation with several schools, from pre-primary to secondary, works in one system.',
      items: [
        {
          role: 'Director',
          other: 'Mkurugenzi',
          text: 'Opens darasani and sees how much of the fees due has come in, for each school.',
        },
        {
          role: 'Bursar',
          other: 'Mhasibu',
          text: 'Finds the child and its payments while the parent is still on the phone.',
        },
        {
          role: 'Head teacher',
          other: 'Mwalimu mkuu',
          text: 'Sees which classes have taken attendance today and which registers are still open.',
        },
        {
          role: 'Academic teacher',
          other: 'Mwalimu wa taaluma',
          text: 'Sees which mark lists are missing and prints the result list when all marks are in.',
        },
        {
          role: 'Secretary',
          other: 'Katibu',
          text: 'Keeps the contacts, photo and documents of a child in one student record.',
        },
        {
          role: 'Teachers, Matron, Patron',
          other: 'Walimu, Matroni, Patroni',
          text: 'Take attendance or count the dorm on their own phone, also without network.',
        },
      ],
    },
    privacy: {
      eyebrow: 'Data protection · Ulinzi wa taarifa',
      title: 'Who can see what about a child.',
      lead: 'A school knows private things about its children, such as their family situation or an illness. In darasani, the data of each organisation is kept apart from all others, and the role of a person decides what they can open.',
      items: [
        {
          strong: 'The confidential background of a child',
          text: 'is open only to the director, the head teacher and the class teacher.',
        },
        {
          strong: 'Every change is recorded,',
          text: 'with the person and the time. Deleted records can be restored for a while.',
        },
        {
          strong: 'Signing in takes two steps:',
          text: 'the password and, for example, a code from an app on the phone.',
        },
        {
          strong: 'Backups run every day.',
          text: 'They are encrypted and stored in a separate place.',
        },
      ],
    },
    offer: {
      eyebrow: 'What you get',
      title: 'Try it first, then start with the part you need most.',
      items: [
        {
          title: 'A demo',
          text: 'We show you darasani with made-up students and answer your questions, in English or Kiswahili.',
        },
        {
          title: 'Practice for your staff',
          text: 'Your staff try every step with made-up data before the first real child is entered.',
        },
        {
          title: 'A guide for each role',
          text: 'From the director to the cook, each role has its own onboarding guide with pictures of the app, in English and Kiswahili.',
        },
        {
          title: 'Videos for each role',
          text: 'They show the daily steps in the app. We are making them for every role, in English and Kiswahili, starting with teachers, Matrons, Patrons and cooks.',
        },
        {
          title: 'Your student list from Excel',
          text: 'You fill in our Excel template. darasani shows you a preview with the errors marked before anything is saved.',
        },
        {
          title: 'Only the parts you use',
          text: 'Fees, boarding, kitchen store, inventory and sponsors can each be switched on or off. Attendance and exams are always included.',
        },
      ],
    },
    faq: {
      title: 'Questions',
      items: [
        {
          question: 'Do we need new devices?',
          answer:
            'Usually not. Your staff need a smartphone or a computer with a browser. A basic phone without a browser is not enough.',
        },
        {
          question: 'Is darasani connected to M-Pesa or our bank?',
          answer:
            'Not at the moment. Parents pay the school as they do today, and the bursar records the payment from the slip or the message. The money never passes through darasani.',
        },
        {
          question: 'Do we have to type in all our students?',
          answer:
            'No. You can bring them in from an Excel template, with their class and parents. You check the preview and correct mistakes there before the students are added.',
        },
        {
          question: 'What happens when the network is down?',
          answer:
            'Your staff can still take attendance and count the dorms. The phone sends the entries when the network is back. For everything else you need a connection.',
        },
        {
          question: 'Is everything available in Kiswahili?',
          answer:
            'Yes. Each person chooses English or Kiswahili. Payment reminders for parents are always in Kiswahili.',
        },
        {
          question: 'Can we manage several schools?',
          answer:
            'Yes. The director sees all schools of the organisation, and the staff of a school see their own.',
        },
        {
          question: 'What does it cost?',
          answer:
            'That depends on the size of your school and the parts you use. Tell us about your school, and we will make you an offer.',
          contact: 'Talk to us',
        },
      ],
    },
    cta: {
      title: 'Tell us how your school works, and we will show you darasani.',
      primary: 'Book a demo',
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
    },
    form: {
      label: 'Contact form',
      name: 'Your name',
      role: 'Your role',
      roleNone: 'Please choose',
      roles: ['Director', 'Head teacher', 'Bursar', 'Other'],
      school: 'School or organisation',
      phone: 'Phone',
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
      phone: 'Please enter a phone number.',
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
