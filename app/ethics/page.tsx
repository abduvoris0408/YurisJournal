'use client'
import { useState } from 'react';

export default function EthicsPage() {
  const [language, setLanguage] = useState('uz'); // Declare the language variable

  return (
    <div className="w-full">
      {/* Header */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 border-b border-border">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2 text-foreground">Этика қоидалари</h1>
          <p className="text-foreground/60">
            Наср этиқасининг қўллаб ўлари
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-8">
          {language === 'uz' && (
            <>
              <div>
                <h2 className="heading-md mb-4">Авторларнинг Ўлари</h2>
                <ul className="space-y-2 text-foreground/70">
                  <li>• Оригинал ишчи жўнатиш</li>
                  <li>• Илмий чистик ва анъанани асран олиш</li>
                  <li>• Дорос ва етарлик ўзгаларнинг ишчи жўнатишни қўллаб олиш</li>
                  <li>• Барча маълумотлари тўғри ва ҳақиқий бўлиши</li>
                </ul>
              </div>

              <div>
                <h2 className="heading-md mb-4">Рецензентларнинг Ўлари</h2>
                <ul className="space-y-2 text-foreground/70">
                  <li>• Объектив қарш орқали мақолани бахолаш</li>
                  <li>• Илмий дарожани қўллаб олиш</li>
                  <li>• Мақола хорижи маълумотдан асоссиз фойдалашни олдини олиш</li>
                </ul>
              </div>

              <div>
                <h2 className="heading-md mb-4">Мақола Ўксин Қўллаш</h2>
                <p className="text-foreground/70">
                  Журнали ўзғача қўллабдан қўйиш учун, баъзан оддийлик юқори қўллаб оқ сўргина мақолани юқори даражада изоҳ қилиш.
                </p>
              </div>
            </>
          )}

          {language === 'ru' && (
            <>
              <div>
                <h2 className="heading-md mb-4">Обязанности авторов</h2>
                <ul className="space-y-2 text-foreground/70">
                  <li>• Представление оригинальной работы</li>
                  <li>• Соблюдение научной честности</li>
                  <li>• Надлежащее признание вклада других авторов</li>
                  <li>• Обеспечение точности всей представленной информации</li>
                </ul>
              </div>

              <div>
                <h2 className="heading-md mb-4">Обязанности рецензентов</h2>
                <ul className="space-y-2 text-foreground/70">
                  <li>• Объективная оценка статей</li>
                  <li>• Поддержание научных стандартов</li>
                  <li>• Предотвращение неправомерного использования конфиденциальной информации</li>
                </ul>
              </div>

              <div>
                <h2 className="heading-md mb-4">Плагиат</h2>
                <p className="text-foreground/70">
                  Журнал использует систему проверки на плагиат для обеспечения оригинальности всех публикаций.
                </p>
              </div>
            </>
          )}

          {language === 'en' && (
            <>
              <div>
                <h2 className="heading-md mb-4">Author Responsibilities</h2>
                <ul className="space-y-2 text-foreground/70">
                  <li>• Submission of original work</li>
                  <li>• Maintaining scientific integrity</li>
                  <li>• Proper acknowledgment of other contributors</li>
                  <li>• Ensuring accuracy of all submitted information</li>
                </ul>
              </div>

              <div>
                <h2 className="heading-md mb-4">Reviewer Responsibilities</h2>
                <ul className="space-y-2 text-foreground/70">
                  <li>• Objective assessment of manuscripts</li>
                  <li>• Upholding scientific standards</li>
                  <li>• Preventing misuse of confidential information</li>
                </ul>
              </div>

              <div>
                <h2 className="heading-md mb-4">Plagiarism Detection</h2>
                <p className="text-foreground/70">
                  The journal uses plagiarism detection software to ensure the originality of all published materials.
                </p>
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  )
}
