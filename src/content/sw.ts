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
  legalSummary: 'Kwa ufupi',
  legal: {
    before: 'Hii ni tafsiri. Toleo la Kijerumani pekee ndilo lenye nguvu kisheria: ',
    legalNotice: 'Impressum (Kijerumani)',
    privacy: 'Datenschutzerklärung (Kijerumani)',
    after: '.',
  },
  meta: {
    home: {
      title: 'darasani – Usimamizi wa shule kwa Tanzania',
      description:
        'Ada, mahudhurio, matokeo ya mitihani na bweni kwa shule binafsi za Tanzania, kwa Kiswahili na Kiingereza. Mahudhurio na kuhesabu bwenini vinafanya kazi hata bila mtandao.',
    },
    contact: {
      title: 'Mawasiliano – darasani',
      description:
        'Tueleze kuhusu shule yako. Tutakuonyesha darasani na kujibu maswali yako, kwa Kiswahili au Kiingereza.',
    },
  },
  home: {
    hero: {
      eyebrow: 'Usimamizi wa shule kwa Tanzania',
      title: 'Jua nani amelipa ada, nani yupo darasani na nani yupo bwenini usiku huu.',
      lead: 'darasani inaweka ada, mahudhurio, matokeo ya mitihani na bweni la shule binafsi za Tanzania katika mfumo mmoja. Watumishi wako wanaitumia kwa Kiswahili au Kiingereza, kwenye simu ambazo tayari wanazo.',
      primary: 'Omba maonyesho',
      secondary: 'Ona inavyofanya kazi',
    },
    problem: {
      eyebrow: 'Tatizo',
      title: 'Shida za kila siku shuleni.',
      lead: 'Mengi ya haya tumejifunza kutoka taasisi ya shule tunayojenga nayo darasani. Huenda hata shule yako inayafahamu.',
      items: [
        {
          title: 'Malipo yanatoka kila mahali',
          text: 'Mzazi mmoja analipa benki, mwingine kwa M-Pesa au Airtel Money, mwingine taslimu. Mhasibu lazima atafute kila malipo ni ya mtoto gani.',
        },
        {
          title: 'Madeni ya zamani ni magumu kuthibitisha',
          text: 'Familia inasema imelipa. Jibu lipo kwenye kitabu cha risiti, stakabadhi ya benki au ujumbe kwenye simu ya mtu.',
        },
        {
          title: 'Mwanafunzi wa bweni hayupo wakati wa kuhesabu',
          text: 'Matroni anahitaji namba sahihi za simu mara moja. Namba hizo zipo kwenye faili ofisini.',
        },
        {
          title: 'Daftari linabaki darasani',
          text: 'Ili kujua nani hakuwepo wiki hii, mwalimu mkuu lazima akusanye madaftari.',
        },
        {
          title: 'Alama zinajumlishwa kwa mkono',
          text: 'Jumla, wastani na nafasi zinachukua jioni kadhaa, na alama moja yenye kosa inabadilisha mpangilio wa orodha nzima.',
        },
        {
          title: 'Mtandao unakatika',
          text: 'Kama mfumo unafanya kazi mtandaoni tu, walimu wanarudi kwenye karatasi mara ya kwanza intaneti inapokatika wakati wa somo.',
        },
      ],
    },
    amplify: {
      eyebrow: 'Hasara yake',
      title: 'Mstari mmoja wenye kosa kwenye kitabu cha ada.',
      paragraphs: [
        'Tuseme mama analipia watoto wawili kwa ujumbe mmoja wa M-Pesa, na kiasi chote kinaandikwa kwa jina la mtoto mmoja. Mwisho wa muhula mtoto wake wa pili yupo kwenye orodha ya wanaodaiwa. Mama anakasirika, na mhasibu anatumia mchana mzima kutafuta malipo hayo.',
        'Hili likitokea kwa familia ishirini, hakuna anayeiamini orodha tena. Kumbukumbu za malipo zinachelewa au zinakwenda kwa wazazi wasiohusika, huku mishahara, chakula na matengenezo vikihitaji kulipwa kila mwezi.',
        'Bwenini, pengo kama hili ni hatari. Mtoto asipoonekana saa tatu usiku, namba ya simu ya wazazi wake haipaswi kuwa ndani ya ofisi iliyokwisha kufungwa.',
      ],
    },
    story: {
      eyebrow: 'darasani ilikotoka',
      title: 'Inajengwa pamoja na taasisi ya shule nchini Tanzania.',
      paragraphs: [
        'Tulianza na taasisi moja yenye shule ya awali, ya msingi na ya sekondari yenye bweni. Tuliuliza ada zinalipwaje huko, nani anahesabu watoto jioni na nani anasaini orodha gani, kisha tukajenga darasani kwa kufuata majibu hayo.',
        'Walimu wa huko waliijaribu kwa wanafunzi wa kubuni na kutuambia kisichofaa. Walilinganisha daftari letu la mwezi na Daftari la mahudhurio lao wenyewe. Pia wanafundisha Jumamosi, jambo ambalo hatukulipanga. Sasa darasani inaliweza.',
        'darasani bado ni changa. Shule yako ikijiunga sasa, unazungumza moja kwa moja na wanaoijenga.',
      ],
    },
    fees: {
      eyebrow: 'Ada · Fees',
      title: 'Kila malipo kwa mtoto anayehusika.',
      text: 'Unaweka ada kwa kila darasa na mwaka na kuzigawa kwa awamu. Mhasibu anaweka malipo kutoka kwenye stakabadhi ya benki au ujumbe wa pesa kwa simu, na anaweza kuyagawa kwa ndugu. Salio jipya linaonekana papo hapo.',
      points: [
        'Benki, M-Pesa, Mixx by Yas, Airtel Money, HaloPesa na taslimu',
        'Orodha ya ada zilizochelewa, na barua za kumbukumbu ya malipo kwa Kiswahili za kuchapishia wazazi',
        'Uthibitisho wa malipo kama PDF, wenye salio jipya la kila mtoto',
        'Mkurugenzi tu ndiye anayeweza kubatilisha malipo, na ubatilisho unabaki kuonekana',
      ],
    },
    areas: [
      {
        eyebrow: 'Bweni · Boarding',
        title: 'Kuhesabu katika kila bweni, kila jioni',
        text: 'Matroni au Patroni anamwekea alama kila mtoto wakati wa kuhesabu jioni na tena bwenini. Mtoto akikosekana, simu inaonyesha nani apigiwe kwanza, kisha namba za wazazi.',
      },
      {
        eyebrow: 'Mahudhurio · Attendance',
        title: 'Daftari la darasa kwenye simu',
        text: 'Walimu wanaweka kwa kila mtoto kama yupo, amechelewa, hayupo au ameruhusiwa. Mwisho wa mwezi unachapisha Daftari la mahudhurio kama PDF na kulisaini.',
      },
      {
        eyebrow: 'Mitihani · Exams',
        title: 'Matokeo bila kikokotoo',
        text: 'Walimu wa masomo wanaingiza alama zao. darasani inahesabu jumla, wastani, madaraja na nafasi. Uongozi wa shule unakagua matokeo na kuyachapisha, kama PDF au Excel.',
      },
    ],
    offline: {
      eyebrow: 'Bila mtandao · Offline',
      title: 'Mahudhurio na kuhesabu bwenini vinafanya kazi bila mtandao.',
      text: 'Simu inahifadhi kile watumishi wako wanachoingiza na kukituma mtandao ukirudi. Upau ulio juu unaonyesha ni kumbukumbu ngapi bado zinasubiri. Sehemu nyingine, kama ada na mitihani, zinahitaji mtandao.',
      points: [
        {
          title: 'Hakuna cha kusakinisha',
          text: 'Watumishi wako wanafungua darasani kwenye kivinjari cha simu yao.',
        },
        {
          title: 'Orodha za darasa kwa siku 7',
          text: 'Zinabaki kwenye simu hadi siku 7 bila mtandao. Baada ya hapo zinafutwa ili kuwalinda watoto.',
        },
        {
          title: 'Kumbukumbu zinasubiri kwenye simu',
          text: 'Zinatumwa ndani ya siku 7, mtu yuleyule akiwa ameingia na ana mtandao. Anayetoka kabla ya hapo anapata onyo kwanza.',
        },
      ],
    },
    roles: {
      eyebrow: 'Kwa shule yako',
      title: 'Faida kwa watumishi wako.',
      lead: 'Kila mtu anaona sehemu ya shule anayofanyia kazi. Taasisi yenye shule kadhaa, kuanzia awali hadi sekondari, inafanya kazi katika mfumo mmoja.',
      items: [
        {
          role: 'Mkurugenzi',
          other: 'Director',
          text: 'Anafungua darasani na kuona ni kiasi gani cha ada zinazodaiwa kimeingia, kwa kila shule.',
        },
        {
          role: 'Mhasibu',
          other: 'Bursar',
          text: 'Anampata mtoto na malipo yake wakati mzazi bado yupo kwenye simu.',
        },
        {
          role: 'Mwalimu mkuu',
          other: 'Head teacher',
          text: 'Anaona madarasa gani yamejaza mahudhurio leo na madaftari gani bado hayajajazwa.',
        },
        {
          role: 'Mwalimu wa taaluma',
          other: 'Academic teacher',
          text: 'Anaona orodha gani za alama bado hazijafika, na anachapisha orodha ya matokeo alama zote zikiingia.',
        },
        {
          role: 'Katibu',
          other: 'Secretary',
          text: 'Anatunza mawasiliano, picha na hati za mtoto katika taarifa moja ya mwanafunzi.',
        },
        {
          role: 'Walimu, Matroni, Patroni',
          other: 'Teachers, Matron, Patron',
          text: 'Wanajaza mahudhurio au kuhesabu bwenini kwa simu yao wenyewe, hata bila mtandao.',
        },
      ],
    },
    privacy: {
      eyebrow: 'Ulinzi wa taarifa · Data protection',
      title: 'Nani anaweza kuona nini kuhusu mtoto.',
      lead: 'Shule inajua mambo ya faragha kuhusu watoto wake, kama hali ya familia au ugonjwa. Katika darasani, taarifa za kila taasisi zimetenganishwa na za wengine wote, na jukumu la mtu linaamua anachoweza kufungua.',
      items: [
        {
          strong: 'Hali ya mtoto, ambayo ni ya siri,',
          text: 'inaonekana kwa mkurugenzi, mwalimu mkuu na mwalimu wa darasa tu.',
        },
        {
          strong: 'Kila badiliko linarekodiwa,',
          text: 'pamoja na mtu na muda. Kilichofutwa kinaweza kurejeshwa kwa muda fulani.',
        },
        {
          strong: 'Kuingia kuna hatua mbili:',
          text: 'nenosiri na, kwa mfano, msimbo kutoka programu kwenye simu.',
        },
        {
          strong: 'Nakala za akiba zinafanywa kila siku.',
          text: 'Zimesimbwa kwa njia fiche na zinahifadhiwa mahali tofauti.',
        },
      ],
    },
    offer: {
      eyebrow: 'Unachopata',
      title: 'Jaribuni kwanza, kisha anzeni na sehemu mnayoihitaji zaidi.',
      items: [
        {
          title: 'Maonyesho',
          text: 'Tunakuonyesha darasani kwa wanafunzi wa kubuni na kujibu maswali yako, kwa Kiswahili au Kiingereza.',
        },
        {
          title: 'Mazoezi kwa watumishi wako',
          text: 'Watumishi wako wanajaribu kila hatua kwa taarifa za kubuni kabla ya kumwingiza mtoto halisi wa kwanza.',
        },
        {
          title: 'Mwongozo kwa kila jukumu',
          text: 'Kuanzia mkurugenzi hadi mpishi, kila jukumu lina mwongozo wake wa kuanzia wenye picha za programu, kwa Kiswahili na Kiingereza.',
        },
        {
          title: 'Video kwa kila jukumu',
          text: 'Zinaonyesha hatua za kila siku kwenye programu. Tunazitengeneza kwa kila jukumu, kwa Kiswahili na Kiingereza, tukianza na walimu, Matroni, Patroni na wapishi.',
        },
        {
          title: 'Orodha yako ya wanafunzi kutoka Excel',
          text: 'Unajaza kiolezo chetu cha Excel. darasani inakuonyesha hakikisho lenye makosa yaliyowekewa alama kabla ya chochote kuhifadhiwa.',
        },
        {
          title: 'Sehemu mnazotumia tu',
          text: 'Ada, bweni, stoo ya jikoni, vifaa vya shule na wafadhili, kila moja inaweza kuwashwa au kuzimwa. Mahudhurio na mitihani vipo kila wakati.',
        },
      ],
    },
    faq: {
      title: 'Maswali',
      items: [
        {
          question: 'Je, tunahitaji vifaa vipya?',
          answer:
            'Kwa kawaida hapana. Watumishi wako wanahitaji simu janja au kompyuta yenye kivinjari. Simu ya kawaida isiyo na kivinjari haitoshi.',
        },
        {
          question: 'Je, darasani imeunganishwa na M-Pesa au benki yetu?',
          answer:
            'Kwa sasa hapana. Wazazi wanailipa shule kama wanavyofanya leo, na mhasibu anaweka malipo kutoka kwenye stakabadhi au ujumbe. Pesa hazipiti kamwe kwenye darasani.',
        },
        {
          question: 'Je, lazima tuandike wanafunzi wote upya?',
          answer:
            'Hapana. Mnaweza kuwaingiza kutoka kiolezo cha Excel, pamoja na darasa na wazazi wao. Mnakagua hakikisho na kusahihisha makosa hapo kabla wanafunzi hawajaongezwa.',
        },
        {
          question: 'Mtandao ukikatika inakuwaje?',
          answer:
            'Watumishi wako bado wanaweza kujaza mahudhurio na kuhesabu bwenini. Simu inatuma kumbukumbu mtandao ukirudi. Kwa mengine yote mnahitaji mtandao.',
        },
        {
          question: 'Je, kila kitu kipo kwa Kiswahili?',
          answer:
            'Ndiyo. Kila mtu anachagua Kiswahili au Kiingereza. Kumbukumbu za malipo kwa wazazi ziko kwa Kiswahili kila wakati.',
        },
        {
          question: 'Tunaweza kusimamia shule kadhaa?',
          answer:
            'Ndiyo. Mkurugenzi anaona shule zote za taasisi, na watumishi wa shule wanaona shule yao.',
        },
        {
          question: 'Inagharimu kiasi gani?',
          answer:
            'Inategemea ukubwa wa shule yako na sehemu mnazotumia. Tueleze kuhusu shule yako, na tutakupa bei.',
          contact: 'Wasiliana nasi',
        },
      ],
    },
    cta: {
      title: 'Tueleze shule yako inavyofanya kazi, nasi tutakuonyesha darasani.',
      primary: 'Omba maonyesho',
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
    },
    form: {
      label: 'Fomu ya mawasiliano',
      name: 'Jina lako',
      role: 'Nafasi yako',
      roleNone: 'Tafadhali chagua',
      roles: ['Mkurugenzi', 'Mwalimu mkuu', 'Mhasibu', 'Nyingine'],
      school: 'Shule au taasisi',
      phone: 'Simu',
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
      phone: 'Tafadhali andika namba ya simu.',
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
