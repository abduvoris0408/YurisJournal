'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { articles, issues, currentIssue, journalInfo } from '@/lib/journal-data'
import { ArrowRight, BookOpen, Users, FileText, Calendar } from 'lucide-react'

export default function HomePage() {
  const language = 'en'

  const latestArticles = articles.slice(0, 3)
  
  const labelMap = {
    uz: {
      latest: 'Янги сон',
      archive: 'Архив',
      description: 'Электрон журналга хуш келибсиз',
      articles: 'Мақолалар',
      issues: 'Сонлар',
      languages: 'Тиллар',
      latestArticlesTitle: 'Сўнгги мақолалар',
      latestArticlesDesc: 'Журналимизда сўнгги нашр этилган мақолалар',
      viewAll: 'Барчасини кўриш',
      whatWeOffer: 'Нима берамиз',
      peerReview: 'Масъул мақолалар',
      peerReviewDesc: 'Барча мақолалар илмий шўрода тасдиқланган',
      expertEditors: 'Маҳоратли редакторлар',
      expertEditorsDesc: 'Ҳуқуқий соҳанинг бўйич маҳоратли редакторлар',
      support: 'Қўллаб қўв',
      supportDesc: 'Муаллифларга тўлиқ қўллаб қўв',
      submitArticle: 'Мақола жўнатмоқчимисиз?',
      submitDesc: 'Ҳуқуқий мақолаларни жўнатиш ҳуқуқи бор. Қўлланмага асосан жўнатинг.',
      requirements: 'Талабалар',
      forAuthors: 'Муаллифларга'
    },
    ru: {
      latest: 'Новый выпуск',
      archive: 'Архив',
      description: 'Добро пожаловать в электронный журнал',
      articles: 'Статей',
      issues: 'Выпусков',
      languages: 'Языков',
      latestArticlesTitle: 'Последние статьи',
      latestArticlesDesc: 'Недавно опубликованные статьи в нашем журнале',
      viewAll: 'Смотреть все',
      whatWeOffer: 'Что мы предлагаем',
      peerReview: 'Рецензируемые статьи',
      peerReviewDesc: 'Все статьи проходят научную экспертизу',
      expertEditors: 'Опытные редакторы',
      expertEditorsDesc: 'Опытные редакторы в области права',
      support: 'Поддержка',
      supportDesc: 'Полная поддержка авторов',
      submitArticle: 'Хотите отправить статью?',
      submitDesc: 'Приветствуем статьи по праву. Следуйте нашим рекомендациям.',
      requirements: 'Требования',
      forAuthors: 'Авторам'
    },
    en: {
      latest: 'Latest Issue',
      archive: 'Archive',
      description: 'Welcome to the electronic journal',
      articles: 'Articles',
      issues: 'Issues',
      languages: 'Languages',
      latestArticlesTitle: 'Latest Articles',
      latestArticlesDesc: 'Recently published articles in our journal',
      viewAll: 'View All',
      whatWeOffer: 'What We Offer',
      peerReview: 'Peer-Reviewed Articles',
      peerReviewDesc: 'All articles are peer-reviewed',
      expertEditors: 'Expert Editors',
      expertEditorsDesc: 'Expert editors in legal field',
      support: 'Support',
      supportDesc: 'Full author support',
      submitArticle: 'Want to Submit an Article?',
      submitDesc: 'We welcome legal articles. Follow our guidelines.',
      requirements: 'Requirements',
      forAuthors: 'For Authors'
    }
  }
  
  const labels = labelMap[language]

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative py-12 sm:py-16 md:py-24 lg:py-32 flex items-center justify-center bg-gradient-to-br from-primary/10 to-accent/10 dark:from-primary/5 dark:to-accent/5 overflow-hidden">
        <div className="absolute inset-0 opacity-20 dark:opacity-5 pointer-events-none">
          <div className="absolute top-10 left-5 sm:top-20 sm:left-10 w-40 h-40 sm:w-72 sm:h-72 bg-primary/20 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" />
          <div className="absolute bottom-10 right-5 sm:bottom-20 sm:right-10 w-40 h-40 sm:w-72 sm:h-72 bg-accent/20 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" />
        </div>
        
        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-6 sm:mb-8">
            <div className="inline-flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-primary/10 text-primary mb-6 sm:mb-8 text-xs sm:text-sm">
              <BookOpen className="h-3 w-3 sm:h-4 sm:w-4" />
              <span className="font-medium">{journalInfo.subtitle}</span>
            </div>
          </div>
          
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 text-balance text-primary">
            {journalInfo.title}
          </h1>
          
          <p className="text-base sm:text-lg md:text-xl text-foreground/70 mb-4 sm:mb-6 max-w-3xl mx-auto">
            {journalInfo.description}
          </p>
          
          <p className="text-sm sm:text-base text-foreground/60 mb-6 sm:mb-8 max-w-3xl mx-auto leading-relaxed">
            A premier peer-reviewed journal dedicated to advancing legal scholarship and professional discourse in Central Asia. We publish rigorous research, insightful commentary, and innovative perspectives on law, governance, and policy.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-10 sm:mb-14">
            <Link href="/latest" className="w-full sm:w-auto">
              <Button size="lg" className="gap-2 w-full sm:w-auto">
                <Calendar className="h-4 w-4" />
                {labels.latest} <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/archive" className="w-full sm:w-auto">
              <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
                {labels.archive}
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 pt-10 sm:pt-14 border-t border-border">
            <div className="text-center">
              <div className="text-3xl sm:text-5xl font-bold text-primary mb-2 sm:mb-3">{articles.length}+</div>
              <div className="text-xs sm:text-sm font-medium text-foreground/70">{labels.articles} Published</div>
              <div className="text-xs text-foreground/50 mt-1">Peer-reviewed and indexed</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-5xl font-bold text-primary mb-2 sm:mb-3">{issues.length}+</div>
              <div className="text-xs sm:text-sm font-medium text-foreground/70">{labels.issues} Released</div>
              <div className="text-xs text-foreground/50 mt-1">Regularly updated</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-5xl font-bold text-primary mb-2 sm:mb-3">3</div>
              <div className="text-xs sm:text-sm font-medium text-foreground/70">{labels.languages}</div>
              <div className="text-xs text-foreground/50 mt-1">English, Uzbek, Russian</div>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Articles with Image */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-8 mb-8 sm:mb-12">
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 text-foreground">{labels.latestArticlesTitle}</h2>
              <p className="text-sm sm:text-base text-foreground/60">
                {labels.latestArticlesDesc}
              </p>
            </div>
            <Link href="/latest" className="w-full sm:w-auto">
              <Button variant="outline" className="gap-2 w-full sm:w-auto bg-transparent">
                {labels.viewAll} <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
            {/* Featured Image */}
            <div className="lg:col-span-1 rounded-lg overflow-hidden border border-border">
              <div className="relative h-64 sm:h-80 lg:h-96 w-full">
                <Image
                  src="/legal-research.jpg"
                  alt="Legal research and academic publishing"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
            </div>

            {/* Articles Cards */}
            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              {latestArticles.map(article => (
                <Link
                  key={article.id}
                  href={`/article/${article.id}`}
                  className="group flex flex-col rounded-lg border border-border bg-card p-4 sm:p-6 hover:bg-accent transition-colors h-full"
                >
                  <div className="inline-flex items-center px-2 sm:px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium mb-3 sm:mb-4 w-fit">
                    {article.section}
                  </div>
                  
                  <h3 className="font-semibold text-sm sm:text-base text-foreground mb-2 line-clamp-3 group-hover:text-primary transition-colors">
                    {article.title.uz}
                  </h3>
                  
                  <p className="text-xs sm:text-sm text-foreground/60 mb-4 line-clamp-2 flex-grow">
                    {article.abstract.uz}
                  </p>
                  
                  <div className="flex flex-col gap-2 pt-4 border-t border-border">
                    <div className="text-xs text-foreground/50 line-clamp-1">
                      {article.authors.join(', ')}
                    </div>
                    <span className="text-xs font-medium text-primary">DOI: {article.doi}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-card/50">
        <div className="w-full max-w-7xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 sm:mb-12 text-foreground">
            {labels.whatWeOffer}
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
            {/* Features List */}
            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
              <div className="text-center p-4 sm:p-6">
                <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-lg bg-primary/10 text-primary mb-3 sm:mb-4">
                  <FileText className="h-6 w-6" />
                </div>
                <h3 className="font-semibold text-foreground mb-2 text-sm sm:text-base">
                  {labels.peerReview}
                </h3>
                <p className="text-foreground/60 text-xs sm:text-sm">
                  {labels.peerReviewDesc}
                </p>
              </div>

              <div className="text-center p-4 sm:p-6">
                <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-lg bg-primary/10 text-primary mb-3 sm:mb-4">
                  <Users className="h-6 w-6" />
                </div>
                <h3 className="font-semibold text-foreground mb-2 text-sm sm:text-base">
                  {labels.expertEditors}
                </h3>
                <p className="text-foreground/60 text-xs sm:text-sm">
                  {labels.expertEditorsDesc}
                </p>
              </div>

              <div className="text-center p-4 sm:p-6">
                <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-lg bg-primary/10 text-primary mb-3 sm:mb-4">
                  <BookOpen className="h-6 w-6" />
                </div>
                <h3 className="font-semibold text-foreground mb-2 text-sm sm:text-base">
                  {labels.support}
                </h3>
                <p className="text-foreground/60 text-xs sm:text-sm">
                  {labels.supportDesc}
                </p>
              </div>

              <div className="text-center p-4 sm:p-6">
                <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-lg bg-primary/10 text-primary mb-3 sm:mb-4">
                  <Calendar className="h-6 w-6" />
                </div>
                <h3 className="font-semibold text-foreground mb-2 text-sm sm:text-base">
                  Тез жавоб
                </h3>
                <p className="text-foreground/60 text-xs sm:text-sm">
                  Мақола сўнгги маълумотларини қабул қилиш
                </p>
              </div>
            </div>

            {/* Publishing Image */}
            <div className="lg:col-span-1 rounded-lg overflow-hidden border border-border">
              <div className="relative h-64 sm:h-80 lg:h-96 w-full">
                <Image
                  src="/publishing.jpg"
                  alt="Publishing and peer review process"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 text-foreground">
            {labels.submitArticle}
          </h2>
          
          <p className="text-sm sm:text-base text-foreground/70 mb-6 sm:mb-8">
            {labels.submitDesc}
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <Link href="/requirements" className="w-full sm:w-auto">
              <Button variant="outline" size="lg" className="w-full sm:w-auto bg-transparent">
                {labels.requirements}
              </Button>
            </Link>
            <Link href="/authors" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto">
                {labels.forAuthors}
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
