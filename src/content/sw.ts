import type { SiteText } from './types.ts';

const sw = {
  // Not yet read by a person with Kiswahili as working language (website D3).
  reviewed: false,
  skipLink: 'Ruka hadi maudhui',
  homeLabel: 'darasani, ukurasa wa mwanzo',
  languageLabel: 'Lugha',
  header: {
    navLabel: 'Kuu',
    nav: {
      features: 'Vipengele',
      roles: 'Kwa shule yako',
      offline: 'Bila mtandao',
      privacy: 'Ulinzi wa taarifa',
      faq: 'Maswali',
    },
    contact: 'Wasiliana nasi',
    menuOpen: 'Menyu',
    menuClose: 'Funga menyu',
  },
  footer: {
    tagline: 'Usimamizi wa shule kwa Tanzania, kwa Kiswahili na Kiingereza.',
    navLabel: 'Chini',
    contact: 'Mawasiliano',
    guide: 'Mwongozo wa mtumiaji',
    legalNotice: 'Taarifa za kisheria',
    privacy: 'Sera ya faragha',
  },
  meta: {
    home: {
      title: 'darasani – Usimamizi wa shule kwa Tanzania',
      description:
        'Wanafunzi, mahudhurio, ada, mitihani na bweni mahali pamoja, kwa Kiswahili na Kiingereza. Inafanya kazi kwenye simu ambazo shule tayari inazo, hata mtandao ukikatika.',
    },
    contact: {
      title: 'Mawasiliano – darasani',
      description:
        'Tueleze kuhusu shule yako. Tutakuonyesha darasani na kujibu maswali yako, kwa Kiswahili au Kiingereza.',
    },
    legalNotice: {
      title: 'Taarifa za kisheria – darasani',
      description: 'Nani anatoa tovuti hii, na jinsi ya kuwasiliana naye.',
    },
    privacy: {
      title: 'Sera ya faragha – darasani',
      description:
        'Jinsi tovuti hii inavyoshughulikia taarifa binafsi: hakuna vidakuzi, hakuna ufuatiliaji, hakuna kinachopakiwa kutoka seva nyingine.',
    },
  },
  home: {
    hero: {
      eyebrow: 'Usimamizi wa shule kwa Tanzania',
      title: 'Endesha shule yako kwa simu. Hata mtandao ukikatika.',
      lead: 'Wanafunzi, mahudhurio, ada, mitihani na bweni mahali pamoja, kwa Kiswahili na Kiingereza. Imejengwa pamoja na shule ya kwanza inayoitumia nchini Tanzania.',
      primary: 'Omba maonyesho',
      secondary: 'Ona inavyofanya kazi',
    },
    reasons: {
      eyebrow: 'Kwa nini shule zinabadilika',
      title: 'Tunachosikia kutoka shuleni.',
      lead: 'Shule binafsi zinategemea ada, zinatunza madaftari kwenye karatasi na zinafanya kazi na mtandao na umeme uliopo. darasani inaanzia hapo.',
      items: [
        {
          title: 'Ada hulipwa kwa awamu',
          text: 'Taslimu na M-Pesa. Mhasibu anahitaji kujua nani bado anadaiwa kiasi gani.',
        },
        {
          title: 'Matokeo huchelewa',
          text: 'Alama kwenye karatasi, wastani kwa mkono, orodha zinaandikwa mara mbili. Ripoti za wanafunzi zinachelewa.',
        },
        {
          title: 'Mtandao na umeme hukatika',
          text: 'Mfumo wa mtandaoni tu hautumiki darasani wala bwenini usiku.',
        },
        {
          title: 'Wanafunzi wa bweni wahesabiwe',
          text: 'Kila jioni Matroni na Patroni wanapaswa kujua kwamba kila mtoto yupo bwenini, na nini kifanyike kama hayupo.',
        },
        {
          title: 'Madaftari hupotea',
          text: 'Daftari la uandikishaji, daftari la mahudhurio, kitabu cha risiti: moto mmoja au msimu mmoja wa mvua, na yamepotea.',
        },
        {
          title: 'Taarifa za watoto zilindwe',
          text: 'Tangu Sheria ya Ulinzi wa Taarifa Binafsi ya 2022, shule lazima zionyeshe nani anaona nini.',
        },
      ],
    },
    fees: {
      eyebrow: 'Ada · Fees',
      title: 'Jua nani bado anadaiwa, kabla muhula haujaisha.',
      text: 'Weka ada kwa kila darasa na mwaka, zigawe kwa awamu, ongeza punguzo la ndugu au mfadhili. Mhasibu anaweka kila malipo, taslimu au M-Pesa; salio na orodha ya madeni vinasasishwa papo hapo.',
      points: [
        'Akaunti ya ada kwa kila mtoto, na taarifa ya akaunti kama PDF',
        'Kumbukumbu za malipo kwa Kiswahili kutoka orodha ya madeni',
        'Ubatilisho unabaki kuonekana; ni Mkurugenzi tu anayeweza kubatilisha malipo',
      ],
    },
    areas: [
      {
        eyebrow: 'Mahudhurio · Attendance',
        title: 'Daftari, linajazwa kwa simu.',
        text: 'Y, C, H na R kama kwenye karatasi. Daftari la mahudhurio la mwezi linatoka kama PDF, tayari kuchapishwa na kusainiwa.',
      },
      {
        eyebrow: 'Mitihani · Exams',
        title: 'Alama zinaingia, matokeo yanatoka.',
        text: 'Walimu wanaingiza alama, uongozi wa shule unazikagua na kuchapisha matokeo. Viwango vya alama kwa kila shule; jumla, wastani na nafasi zinahesabiwa, kama PDF na Excel.',
      },
      {
        eyebrow: 'Bweni · Boarding',
        title: 'Kila mwanafunzi wa bweni anahesabiwa, kila jioni.',
        text: 'Kuhesabu jioni na ukaguzi wa bweni katika kila bweni. Mtoto akikosekana, mnyororo wa dharura unaonyesha nani apigiwe simu, kwa mpangilio.',
      },
    ],
    offline: {
      eyebrow: 'Bila mtandao · Offline',
      title: 'Hakuna mtandao darasani? Jaza mahudhurio hata hivyo.',
      text: 'Mahudhurio na kuhesabu jioni bwenini vinafanya kazi bila mtandao. Simu inahifadhi ulichojaza na kukituma mtandao ukirudi. Upau ulio juu unaonyesha kila wakati kinachosubiri.',
      points: [
        { title: 'Simu yoyote yenye kivinjari', text: 'Hakuna haja ya duka la programu.' },
        {
          title: 'Orodha za darasa zinabaki kwenye simu',
          text: 'Kwa siku 7 bila mtandao, kisha zinafutwa kwa usalama.',
        },
        {
          title: 'Hakuna kinachopotea',
          text: 'Kumbukumbu zinazosubiri kutumwa zinabaki kwenye simu, hata baada ya kutoka.',
        },
      ],
    },
    roles: {
      eyebrow: 'Kwa shule yako',
      title: 'Mfumo mmoja, kila mtu anaona sehemu yake.',
      lead: 'Kwa shule moja au taasisi yenye shule kadhaa: awali, msingi na sekondari, za kutwa na za bweni.',
      items: [
        {
          role: 'Mkurugenzi',
          other: 'Director',
          text: 'Shule zote za taasisi: wanafunzi, ada, mitihani, watumiaji na majukumu.',
        },
        {
          role: 'Mwalimu mkuu',
          other: 'Head teacher',
          text: 'Shule yake: mikondo, madaftari na matokeo; anasahihisha mahudhurio na alama hadi mwisho wa muhula.',
        },
        {
          role: 'Mwalimu wa taaluma',
          other: 'Academic teacher',
          text: 'Mitihani, orodha za alama na matokeo ya shule.',
        },
        {
          role: 'Mhasibu',
          other: 'Bursar',
          text: 'Akaunti za ada, malipo, kumbukumbu za malipo na orodha ya madeni.',
        },
        {
          role: 'Katibu',
          other: 'Secretary',
          text: 'Uandikishaji wa wanafunzi na mawasiliano ya watoto.',
        },
        {
          role: 'Walimu, Matroni, Patroni',
          other: 'Teachers, Matron, Patron',
          text: 'Mahudhurio ya darasa lao na kuhesabu katika mabweni yao, kwa simu.',
        },
      ],
    },
    privacy: {
      eyebrow: 'Ulinzi wa taarifa · Data protection',
      title: 'Taarifa za watoto zinatunzwa kwa uangalifu.',
      lead: 'darasani inasaidia shule yako kutimiza Sheria ya Ulinzi wa Taarifa Binafsi ya 2022. Kila taasisi ya shule ina taarifa zake, zimetenganishwa kabisa na za wengine.',
      items: [
        {
          strong: 'Majukumu yanaamua nani anaona nini.',
          text: 'Hali ya mtoto inaonyeshwa tu kwa wenye ruhusa ya kuisoma, na kila toleo linaonyesha aliyeliandika.',
        },
        {
          strong: 'Kila badiliko linarekodiwa',
          text: 'katika kumbukumbu za ukaguzi. Kilichofutwa kinakwenda kwenye pipa la taka na kinaweza kurudishwa.',
        },
        {
          strong: 'Jifunzeni kwanza',
          text: 'katika mazingira ya majaribio, na watoto wa kubuni, kabla ya kuweka taarifa halisi.',
        },
        {
          strong: 'Nakala za akiba kila siku',
          text: 'na kuingia kwa hatua ya pili ya uthibitisho.',
        },
      ],
    },
    start: {
      eyebrow: 'Jinsi ya kuanza',
      title: 'Jaribuni kwanza na walimu wenu.',
      steps: [
        {
          title: 'Wasiliana nasi',
          text: 'Kwa simu, WhatsApp au barua pepe. Tueleze kuhusu shule yako, na tutakuonyesha darasani.',
        },
        {
          title: 'Fanyeni mazoezi',
          text: 'Walimu wenu wanajaribu kila hatua katika mazingira ya majaribio, na taarifa za kubuni, kwa lugha yao.',
        },
        {
          title: 'Anzeni mkiwa tayari',
          text: 'Washeni sehemu mnazohitaji tu: mahudhurio kwanza, ada au bweni baadaye.',
        },
      ],
    },
    faq: {
      title: 'Maswali',
      items: [
        {
          question: 'Je, tunahitaji vifaa vipya?',
          answer:
            'Hapana. darasani inafanya kazi kwenye kivinjari cha simu na kompyuta ambazo walimu wenu tayari wanazo.',
        },
        {
          question: 'Je, kila kitu kipo kwa Kiswahili?',
          answer:
            'Ndiyo. Kila skrini ya programu ipo kwa Kiswahili na Kiingereza, na kila mtu anachagua lugha yake. Kumbukumbu za malipo kwa wazazi ziko kwa Kiswahili kila wakati.',
        },
        {
          question: 'Tunaweza kusimamia shule kadhaa?',
          answer:
            'Ndiyo. Taasisi yenye shule kadhaa inafanya kazi katika mfumo mmoja. Mkurugenzi anaona shule zote, watumishi wa shule wanaona shule yao.',
        },
        {
          question: 'Je, inafanya kazi bila intaneti?',
          answer:
            'Mahudhurio na kuhesabu jioni bwenini vinafanya kazi bila mtandao. Simu inahifadhi ulichojaza na kukituma mtandao ukirudi.',
        },
        {
          question: 'Inagharimu kiasi gani?',
          answer:
            'Inategemea mahitaji ya shule yako. Tueleze kuhusu shule yako, na tutalizungumza pamoja.',
          contact: 'Wasiliana nasi',
        },
      ],
    },
    cta: {
      title: 'Ungependa kuona darasani shuleni kwako?',
      primary: 'Wasiliana nasi',
      secondary: 'Soma mwongozo wa mtumiaji',
    },
    screens: {
      school: 'Upendo Primary',
      register: {
        label:
          'Daftari la mahudhurio la Darasa la IV A katika programu ya darasani, bila mtandao: kumbukumbu mbili zinasubiri kutumwa.',
        stream: 'Darasa la IV A',
      },
      fees: {
        label:
          'Akaunti ya ada ya mtoto katika programu ya darasani: salio, awamu na malipo kwa taslimu na M-Pesa.',
      },
    },
  },
  contact: {
    title: 'Zungumza nasi.',
    lead: 'Tueleze kuhusu shule yako. Tutakuonyesha darasani kwa taarifa za mfano na kujibu maswali yako, kwa Kiswahili au Kiingereza.',
    details: {
      email: 'Barua pepe',
      phone: 'Simu',
      whatsapp: 'WhatsApp',
      whatsappLink: 'Andika kwenye WhatsApp',
      reply: 'Tunajibu',
      replyTime: (days) => `ndani ya siku ${days} za kazi`,
    },
    form: {
      label: 'Fomu ya mawasiliano',
      name: 'Jina lako',
      role: 'Nafasi yako',
      roleNone: 'Tafadhali chagua',
      roles: ['Mkurugenzi', 'Mwalimu mkuu', 'Mhasibu', 'Nyingine'],
      school: 'Shule au taasisi',
      phone: 'Simu au WhatsApp',
      email: 'Barua pepe',
      optional: '(si lazima)',
      message: 'Ujumbe',
      consent: 'Ninakubali darasani itumie taarifa zangu kujibu ombi langu.',
      privacyLink: 'Sera ya faragha',
      submit: 'Tuma ujumbe',
      honeypot: 'Acha sehemu hii wazi',
    },
    errors: {
      name: 'Tafadhali andika jina lako.',
      school: 'Tafadhali andika shule au taasisi yako.',
      phone: 'Tafadhali andika namba ya simu au WhatsApp.',
      email: 'Tafadhali andika barua pepe sahihi, au iache wazi.',
      message: 'Tafadhali andika ujumbe.',
      consent: 'Tafadhali kubali ili tuweze kujibu ombi lako.',
    },
    done: {
      title: 'Barua pepe yako iko tayari.',
      before: 'Programu yako ya barua pepe inapaswa kufunguka na ujumbe wako. Isipofunguka, ',
      link: 'fungua barua pepe iliyoandaliwa',
      after: ' au tuandikie moja kwa moja.',
    },
  },
} satisfies SiteText;

export default sw;
