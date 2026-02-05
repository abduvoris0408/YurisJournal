'use client'

import { CheckCircle2 } from 'lucide-react'
import { useState } from 'react'

export default function RequirementsPage() {
  const [language, setLanguage] = useState('uz');

  return (
    <div className="w-full">
      {/* Header */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 border-b border-border">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2 text-foreground">Талабалар</h1>
          <p className="text-foreground/60">
            Мақолаларга қўйилган талабалар ва қўллаб
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto prose dark:prose-invert max-w-none">
          {language === 'uz' && (
            <div className="space-y-8">
              <div>
                <h2 className="heading-md mb-4">Умумий Талабалар</h2>
                <ul className="space-y-3">
                  <li className="flex gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Мақолани A4 форматда жўнатиш керак</span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>14 пункт шрифт (Times New Roman)</span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Юқори ва паст жанублари 2 см</span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Сол ва ўнг жанублари 2,5 см</span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Сатр орасидан 1,5</span>
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="heading-md mb-4">Мақола Сўзи</h2>
                <p className="text-foreground/70">
                  Мақола тўлиқ матни (мазкур, рўйхат, адабиёт ҳамда салолари) 8000 дан 12000 сўзгача бўлиши керак.
                </p>
              </div>

              <div>
                <h2 className="heading-md mb-4">Мақола Тўзилиши</h2>
                <ol className="space-y-3 list-decimal list-inside">
                  <li className="text-foreground/70">Саловат (узбек, рус ва инглиз тилларида)</li>
                  <li className="text-foreground/70">Муаллифлар исми ва ташкилотлари</li>
                  <li className="text-foreground/70">Хўлоса (400-600 сўз)</li>
                  <li className="text-foreground/70">Калит сўзлар (5-8 та)</li>
                  <li className="text-foreground/70">Мақола матни</li>
                  <li className="text-foreground/70">Адабиёт рўйхати</li>
                </ol>
              </div>

              <div>
                <h2 className="heading-md mb-4">Адабиёт Қўллаш</h2>
                <p className="text-foreground/70 mb-3">
                  Адабиётларни Harvard қўллаш усулида килиш керак.
                </p>
              </div>
            </div>
          )}

          {language === 'ru' && (
            <div className="space-y-8">
              <div>
                <h2 className="heading-md mb-4">Общие требования</h2>
                <ul className="space-y-3">
                  <li className="flex gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Формат документа A4</span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Шрифт Times New Roman, 14 пт</span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Поля сверху и снизу: 2 см</span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Левое и правое поле: 2,5 см</span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Интерлиния: 1,5</span>
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="heading-md mb-4">Объем статьи</h2>
                <p className="text-foreground/70">
                  Полный объем статьи (включая аннотацию, список литературы и приложения) должен быть от 8000 до 12000 слов.
                </p>
              </div>

              <div>
                <h2 className="heading-md mb-4">Структура статьи</h2>
                <ol className="space-y-3 list-decimal list-inside">
                  <li className="text-foreground/70">Заголовок на трех языках</li>
                  <li className="text-foreground/70">Авторы и их организации</li>
                  <li className="text-foreground/70">Аннотация (400-600 слов)</li>
                  <li className="text-foreground/70">Ключевые слова (5-8 слов)</li>
                  <li className="text-foreground/70">Основной текст</li>
                  <li className="text-foreground/70">Список литературы</li>
                </ol>
              </div>

              <div>
                <h2 className="heading-md mb-4">Цитирование</h2>
                <p className="text-foreground/70 mb-3">
                  Используйте стиль Harvard для цитирования источников.
                </p>
              </div>
            </div>
          )}

          {language === 'en' && (
            <div className="space-y-8">
              <div>
                <h2 className="heading-md mb-4">General Requirements</h2>
                <ul className="space-y-3">
                  <li className="flex gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Document format: A4</span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Font: Times New Roman, 14pt</span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Top and bottom margins: 2 cm</span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Left and right margins: 2.5 cm</span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Line spacing: 1.5</span>
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="heading-md mb-4">Article Length</h2>
                <p className="text-foreground/70">
                  The total length of the article (including abstract, references, and appendices) should be between 8000 and 12000 words.
                </p>
              </div>

              <div>
                <h2 className="heading-md mb-4">Article Structure</h2>
                <ol className="space-y-3 list-decimal list-inside">
                  <li className="text-foreground/70">Title in three languages</li>
                  <li className="text-foreground/70">Authors and their affiliations</li>
                  <li className="text-foreground/70">Abstract (400-600 words)</li>
                  <li className="text-foreground/70">Keywords (5-8 words)</li>
                  <li className="text-foreground/70">Main text</li>
                  <li className="text-foreground/70">References</li>
                </ol>
              </div>

              <div>
                <h2 className="heading-md mb-4">Citation Style</h2>
                <p className="text-foreground/70 mb-3">
                  Please use Harvard style for citations.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
