'use client'

import Link from 'next/link'

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/50">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="font-semibold text-foreground mb-3 sm:mb-4 text-sm sm:text-base">Журнал ҳақида</h3>
            <p className="text-xs sm:text-sm text-foreground/60 leading-relaxed">
              ЮРИСТ АХБОРОТНОМАСИ — ҳуқуқий ва илмий-амалий мақолалар нашр этадиган электрон журнал.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-3 sm:mb-4 text-sm sm:text-base">Навигация</h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <Link href="/" className="text-foreground/60 hover:text-foreground transition-colors">
                  Бош саҳифа
                </Link>
              </li>
              <li>
                <Link href="/latest" className="text-foreground/60 hover:text-foreground transition-colors">
                  Янги сон
                </Link>
              </li>
              <li>
                <Link href="/archive" className="text-foreground/60 hover:text-foreground transition-colors">
                  Архив
                </Link>
              </li>
            </ul>
          </div>

          {/* For Authors */}
          <div>
            <h3 className="font-semibold text-foreground mb-3 sm:mb-4 text-sm sm:text-base">Муаллифларга</h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <Link href="/requirements" className="text-foreground/60 hover:text-foreground transition-colors">
                  Талабалар
                </Link>
              </li>
              <li>
                <Link href="/ethics" className="text-foreground/60 hover:text-foreground transition-colors">
                  Этика қоидалари
                </Link>
              </li>
              <li>
                <Link href="/publishing" className="text-foreground/60 hover:text-foreground transition-colors">
                  Нашр қилиш
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-foreground mb-3 sm:mb-4 text-sm sm:text-base">Боғланиш</h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li className="text-foreground/60">
                Email: journal@uz
              </li>
              <li className="text-foreground/60">
                Phone: +998 (71) 200-00-00
              </li>
              <li className="text-foreground/60">
                Ташкент, Ўзбекистон
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-border pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs sm:text-sm text-foreground/60 text-center sm:text-left">
            © 2025 ЮРИСТ АХБОРОТНОМАСИ. Барча ҳуқуқлар сақланган.
          </p>
          <div className="flex gap-4 sm:gap-6 text-xs sm:text-sm">
            <Link href="#" className="text-foreground/60 hover:text-foreground transition-colors">
              Махфийлик
            </Link>
            <Link href="#" className="text-foreground/60 hover:text-foreground transition-colors">
              Шартлар
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
