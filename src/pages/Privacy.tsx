import { useLanguage } from '../context/LanguageContext'
import { privacyIntro, privacySections, privacyUpdated } from '../data/privacy'
import { seoFor, usePageMeta } from '../hooks/usePageMeta'

export function Privacy() {
  const { t, lang } = useLanguage()
  usePageMeta(seoFor('/privacidad', lang).title, seoFor('/privacidad', lang).description)

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-bold text-brand-950 sm:text-4xl dark:text-white">{t.nav.privacy}</h1>
      <p className="mt-2 text-sm text-slate-500 dark:text-night-400">
        {lang === 'es' ? 'Última actualización' : 'Last updated'}: {privacyUpdated[lang]}
      </p>
      <p className="mt-6 text-slate-700 dark:text-night-300">{privacyIntro[lang]}</p>

      <div className="mt-10 space-y-8">
        {privacySections.map((section) => (
          <section key={section.title.es}>
            <h2 className="text-xl font-semibold text-brand-950 dark:text-white">{section.title[lang]}</h2>
            {section.body[lang].map((paragraph) => (
              <p key={paragraph} className="mt-3 text-slate-700 dark:text-night-300">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
      </div>
    </div>
  )
}
