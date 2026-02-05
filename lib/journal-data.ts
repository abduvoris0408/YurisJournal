export const journalInfo = {
  title: 'ЮРИСТ АХБОРОТНОМАСИ',
  subtitle: 'Юрист Таҳбири – Lawyer Herald',
  description: 'Ҳуқуқий, ижтимоий ва илмий-амалий журнали',
  issue2025_6: {
    year: 2025,
    number: 6,
    description: 'Юридик каднрларни қайта тайёрлаш ва малакасини ошириш институти ҳамда Ўзбекистон Республикасининг йетакчи олий таълим ва илмий-тадқиқот муассасалари профессор-ўқитувчилари, докторантлари, мустақил изланувчилари ва амалиётчи ҳуқуқшуносларининг жамобашыварӣ асарлари.',
    mainText: 'Журналнинг ушбу сонида юридик фанлар сохасидаги долзарб масалалар, қонунчилигидаги янгилик ҳамда ҳуқуқни қўллаш амалиётига оид илмий-тахлилий мақолалар ўрин олган.',
    congratulations: 'Муаллифларни янги сон чоп этилгани билан табрикламиз ҳамда илмий фаолиятларида улкан муваффақиятлар тилаймиз!!!',
  }
}

export const currentIssue = {
  id: 'issue-2025-6',
  year: 2025,
  number: 6,
  title: 'ЮРИСТ АХБОРОТНОМАСИ 2025-йил 6-сон',
  published: '2025-06-15',
  description: 'Ҳуқуқий, ижтимоий ва илмий-амалий журналининг янги сони',
  editors: ['Дир. ҳ. Қодиров А.Н.', 'Мас. тахр. Ниязов О.Ш.'],
}

