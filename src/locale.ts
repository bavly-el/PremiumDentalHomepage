import { arabicCopy } from './arabic-copy'
import { arabicTreatments } from './arabic-treatments'
import { clinic } from './clinic-content'

export type Language = 'ar' | 'en'
export const languageKey = 'dentora-language'
export const dictionary = { ...arabicCopy, ...arabicTreatments }
export const isLanguage = (value?: string | null): value is Language => value === 'ar' || value === 'en'
export const translate = (language: Language, text: string, values?: Record<string, string>) => {
  const phrase = language === 'ar' && Object.hasOwn(dictionary, text) ? dictionary[text] : text
  return values ? phrase.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? '') : phrase
}
export const direction = (language: Language) => language === 'ar' ? 'rtl' : 'ltr'
export const languageTag = (language: Language) => language === 'ar' ? 'ar-EG' : 'en'
export const localizedPath = (base: string, language: Language, path: string) => `${base}${language}${path ? `/${path}` : '/'}`
export const pageTitle = (language: Language, page: string, title: string) => {
  const brand = language === 'ar' ? `عيادة ${translate(language, clinic.name)} للأسنان` : `${clinic.name} ${clinic.descriptor}`
  const label = translate(language, title)
  return page === '' ? `${brand} — ${label}` : `${label} — ${brand}`
}
