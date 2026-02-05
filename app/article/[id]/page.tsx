'use client'

import Link from 'next/link'
import { articles, currentIssue } from '@/lib/journal-data'
import { Download, ChevronLeft, Copy, Check, Share2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useState } from 'react'
import { t } from 'i18next'
import { language } from '@/lib/language'

export default function ArticlePage({ params }: { params: { id: string } }) {
  const [copied, setCopied] = useState(false)

  const article = articles.find(a => a.id === Number(params.id))

  if (!article) {
    return (
      <div className="w-full py-12 sm:py-20 text-center px-4">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-foreground">Мақола топилмади</h1>
        <Link href="/">
          <Button>Асосий саҳифага қайтиш</Button>
        </Link>
      </div>
    )
  }

  const handleCopyDOI = () => {
    navigator.clipboard.writeText(article.doi)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="w-full">
      {/* Breadcrumb & Back */}
      <div className="py-4 sm:py-6 px-4 sm:px-6 lg:px-8 border-b border-border">
        <div className="w-full max-w-4xl mx-auto">
          <Link href="/latest" className="inline-flex items-center gap-2 text-xs sm:text-sm text-foreground/60 hover:text-foreground transition-colors">
            <ChevronLeft className="h-4 w-4" />
            Орқага
          </Link>
        </div>
      </div>

      {/* Article Header */}
      <section className="py-8 sm:py-12 md:py-16 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-4xl mx-auto">
          <div className="mb-4 sm:mb-6">
            <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium mb-4">
              {article.section}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-foreground text-balance">{article.title.uz}</h1>

          {/* Metadata */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8 pb-6 sm:pb-8 border-b border-border">
            <div>
              <p className="text-xs text-foreground/60 uppercase tracking-wider mb-2">Муаллиф(лар)</p>
              <p className="font-medium text-foreground text-sm">{article.authors.join(', ')}</p>
            </div>
            <div>
              <p className="text-xs text-foreground/60 uppercase tracking-wider mb-2">Нашр қилинди</p>
              <p className="font-medium text-foreground text-sm">{new Date(article.published).toLocaleDateString('uz-UZ')}</p>
            </div>
            <div>
              <p className="text-xs text-foreground/60 uppercase tracking-wider mb-2">Сон</p>
              <p className="font-medium text-foreground text-sm">{currentIssue.number}/{currentIssue.year}</p>
            </div>
            <div>
              <p className="text-xs text-foreground/60 uppercase tracking-wider mb-2">DOI</p>
              <p className="font-medium text-foreground text-xs font-mono">{article.doi}</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-2 sm:gap-3 mb-8 sm:mb-12">
            <Button size="lg" className="gap-2 text-sm">
              <Download className="h-4 w-4" />
              <span className="hidden sm:inline">PDF кўриш</span>
              <span className="sm:hidden">PDF</span>
            </Button>
            <Button variant="outline" size="lg" onClick={handleCopyDOI} className="gap-2 text-sm bg-transparent">
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copied ? 'Нусхаланди' : 'DOI нусхалаш'}
            </Button>
          </div>

          {/* Abstract Section */}
          <div className="mb-8 sm:mb-12">
            <h2 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 text-foreground">Резюме</h2>
            <p className="text-foreground/70 leading-relaxed text-sm sm:text-base">
              {article.abstract.uz}
            </p>
          </div>

          {/* Keywords Section */}
          <div className="mb-8 sm:mb-12 pb-8 sm:pb-12 border-b border-border">
            <h2 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 text-foreground">Калит сўзлар</h2>
            <div className="flex flex-wrap gap-2">
              {article.keywords.map((keyword, idx) => (
                <span key={idx} className="px-2 sm:px-3 py-1 rounded-full bg-secondary/10 text-secondary text-xs sm:text-sm">
                  {keyword}
                </span>
              ))}
            </div>
          </div>

          {/* Full Text Placeholder */}
          <div className="mb-8 sm:mb-12">
            <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-foreground">Мақола Матни</h2>
            <div className="prose dark:prose-invert max-w-none">
              <p className="text-foreground/70 leading-relaxed text-sm sm:text-base">
                Мақола матни PDF файлда мавжуд. Бўйича PDF файлни юклап олиш учун "PDF кўриш" батони босинг.
              </p>
            </div>
          </div>

          {/* Related Articles */}
          <div className="border-t border-border pt-8 sm:pt-12">
            <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-foreground">Ўхшаш Мақолалар</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {articles
                .filter(a => a.id !== article.id && a.section === article.section)
                .slice(0, 2)
                .map(related => (
                  <Link key={related.id} href={`/article/${related.id}`} className="group rounded-lg border border-border bg-card p-3 sm:p-4 hover:bg-accent transition-colors">
                    <h3 className="font-semibold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors text-sm sm:text-base">
                      {related.title.uz}
                    </h3>
                    <p className="text-xs text-foreground/50">{related.authors[0]}</p>
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