export const articles = [
  {
    id: 1,
    title: {
      uz: 'Конституцияда ўзгартирилг қўйилган норматив-ҳуқуқий актларнинг қўллаш амалиёти',
      ru: 'Практика применения нормативно-правовых актов с изменениями в Конституцию',
      en: 'Application practice of normative legal acts with constitutional amendments'
    },
    section: 'Конституция ҳуқуқи',
    authors: ['Шерматов М.Х.', 'Тўхтаров Н.Н.'],
    abstract: {
      uz: 'Мақолада Конституцияда ўзгартирилғи ўтказилган қўллаш масалалари ўрганилган ва янги норма-тив қўллаш тартибилари таклиф этилган.',
      ru: 'В статье исследуются вопросы применения изменений Конституции и предлагаются новые порядки нормативного применения.',
      en: 'The article examines the application of constitutional amendments and proposes new normative procedures.'
    },
    keywords: ['Конституция', 'норматив акт', 'қўллаш'],
    doi: '10.52864/16-01-02-01',
    pages: '5-12',
    published: '2025-06-15'
  },
  {
    id: 2,
    title: {
      uz: 'Инвестиция ҳуқуқидаги давлат ҳимояси механизми',
      ru: 'Механизм государственной защиты в инвестиционном праве',
      en: 'State protection mechanism in investment law'
    },
    section: 'Сўдга кўбайтқан масалалар',
    authors: ['Ғўлимова З.Р.', 'Халилов И.А.'],
    abstract: {
      uz: 'Инвестицион лойиҳаларнинг давлат кутиқиши масалалари ўрганилниб, пракикатнинг чанағани тахлил этилди.',
      ru: 'Исследованы вопросы государственной защиты инвестиционных проектов и проанализирована практика защиты.',
      en: 'State protection of investment projects and practical aspects of protection are analyzed.'
    },
    keywords: ['инвестиция', 'давлат ҳимояси', 'амалиёт'],
    doi: '10.52864/16-01-02-02',
    pages: '13-25',
    published: '2025-06-15'
  },
  {
    id: 3,
    title: {
      uz: 'Адлия тизимида ахлоқий талабалар',
      ru: 'Этические требования в судебной системе',
      en: 'Ethical requirements in the judicial system'
    },
    section: 'Ҳуқуқ ва этика',
    authors: ['Раҳимов С.Х.'],
    abstract: {
      uz: 'Адлия сотирувларининг ахлоқий жавобгарлиги ва фарзанд қилишнинг ўрганилмиши.',
      ru: 'Исследуется моральная ответственность судов и принципы их функционирования.',
      en: 'Moral responsibility of judicial authorities and their operational principles are examined.'
    },
    keywords: ['адлия', 'ахлоқ', 'жавобгарлик'],
    doi: '10.52864/16-01-02-03',
    pages: '26-35',
    published: '2025-06-15'
  },
  {
    id: 4,
    title: {
      uz: 'Қўл ќӯримчи ҳуқуқлари ва уларнинг ҳимояси',
      ru: 'Права рабочих и их защита',
      en: 'Workers rights and their protection'
    },
    section: 'Ишчи ҳуқуқи',
    authors: ['Норбаев У.А.', 'Собирова Ф.Н.'],
    abstract: {
      uz: 'Ишчилар ҳуқуқларининг қўллаш ва ҳимояси масалаларининг замонавий ҳолатини ўрганилган.',
      ru: 'Исследуются современные вопросы защиты прав рабочих и их реализации.',
      en: 'Modern aspects of workers rights protection and implementation are studied.'
    },
    keywords: ['ишчи', 'ҳуқуқ', 'ҳимоя'],
    doi: '10.52864/16-01-02-04',
    pages: '36-48',
    published: '2025-06-15'
  },
  {
    id: 5,
    title: {
      uz: 'Оилавий муносабатлар ҳуқуқи',
      ru: 'Семейное право',
      en: 'Family law'
    },
    section: 'Оилавий ҳуқуқ',
    authors: ['Рахмонов А.Р.'],
    abstract: {
      uz: 'Оилавий мулоқот масалаларининг қўллаш амалиёти ва замонавий қараш.',
      ru: 'Практика применения семейного права и современный подход.',
      en: 'Family law practice and contemporary approaches are analyzed.'
    },
    keywords: ['оила', 'мулоқот', 'бақо'],
    doi: '10.52864/16-01-02-05',
    pages: '49-62',
    published: '2025-06-15'
  },
  {
    id: 6,
    title: {
      uz: 'Жинояй ҳуқуқидаги янги қараш',
      ru: 'Новый подход в уголовном праве',
      en: 'New approaches in criminal law'
    },
    section: 'Жинояй ҳуқуқи',
    authors: ['Қуронов Ҳ.М.', 'Эргашев У.Э.'],
    abstract: {
      uz: 'Жинояй ҳуқуқида янги қўллаш масалалари ва қўлланилиш тартибининг таҳлили.',
      ru: 'Новые вопросы применения уголовного права и анализ порядка его применения.',
      en: 'New aspects of criminal law and analysis of application procedures.'
    },
    keywords: ['жинояй', 'қўллаш', 'жазо'],
    doi: '10.52864/16-01-02-06',
    pages: '63-77',
    published: '2025-06-15'
  },
]

export const issues = [
  { id: 'issue-2025-6', year: 2025, number: 6, published: '2025-06-15', articles: 6 },
  { id: 'issue-2025-5', year: 2025, number: 5, published: '2025-05-15', articles: 8 },
  { id: 'issue-2025-4', year: 2025, number: 4, published: '2025-04-15', articles: 7 },
  { id: 'issue-2025-3', year: 2025, number: 3, published: '2025-03-15', articles: 6 },
  { id: 'issue-2025-2', year: 2025, number: 2, published: '2025-02-15', articles: 8 },
  { id: 'issue-2025-1', year: 2025, number: 1, published: '2025-01-15', articles: 7 },
  { id: 'issue-2024-12', year: 2024, number: 12, published: '2024-12-15', articles: 6 },
  { id: 'issue-2024-11', year: 2024, number: 11, published: '2024-11-15', articles: 7 },
]

export const sections = [
  { id: 'constitutional', name: 'Конституция ҳуқуқи' },
  { id: 'administrative', name: 'Маъмурий ҳуқуқ' },
  { id: 'civil', name: 'Фуқаролик ҳуқуқи' },
  { id: 'criminal', name: 'Жинояй ҳуқуқи' },
  { id: 'family', name: 'Оилавий ҳуқуқ' },
  { id: 'labor', name: 'Ишчи ҳуқуқи' },
  { id: 'international', name: 'Халқаро ҳуқуқ' },
  { id: 'business', name: 'Бизнес ҳуқуқи' },
]
