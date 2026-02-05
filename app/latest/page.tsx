'use client'

import Link from 'next/link'
import { articles, currentIssue } from '@/lib/journal-data'
import { FileText, Download, ArrowRight, BookOpen } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function LatestPage() {
  const latestArticles = articles.slice(0, 6)

  return (
    <div className="w-full">
      {/* Header - Issue Info */}
      <section className="py-8 sm:py-12 md:py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/10 to-accent/10 dark:from-primary/5 dark:to-accent/5 border-b border-border">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-4 text-primary">
            <BookOpen className="h-6 w-6" />
            <span className="text-sm font-semibold">{currentIssue.year}-йил {currentIssue.number}-сон</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 text-foreground">
            {currentIssue.title}
          </h1>
          <p className="text-base sm:text-lg text-foreground/70 mb-4">
            {currentIssue.description}
          </p>
          <p className="text-sm text-foreground/60">
            Нашр этилгани: {currentIssue.published}
          </p>
        </div>
      </section>

      {/* Articles List */}
      <section className="py-8 sm:py-12 md:py-16 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-5xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold mb-8 text-foreground">Мақолалар ва мавзулар</h2>
          <div className="space-y-4 sm:space-y-6">
            {latestArticles.map((article, index) => (
              <article key={article.id} className="rounded-lg border border-border bg-card hover:bg-accent transition-colors overflow-hidden">
                <div className="p-4 sm:p-6">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 mb-3">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-primary/10 text-primary text-xs sm:text-sm font-semibold">
                        {index + 1}
                      </span>
                      <span className="inline-block px-2 sm:px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium whitespace-nowrap">
                        {article.section}
                      </span>
                    </div>
                    <span className="text-xs text-foreground/50 ml-auto sm:ml-0">{article.pages}-бет</span>
                  </div>
                  
                  <Link href={`/article/${article.id}`}>
                    <h3 className="text-base sm:text-lg font-semibold text-foreground mb-2 sm:mb-3 hover:text-primary transition-colors line-clamp-2">
                      {article.title.uz}
                    </h3>
                  </Link>
                  
                  <p className="text-xs sm:text-sm text-foreground/70 mb-3 sm:mb-4 line-clamp-2">
                    {article.abstract.uz}
                  </p>
                  
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 text-xs mb-4 pb-4 border-t border-border pt-4">
                    <div>
                      <span className="text-foreground/60 block text-xs mb-1">Муаллиф(лар)</span>
                      <p className="font-medium text-foreground text-xs">{article.authors.join(', ')}</p>
                    </div>
                    <div>
                      <span className="text-foreground/60 block text-xs mb-1">DOI</span>
                      <p className="font-medium text-foreground text-xs font-mono">{article.doi}</p>
                    </div>
                    <div>
                      <span className="text-foreground/60 block text-xs mb-1">Нашр</span>
                      <p className="font-medium text-foreground text-xs">{currentIssue.year}/{currentIssue.number}</p>
                    </div>
                    <div>
                      <span className="text-foreground/60 block text-xs mb-1">Калит сўзлар</span>
                      <p className="font-medium text-foreground text-xs">{article.keywords.slice(0, 1).join(', ')}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <Link href={`/article/${article.id}`}>
                      <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                        <FileText className="h-4 w-4" />
                        <span className="hidden sm:inline">Тўлиқ матн</span>
                        <span className="sm:hidden">Матн</span>
                      </Button>
                    </Link>
                    <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                      <Download className="h-4 w-4" />
                      <span className="hidden sm:inline">PDF</span>
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Load More */}
          <div className="mt-10 sm:mt-12 text-center">
            <Link href="/archive">
              <Button size="lg" className="gap-2">
                Архивни кўриш <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
