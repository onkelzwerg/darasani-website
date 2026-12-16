/**
 * The texts of the app that the drawn screens use (website D9): a word-for-word copy from
 * packages/i18n/locales, so the website builds without the monorepo and can move into a
 * repository of its own. As long as it lives in the monorepo, test/standalone.test.ts compares
 * the copy with the app; when the app changes a text, copy the new wording here.
 */
export const APP_TEXTS = {
  en: {
    common: {
      actions: { back: 'Back' },
      connection: {
        offline:
          'Offline – {count, plural, =0 {nothing waiting to be sent} one {# entry waiting to be sent} other {# entries waiting to be sent}}',
      },
    },
    register: {
      students: { count: '{count, plural, one {# student} other {# students}}' },
      status: { enrolled: 'Enrolled' },
    },
    attendance: {
      short: { present: 'P', late: 'L', absent: 'A', excused: 'E' },
    },
    finance: {
      fees: {
        title: 'Fees',
        balance: 'Balance',
        due: 'due {date}',
        instalment: 'Instalment {no}',
        openAmount: 'Open {amount}',
        overdue: 'Overdue',
        paid: 'Paid {amount}',
        payments: 'Payments',
        recordPayment: 'Record payment',
        state: { paid: 'Paid', partial: 'Partly paid' },
      },
      payments: { method: { cash: 'Cash', mpesa: 'M-Pesa' } },
    },
  },
  sw: {
    common: {
      actions: { back: 'Rudi' },
      connection: {
        offline:
          'Nje ya mtandao – {count, plural, =0 {hakuna kinachosubiri kutumwa} one {kumbukumbu # inasubiri kutumwa} other {kumbukumbu # zinasubiri kutumwa}}',
      },
    },
    register: {
      students: { count: '{count, plural, one {mwanafunzi #} other {wanafunzi #}}' },
      status: { enrolled: 'Ameandikishwa' },
    },
    attendance: {
      short: { present: 'Y', late: 'C', absent: 'H', excused: 'R' },
    },
    finance: {
      fees: {
        title: 'Ada',
        balance: 'Salio',
        due: 'inalipwa {date}',
        instalment: 'Awamu ya {no}',
        openAmount: 'Inadaiwa {amount}',
        overdue: 'Imechelewa',
        paid: 'Imelipwa {amount}',
        payments: 'Malipo',
        recordPayment: 'Weka malipo',
        state: { paid: 'Imelipwa', partial: 'Imelipwa kiasi' },
      },
      payments: { method: { cash: 'Taslimu', mpesa: 'M-Pesa' } },
    },
  },
} as const;

export type Namespace = keyof (typeof APP_TEXTS)['en'];
