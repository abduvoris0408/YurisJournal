'use client'

import Link from 'next/link'
import { issues } from '@/lib/journal-data'
import { ArrowRight, Calendar } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function ArchivePage() {
  return (
    <div className="w-full">
      {/* Header */}
      <section className="py-8 sm:py-12 md:py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/10 to-accent/10 dark:from-primary/5 dark:to-accent/5 border-b border-border">
        <div className="w-full max-w-7xl mx-auto">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 text-foreground">Архив</h1>
          <p className="text-base sm:text-lg text-foreground/70">
            Журналимизнинг қўлланилмиши сонларининг бўлиниш архивлари
          </p>
        </div>
      </section>

      {/* Issues by Year */}
      <section className="py-8 sm:py-12 md:py-16 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-7xl mx-auto">
          {/* Group by year */}
          {[2025, 2024].map(year => {
            const yearIssues = issues.filter(i => i.year === year)
            return (
              <div key={year} className="mb-12 sm:mb-16">
                <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 text-foreground">{year}-йил</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                  {yearIssues.map((issue) => (
                    <Link
                      key={`${issue.year}-${issue.number}`}
                      href={`/latest`}
                      className="group rounded-lg border border-border bg-card hover:bg-accent transition-colors p-4 sm:p-6 flex flex-col"
                    >
                      <div className="flex items-center gap-2 mb-3 text-primary">
                        <Calendar className="h-5 w-5" />
                        <span className="text-sm font-semibold">{issue.number}-сон</span>
                      </div>
                      
                      <h3 className="text-lg sm:text-xl font-bold mb-2 text-foreground group-hover:text-primary transition-colors">
                        {issue.year}-йил
                      </h3>
                      
                      <p className="text-sm text-foreground/60 mb-4 flex-grow">
                        Нашр қилинди: {new Date(issue.published).toLocaleDateString('uz-UZ', { year: 'numeric', month: 'long', day: 'numeric' })}
                      </p>
                      
                      <div className="flex items-center justify-between pt-4 border-t border-border">
                        <span className="text-xs sm:text-sm font-medium text-foreground/70">
                          {issue.articles} мақола
                        </span>
                        <ArrowRight className="h-4 w-4 text-primary group-hover:translate-x-1 transition-transform" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
