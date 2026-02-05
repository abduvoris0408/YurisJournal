export interface Article {
  id: string
  title: {
    uz: string
    ru: string
    en: string
  }
  authors: string[]
  abstract: {
    uz: string
    ru: string
    en: string
  }
  keywords: {
    uz: string[]
    ru: string[]
    en: string[]
  }
  doi: string
  published: string
  issue: number
  year: number
  pdfUrl: string
  section: string
}

export const articles: Article[] = [
  {
    id: '1',
    title: {
      uz: 'Jismoniy va yuridik shaxslarning murojaatlari bilan ishlash',
      ru: 'Работа с обращениями физических и юридических лиц',
      en: 'Handling Appeals from Natural and Legal Persons',
    },
    authors: ['A. Karimov', 'B. Toshev'],
    abstract: {
      uz: 'Ushbu maqolada murojaatlarni ko\'rib chiqish tartibi va qonunchilikdagi muammolar tahlil qilinadi.',
      ru: 'В статье анализируются порядок рассмотрения обращений и проблемы в законодательстве.',
      en: 'This article analyzes the procedure for handling appeals and issues in the legislation.',
    },
    keywords: {
      uz: ['murojaatlar', 'qonunchilik', 'davlat organlari'],
      ru: ['обращения', 'законодательство', 'государственные органы'],
      en: ['appeals', 'legislation', 'state bodies'],
    },
    doi: '10.1234/lawyer-herald.001',
    published: '2024-01-15',
    issue: 1,
    year: 2024,
    pdfUrl: '/articles/001.pdf',
    section: 'Constitutional Law',
  },
  {
    id: '2',
    title: {
      uz: 'Yuridik xizmat tushunchasi va davlat boshqaruvi',
      ru: 'Концепция юридического обслуживания и государственное управление',
      en: 'Concept of Legal Services and State Administration',
    },
    authors: ['D. Aliyev', 'E. Shodmonov'],
    abstract: {
      uz: 'Yuridik xizmatning rolini davlat boshqaruvi tizimida o\'rganish.',
      ru: 'Изучение роли юридического обслуживания в системе государственного управления.',
      en: 'Study of the role of legal services in the state administration system.',
    },
    keywords: {
      uz: ['yuridik xizmat', 'davlat boshqaruvi', 'huquqiy ta\'minot'],
      ru: ['юридическое обслуживание', 'государственное управление', 'правовое обеспечение'],
      en: ['legal services', 'state administration', 'legal support'],
    },
    doi: '10.1234/lawyer-herald.002',
    published: '2024-02-20',
    issue: 1,
    year: 2024,
    pdfUrl: '/articles/002.pdf',
    section: 'Administrative Law',
  },
  {
    id: '3',
    title: {
      uz: 'Familiya ҳуқуқи muammolari',
      ru: 'Проблемы семейного права',
      en: 'Issues in Family Law',
    },
    authors: ['F. Nazarova', 'G. Begmatov'],
    abstract: {
      uz: 'Familiya ҳуқуқидаги zamonaviy muammolar va ularning yechimi.',
      ru: 'Современные проблемы в семейном праве и их решения.',
      en: 'Contemporary issues in family law and their solutions.',
    },
    keywords: {
      uz: ['familiya ҳуқуқи', 'marriage', 'inheritance'],
      ru: ['семейное право', 'брак', 'наследство'],
      en: ['family law', 'marriage', 'inheritance'],
    },
    doi: '10.1234/lawyer-herald.003',
    published: '2024-03-10',
    issue: 2,
    year: 2024,
    pdfUrl: '/articles/003.pdf',
    section: 'Family Law',
  },
  {
    id: '4',
    title: {
      uz: 'Savdo qonunini tahlil',
      ru: 'Анализ торгового законодательства',
      en: 'Analysis of Commercial Law',
    },
    authors: ['H. Rashidov'],
    abstract: {
      uz: 'Milliy savdo qonunining xalqaro standartlarga muvofiqliği.',
      ru: 'Соответствие национального торгового законодательства международным стандартам.',
      en: 'Compliance of national commercial law with international standards.',
    },
    keywords: {
      uz: ['savdo', 'qonun', 'xalqaro standartlar'],
      ru: ['торговля', 'закон', 'международные стандарты'],
      en: ['trade', 'law', 'international standards'],
    },
    doi: '10.1234/lawyer-herald.004',
    published: '2024-03-25',
    issue: 2,
    year: 2024,
    pdfUrl: '/articles/004.pdf',
    section: 'Commercial Law',
  },
  {
    id: '5',
    title: {
      uz: 'Jinoyat huquqi va jazo',
      ru: 'Уголовное право и наказание',
      en: 'Criminal Law and Punishment',
    },
    authors: ['I. Ergashev', 'J. Mirzaev'],
    abstract: {
      uz: 'Jinoyat hukumatining modernizatsiyasi va jazo tizimining islohoti.',
      ru: 'Модернизация уголовного законодательства и реформа системы наказаний.',
      en: 'Modernization of criminal law and reform of the punishment system.',
    },
    keywords: {
      uz: ['jinoyat', 'jazo', 'modernizatsiya'],
      ru: ['преступление', 'наказание', 'модернизация'],
      en: ['crime', 'punishment', 'modernization'],
    },
    doi: '10.1234/lawyer-herald.005',
    published: '2024-04-05',
    issue: 3,
    year: 2024,
    pdfUrl: '/articles/005.pdf',
    section: 'Criminal Law',
  },
  {
    id: '6',
    title: {
      uz: 'Korruptsiyaga qarshi kurash',
      ru: 'Борьба с коррупцией',
      en: 'Fighting Corruption',
    },
    authors: ['K. Hakimov'],
    abstract: {
      uz: 'Korruptsiyani oldini olish uchun huquqiy vositalar.',
      ru: 'Правовые средства предотвращения коррупции.',
      en: 'Legal means of preventing corruption.',
    },
    keywords: {
      uz: ['korruptsiya', 'oldini olish', 'qonun'],
      ru: ['коррупция', 'профилактика', 'закон'],
      en: ['corruption', 'prevention', 'law'],
    },
    doi: '10.1234/lawyer-herald.006',
    published: '2024-04-20',
    issue: 3,
    year: 2024,
    pdfUrl: '/articles/006.pdf',
    section: 'Administrative Law',
  },
]

export const issues = [
  { issue: 1, year: 2024, articles: articles.filter(a => a.issue === 1) },
  { issue: 2, year: 2024, articles: articles.filter(a => a.issue === 2) },
  { issue: 3, year: 2024, articles: articles.filter(a => a.issue === 3) },
]
