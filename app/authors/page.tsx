'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { CheckCircle2, FileText, Users, BookOpen } from 'lucide-react'

export default function AuthorsPage() {
  const language = 'uz'

  const benefits = [
    {
      icon: CheckCircle2,
      title: 'Масъул Ишчилар',
      description: 'Сўнгги яхши рецензентлари',
    },
    {
      icon: FileText,
      title: 'Тез Жараён',
      description: 'Тез рецензия ва нашр қилиш',
    },
    {
      icon: Users,
      title: 'Қўллаб-қўв',
      description: 'Жараён давомида тўлиқ қўллаб-қўв',
    },
    {
      icon: BookOpen,
      title: 'Кўл Дастур',
      description: 'Батафсил мақола ёзиш қўлланма',
    },
  ]

  return (
    <div className="w-full">
      {/* Header */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 border-b border-border">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2 text-foreground">Муаллифларга</h1>
          <p className="text-foreground/60">
            Юрист журналига мақола жўнатишга ҳуш келибсиз
          </p>
        </div>
      </section>

      {/* Why Publish With Us */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">
            Нима Биз?
          </h2>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {benefits.map((benefit, idx) => {
              const Icon = benefit.icon
              return (
                <div key={idx} className="rounded-lg border border-border bg-card p-6">
                  <Icon className="h-8 w-8 text-primary mb-4" />
                  <h3 className="font-semibold text-foreground mb-2">{benefit.title}</h3>
                  <p className="text-foreground/60 text-sm">{benefit.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-card/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">
            Жараён
          </h2>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: 1, title: 'Мақола Жўнатиш' },
              { step: 2, title: 'Ишчилар Текширяди' },
              { step: 3, title: 'Рецензия' },
              { step: 4, title: 'Нашр' },
            ].map((item) => (
              <div key={item.step} className="relative">
                <div className="rounded-lg border border-border bg-background p-6 text-center">
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary text-primary-foreground font-bold mb-4">
                    {item.step}
                  </div>
                  <p className="font-semibold text-foreground">{item.title}</p>
                </div>
                {item.step < 4 && (
                  <div className="absolute top-1/2 -right-3 transform -translate-y-1/2 hidden md:block">
                    <div className="w-6 h-1 bg-primary/30" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Get Started */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 text-foreground">
            Бошлаш
          </h2>

          <p className="text-foreground/70 mb-8">
            Қўлланмани ўқиб, мақолаңизни жўнатишга тайёр бўлинг
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/requirements">
              <Button variant="outline" size="lg">
                Талабалар
              </Button>
            </Link>
            <Button size="lg">
              Мақола Жўнатиш
            </Button>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-card/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">
            Сўрашнар
          </h2>

          <div className="space-y-4">
            {[
              {
                q: 'Мақола ниндай тилда ёзилиши керак?',
                a: 'Узбек, рус ёки инглиз тилларида',
              },
              {
                q: 'Қўлланма қанди?',
                a: 'Одатан 2-3 ой',
              },
              {
                q: 'Нашр харажатлари борми?',
                a: 'Йўқ, жумалалари бепул',
              },
            ].map((item, idx) => (
              <div key={idx} className="rounded-lg border border-border bg-background p-6">
                <h3 className="font-semibold text-foreground mb-2">{item.q}</h3>
                <p className="text-foreground/60">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
