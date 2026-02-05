'use client'

import { CheckCircle2 } from 'lucide-react'
import { useState } from 'react'

export default function PublishingPage() {
  const [language, setLanguage] = useState('uz'); // Declare the language variable

  return (
    <div className="w-full">
      {/* Header */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 border-b border-border">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2 text-foreground">Нашр қилиш жараёни</h1>
          <p className="text-foreground/60">
            Нашр қилиш жараёни тўғрисида
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-8">
          {language === 'uz' && (
            <>
              <div>
                <h2 className="heading-md mb-4">Нашр Жараёни</h2>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <CheckCircle2 className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">1. Мақола Қабулқилиши</h3>
                      <p className="text-foreground/70">Муаллиф мақолани жўнатади ва системага қўл қўйиш кодининг тасдиқи олинади.</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <CheckCircle2 className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">2. Редакциона Текширов</h3>
                      <p className="text-foreground/70">Мақола редакциона жиҳатдан текширилади ва бериш қўллаб унванини тасдиқ қилади.</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <CheckCircle2 className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">3. Рецензия Жараёни</h3>
                      <p className="text-foreground/70">Мақола 2-3 та масъул рецензентга жўнатилади ва ишчи баҳолайди.</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <CheckCircle2 className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">4. Муаллифнинг Жавоби</h3>
                      <p className="text-foreground/70">Муаллиф рецензентлар тўғрисида мулохаза билан жавоб беради.</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <CheckCircle2 className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">5. Қабулқилиш ёки Рад Қилиш</h3>
                      <p className="text-foreground/70">Редакцион совет мақолани қабул қилади, жаҳон қилади ёки рад қилади.</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <CheckCircle2 className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">6. Қўл Бериш ва Нашр</h3>
                      <p className="text-foreground/70">Қабул қилинган мақола қўл берилади ва электрон журналда нашр қилинади.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="heading-md mb-4">Вақт Шартлари</h2>
                <ul className="space-y-2 text-foreground/70">
                  <li>• Редакциона текширов: 1-2 ҳафта</li>
                  <li>• Рецензия жараёни: 4-8 ҳафта</li>
                  <li>• Ўзгартириш ва қайта жўнатиш: 2-4 ҳафта</li>
                  <li>• Қўл бериш: 1-2 ҳафта</li>
                </ul>
              </div>
            </>
          )}

          {language === 'ru' && (
            <>
              <div>
                <h2 className="heading-md mb-4">Процесс публикации</h2>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <CheckCircle2 className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">1. Прием рукописи</h3>
                      <p className="text-foreground/70">Автор отправляет статью и получает номер подтверждения.</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <CheckCircle2 className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">2. Редакционная проверка</h3>
                      <p className="text-foreground/70">Статья проверяется редакцией и утверждается для рецензирования.</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <CheckCircle2 className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">3. Процесс рецензирования</h3>
                      <p className="text-foreground/70">Статья отправляется 2-3 независимым рецензентам для оценки.</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <CheckCircle2 className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">4. Ответ автора</h3>
                      <p className="text-foreground/70">Автор отвечает на комментарии рецензентов и вносит исправления.</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <CheckCircle2 className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">5. Принятие или отклонение</h3>
                      <p className="text-foreground/70">Редакционный совет принимает или отклоняет статью.</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <CheckCircle2 className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">6. Издание и публикация</h3>
                      <p className="text-foreground/70">Принятая статья готовится к печати и публикуется в электронном журнале.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="heading-md mb-4">Временные сроки</h2>
                <ul className="space-y-2 text-foreground/70">
                  <li>• Редакционная проверка: 1-2 недели</li>
                  <li>• Процесс рецензирования: 4-8 недель</li>
                  <li>• Внесение исправлений и повторная подача: 2-4 недели</li>
                  <li>• Подготовка к печати: 1-2 недели</li>
                </ul>
              </div>
            </>
          )}

          {language === 'en' && (
            <>
              <div>
                <h2 className="heading-md mb-4">Publishing Process</h2>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <CheckCircle2 className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">1. Manuscript Submission</h3>
                      <p className="text-foreground/70">Author submits the article and receives a confirmation number.</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <CheckCircle2 className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">2. Editorial Review</h3>
                      <p className="text-foreground/70">The manuscript is reviewed by the editorial team and approved for peer review.</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <CheckCircle2 className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">3. Peer Review Process</h3>
                      <p className="text-foreground/70">The manuscript is sent to 2-3 independent reviewers for evaluation.</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <CheckCircle2 className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">4. Author Response</h3>
                      <p className="text-foreground/70">The author responds to reviewer comments and makes necessary revisions.</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <CheckCircle2 className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">5. Acceptance or Rejection</h3>
                      <p className="text-foreground/70">The editorial board accepts or rejects the manuscript.</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <CheckCircle2 className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">6. Production and Publication</h3>
                      <p className="text-foreground/70">The accepted manuscript is prepared for publication in the electronic journal.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="heading-md mb-4">Timeline</h2>
                <ul className="space-y-2 text-foreground/70">
                  <li>• Editorial review: 1-2 weeks</li>
                  <li>• Peer review process: 4-8 weeks</li>
                  <li>• Revisions and resubmission: 2-4 weeks</li>
                  <li>• Production and publication: 1-2 weeks</li>
                </ul>
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  )
}
