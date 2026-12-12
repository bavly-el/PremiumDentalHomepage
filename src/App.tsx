import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { clinic, faqGroups, pageMeta, services } from './clinic-content'
import type { Question } from './clinic-content'
import { direction, isLanguage, languageKey, languageTag, localizedPath, pageTitle, translate } from './locale'
import type { Language } from './locale'

const nav = [['Home', ''], ['About Us', 'about'], ['Services', 'services'], ['Our Dentists', 'dentists'], ['Contact', 'contact']]
const highlights = [
  ['shield', 'Experienced Dental Professionals', 'Thoughtful care at every visit'],
  ['sparkle', 'Modern Dental Technology', 'Tools that support precise care'],
  ['heart', 'Personalized Patient Care', 'A plan that starts with listening'],
]
const reasons = [
  ['Experienced Dentists', 'A considered approach to your oral health.'],
  ['Modern Equipment', 'Digital tools that help you see and understand your options.'],
  ['Personalized Treatment Plans', 'Recommendations made with your needs and priorities in mind.'],
  ['Comfortable Environment', 'A calm space where there’s time to ask questions.'],
  ['Patient-Focused Care', 'Clear explanations and decisions made together.'],
]
const team = [
  { name: 'Dr. Elara Venn', specialty: 'General & Restorative Dentistry', image: 'elara', description: 'A preventive approach with a focus on making everyday dental care feel manageable.' },
  { name: 'Dr. Milo Arden', specialty: 'Implant & Cosmetic Dentistry', image: 'milo', description: 'A focus on restoring function while keeping the character of your natural smile.' },
  { name: 'Dr. Sena Vale', specialty: 'Orthodontic Care', image: 'sena', description: 'An interest in clear aligners and helping patients understand their treatment options.' },
]
const journey = [
  ['calendar', 'Book Your Appointment', 'Choose a visit type and a date that works for you.'],
  ['chat', 'Initial Consultation', 'Tell us about your goals and any concerns.'],
  ['clipboard', 'Personalized Treatment Plan', 'Review your options and decide what feels right.'],
  ['sparkle', 'Your Healthier Smile', 'Get guidance for caring for your smile between visits.'],
]
const testimonials = [
  ['I usually feel nervous at the dentist. Having each step explained before it happened made the whole visit feel much easier.', 'First-visit scenario'],
  ['I appreciated having time to ask questions and talk through my options before deciding what to do next.', 'Treatment-planning scenario'],
  ['The visit felt unhurried. I left knowing what to do at home and when to come back.', 'Preventive-care scenario'],
]
const faqs: Question[] = [
  ['How do I book my first appointment?', 'Use the booking button to try the appointment preview. This demo doesn’t send requests or reserve appointments.'],
  ['What happens at an initial consultation?', 'A first visit typically starts with a conversation about your dental history and concerns, followed by an examination. Your dentist will explain any findings and discuss next steps with you.'],
  ['Can I discuss more than one treatment at a visit?', 'Yes. A consultation is a good time to bring up all your concerns, so your dentist can help you prioritize and understand your options.'],
  ['What should I bring to my first clinic visit?', 'Bring a list of current medications and any relevant dental records or scans. Ask the clinic in advance if you’re unsure what else to bring.'],
  ['What if I feel anxious about dental treatment?', 'Let the team know before your visit or when you arrive. You can ask for step-by-step explanations, short breaks, and a pace that feels comfortable.'],
]

const drawings: Record<string, ReactNode> = {
  tooth: <path d="M12 4.4C9 1.6 3.6 2.7 3.5 7.9c0 3 1.9 5.5 2.4 8.5.4 2.5.9 5 2.5 5 1.1 0 1.4-1.2 1.8-3.4.3-1.9.9-3 1.8-3s1.5 1.1 1.8 3c.4 2.2.7 3.4 1.8 3.4 1.6 0 2.1-2.5 2.5-5 .5-3 2.4-5.5 2.4-8.5-.1-5.2-5.5-6.3-8.5-3.5Zm0 0 2 1.3" />,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
  diagonal: <path d="M6 18 18 6M7 6h11v11" />,
  back: <path d="M20 12H5m6 6-6-6 6-6" />,
  calendar: <><rect x="3.5" y="5.5" width="17" height="15" rx="2" /><path d="M7.5 3v5m9-5v5M4 10h16m-10 5 1.5 1.5L15 13" /></>,
  heart: <path d="M20.8 8.8c0 4.6-8.8 9.8-8.8 9.8s-8.8-5.2-8.8-9.8A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8.8 1.8Z" />,
  shield: <><path d="M12 21s7-3.5 7-9V5l-7-2-7 2v7c0 5.5 7 9 7 9Z" /><path d="m9 12 2 2 4-4" /></>,
  sparkle: <path d="M12 2c.7 5.6 3.4 8.3 9 9-5.6.7-8.3 3.4-9 9-.7-5.6-3.4-8.3-9-9 5.6-.7 8.3-3.4 9-9Zm7 14v6m-3-3h6" />,
  chat: <path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.1-4.9A8.5 8.5 0 1 1 20.5 11.5Z" />,
  clipboard: <><path d="M9 5H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3M8 12h8m-8 4h5" /><rect x="9" y="3" width="6" height="4" rx="1" /></>,
  check: <path d="m5 12 4 4L19 6" />,
  plus: <path d="M12 5v14M5 12h14" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  chevron: <path d="m6 9 6 6 6-6" />,
  location: <><path d="M19 10c0 5.1-7 10.5-7 10.5S5 15.1 5 10a7 7 0 0 1 14 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
  whatsapp: <><path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.1-4.9a8.5 8.5 0 1 1 16.4-3.9Z" /><path d="M9 8c-1.6 1.1.4 4 1.5 5s3.7 2.5 4.6 1l.4-.8-2.3-1.2-.8.7c-1.4-.5-2.1-1.4-2.5-2.5l.6-.7L9.7 8Z" /></>,
}

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" className={['arrow', 'back', 'diagonal'].includes(name) ? 'shrink-0 rtl:-scale-x-100' : 'shrink-0'}>{drawings[name]}</svg>
}

const wrap = 'mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16 xl:px-[76px]'
const section = 'py-18 md:py-24 xl:py-28'
const heading = 'font-display text-[clamp(2.55rem,4.5vw,4.2rem)] leading-[1.08] tracking-[-0.043em] text-balance'
const primary = 'inline-flex min-h-13 items-center justify-center gap-3 rounded-full bg-navy px-6 py-3 text-center text-sm font-bold text-white transition-colors hover:bg-blue'
const secondary = 'inline-flex min-h-13 items-center justify-center gap-3 rounded-full border border-[#afc4dc] px-6 py-3 text-center text-sm font-bold text-navy transition-colors hover:border-blue hover:bg-mist'
const textLink = 'inline-flex min-h-11 items-center gap-2 text-sm font-bold text-blue transition-colors hover:text-navy hover:underline'
const basePath = new URL(import.meta.env.BASE_URL, window.location.origin).pathname
const Locale = createContext<{ language: Language; setLanguage: (language: Language) => void }>({ language: 'ar', setLanguage: () => {} })
function useLocale() {
  const { language, setLanguage } = useContext(Locale)
  const t = (text: string, values?: Record<string, string>) => translate(language, text, values)
  const hrefFor = (page = '') => localizedPath(basePath, language, page)
  const serviceHref = (id: string) => hrefFor(`services/${id}`)
  const whatsappMessage = t('Hello {name}, I’d like to ask about booking a dental consultation.', { name: t(clinic.name) })
  const whatsappHref = (number = '') => `https://wa.me/${number}?text=${encodeURIComponent(whatsappMessage)}`
  const number = (value: number, digits = 1) => new Intl.NumberFormat(languageTag(language), { minimumIntegerDigits: digits, useGrouping: false }).format(value)
  return { language, setLanguage, t, hrefFor, serviceHref, whatsappMessage, whatsappHref, number }
}

function LanguageSwitcher() {
  const { language, setLanguage, t } = useLocale()
  return <div role="group" aria-label={t('Language')} dir="ltr" className="flex shrink-0 items-center gap-0.5">
    {([['ar', 'العربية'], ['en', 'EN']] as const).map(([code, label]) => <button key={code} type="button" lang={code} aria-pressed={language === code} onClick={() => setLanguage(code)} className="inline-grid min-h-11 min-w-11 place-items-center rounded-full px-1 text-sm font-bold text-ink hover:bg-paper aria-pressed:bg-mist aria-pressed:text-blue">{t(label)}</button>)}
  </div>
}

function Label({ children }: { children: ReactNode }) {
  return <p className="flex items-center gap-2.5 text-sm font-bold tracking-[0.13em] text-blue uppercase"><span className="h-px w-6 shrink-0 bg-current" />{children}</p>
}

function Photo({ image, alt, className = '', eager = false }: { image: string; alt: string; className?: string; eager?: boolean }) {
  const { t } = useLocale()
  const [failed, setFailed] = useState(false)
  return failed
    ? <div role="img" aria-label={t(alt)} className={`grid place-items-center bg-mist p-5 text-center text-sm text-blue ${className}`}><span>{t('Photo unavailable')}</span></div>
    : <img src={`${import.meta.env.BASE_URL}dentora/${image}.webp`} alt={t(alt)} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} decoding="async" onError={() => setFailed(true)} className={`object-cover ${className}`} />
}

function Logo({ light = false }: { light?: boolean }) {
  const { language, t, hrefFor } = useLocale()
  return <a href={hrefFor()} aria-label={language === 'ar' ? `${t('Clinic home')} — ${t(clinic.name)}` : `${clinic.name} ${clinic.descriptor} home`} className="inline-flex min-h-11 items-center gap-2.5">
    <span className={`grid size-10 place-items-center rounded-full border ${light ? 'border-[#6381a4] text-[#bad9ff]' : 'border-[#cfdef0] bg-mist text-blue'}`}><Icon name="tooth" size={23} /></span>
    <span className="flex flex-col"><span className="font-display text-[28px] leading-[.93] tracking-[-.055em]">{t(clinic.name)}<span className="text-[#5896df]">.</span></span><span className="mt-1.5 text-xs leading-none font-bold tracking-[.12em] uppercase">{t(clinic.descriptor)}</span></span>
  </a>
}

type Modal = { kind: 'book'; service?: string } | { kind: 'whatsapp' } | { kind: 'social'; name: string }

const navLink = 'relative inline-flex min-h-11 items-center text-sm font-semibold text-ink hover:text-blue aria-[current]:text-blue aria-[current]:after:absolute aria-[current]:after:inset-x-1/4 aria-[current]:after:bottom-0 aria-[current]:after:h-px aria-[current]:after:bg-blue'

function ServicesMenu({ page, mobile = false }: { page: string; mobile?: boolean }) {
  const { t, hrefFor, serviceHref } = useLocale()
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const id = mobile ? 'mobile-treatment-links' : 'desktop-treatment-links'
  useEffect(() => {
    if (!open) return
    const dismiss = (event: PointerEvent) => { if (event.target instanceof Node && !root.current?.contains(event.target)) setOpen(false) }
    document.addEventListener('pointerdown', dismiss)
    return () => document.removeEventListener('pointerdown', dismiss)
  }, [open])
  return <div ref={root} className="relative" onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false) }} onKeyDown={(event) => {
    if (open && event.key === 'Escape') { event.stopPropagation(); setOpen(false); toggle.current?.focus() }
  }}>
    <div className={`flex items-center ${mobile ? 'justify-between border-b border-line' : 'gap-0.5'}`}>
      <a href={hrefFor('services')} aria-current={page === 'services' ? 'page' : page.startsWith('services/') ? 'location' : undefined} className={navLink}>{t("Services")}</a>
      <button ref={toggle} type="button" aria-label={t("Show dental treatments")} aria-controls={id} aria-expanded={open} className="grid size-11 place-items-center rounded-full text-blue hover:bg-mist" onClick={() => setOpen(!open)}><span className={`transition-transform ${open ? 'rotate-180' : ''}`}><Icon name="chevron" size={16} /></span></button>
    </div>
    <ul id={id} hidden={!open} className={mobile ? 'border-b border-line bg-paper px-4' : 'absolute top-full start-0 min-w-[230px] rounded-xl border border-line bg-white p-2 shadow-lg'}>
      {services.map((item) => <li key={item.id}><a href={serviceHref(item.id)} aria-current={page === `services/${item.id}` ? 'page' : undefined} className="flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold text-ink hover:bg-mist hover:text-blue aria-[current]:bg-mist aria-[current]:text-blue">{t(item.title)}</a></li>)}
    </ul>
  </div>
}

function Header({ book, page }: { book: () => void; page: string }) {
  const { t, hrefFor } = useLocale()
  const [menuOpen, setMenuOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const links = (mobile = false) => nav.map(([label, id]) => id === 'services' ? <ServicesMenu key={id} page={page} mobile={mobile} /> :
    <a key={label} href={hrefFor(id)} onClick={mobile ? () => setMenuOpen(false) : undefined} aria-current={page === id ? 'page' : undefined} className={mobile ? 'flex min-h-11 items-center border-b border-line text-sm font-semibold hover:text-blue aria-[current]:text-blue aria-[current]:underline' : navLink}>{t(label)}</a>)
  return <header className="relative z-20 border-b border-line bg-white">
    <div className={`${wrap} flex min-h-[84px] items-center justify-between gap-4 max-[400px]:gap-1 max-[400px]:px-3`}>
      <Logo />
      <nav aria-label={t("Main navigation")} className="hidden items-center gap-5 lg:flex xl:gap-8">
        {links()}
      </nav>
      <div className="flex shrink-0 items-center gap-1 sm:gap-3">
        <LanguageSwitcher />
        <div className="hidden lg:block"><button type="button" onClick={book} className={`${primary} whitespace-nowrap`}>{t("Book Appointment") + " "}<Icon name="diagonal" size={16} /></button></div>
        <button ref={toggle} type="button" aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label={t(menuOpen ? 'Close menu' : 'Open menu')} onClick={() => setMenuOpen(!menuOpen)} className="grid size-11 place-items-center rounded-full border border-line lg:hidden"><Icon name={menuOpen ? 'close' : 'menu'} /></button>
      </div>
    </div>
    <nav id="mobile-navigation" aria-label={t("Mobile navigation")} hidden={!menuOpen} className="absolute inset-x-0 top-full max-h-[calc(100dvh-84px)] overflow-y-auto border-b border-line bg-white px-6 py-4 shadow-lg lg:hidden" onKeyDown={(event) => { if (event.key === 'Escape') { setMenuOpen(false); toggle.current?.focus() } }}>
      {menuOpen && links(true)}
      <button type="button" onClick={() => { setMenuOpen(false); toggle.current?.focus(); book() }} className={`${primary} mt-4`}>{t("Book Appointment") + " "}<Icon name="diagonal" size={16} /></button>
    </nav>
  </header>
}

function Hero({ book }: { book: () => void }) {
  const { t, hrefFor, language } = useLocale()
  const shape = 'M .50 .057 C .66 .044 .84 -.035 .949 .094 C 1.015 .173 .999 .31 .997 .465 C .994 .63 1.017 .771 .94 .873 C .839 1.006 .634 .968 .493 .974 C .314 .985 .133 .987 .056 .849 C -.013 .731 .021 .592 .039 .468 C .063 .304 .027 .177 .171 .104 C .266 .056 .388 .068 .50 .057 Z'
  return <>
    <section id="home" className="overflow-hidden bg-paper">
      <div className={`${wrap} grid items-center gap-8 pt-13 pb-10 md:min-h-[640px] md:grid-cols-[.88fr_1.12fr] md:gap-1 md:py-12 xl:min-h-[660px] xl:gap-3`}>
        <div className="relative z-10 lg:pb-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#cedff1] bg-white px-3.5 py-2 text-sm font-bold tracking-[.105em] text-blue uppercase"><Icon name="sparkle" size={15} />{" " + t("Your smile, our priority")}</span>
          <h1 className="mt-6 max-w-[640px] font-display text-[clamp(3rem,6.5vw,6.35rem)] leading-[1.015] tracking-[-.062em] md:text-[clamp(3rem,5.8vw,6rem)]">{t('Confident smiles begin with')}{' '}{language === 'ar' && <>{t('Hero Arabic care')}{' '}</>}<em className="font-normal text-blue">{t('exceptional')}</em>{language === 'en' && ' dental care'}<span className="text-blue">.</span></h1>
          <p className="mt-6 max-w-[385px] text-base leading-7 text-ink lg:mt-7 lg:text-[17px]">{t("Discover personalized dental treatments, modern technology, and compassionate care designed around your smile.")}</p>
          <div className="mt-7 flex flex-wrap gap-3 lg:mt-8">
            <button type="button" className={primary} onClick={book}><Icon name="calendar" size={18} />{" " + t("Book an Appointment")}</button>
            <a href={hrefFor('services')} className={secondary}>{t("Explore Our Services") + " "}<Icon name="arrow" size={17} /></a>
          </div>
        </div>
        <div className="relative isolate mx-auto w-full max-w-[780px] md:ms-0 md:w-[calc(100%+26px)] xl:w-[calc(100%+38px)]">
          <svg aria-hidden="true" width="0" height="0" className="absolute"><defs><clipPath id="hero-curve" clipPathUnits="objectBoundingBox"><path d={shape} transform={language === 'ar' ? 'translate(1 0) scale(-1 1)' : undefined} /></clipPath></defs></svg>
          <div className="relative aspect-[1.13] overflow-hidden bg-mist md:aspect-[1.17] xl:aspect-[1.26]" style={{ clipPath: 'url(#hero-curve)' }}>
            <Photo image="hero" alt={t("A dentist in blue scrubs caring for a patient in a bright treatment room")} eager className="absolute inset-0 size-full object-[55%_49%]" />
          </div>
          <svg aria-hidden="true" className="pointer-events-none absolute inset-0 size-full overflow-visible rtl:-scale-x-100" viewBox="0 0 1000 1000" preserveAspectRatio="none" fill="none">
            <path d="M -6 613 C 36 366 -21 168 163 97 C 261 59 370 90 510 54 C 627 23 703 -15 792 0" stroke="#548ed2" strokeWidth="1.1" vectorEffect="non-scaling-stroke" />
            <path d="M 183 987 C 340 1037 482 989 636 990 C 767 992 925 986 984 851 C 1015 774 1005 707 1013 612" stroke="#548ed2" strokeWidth="1.1" vectorEffect="non-scaling-stroke" />
            <path d="M 198 1005 C 368 1051 476 1013 641 1009 C 800 1006 946 997 1003 854" stroke="#a9c7ec" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          </svg>
          <div className="absolute top-[3%] start-[4%] text-blue sm:start-[2%]"><Icon name="sparkle" size={30} /></div>
          <div className="absolute bottom-[7%] start-[1%] flex items-center gap-3 rounded-xl border border-line bg-white px-3.5 py-2.5 shadow-[0_8px_28px_#14274418] sm:px-4 sm:py-3 md:-start-2">
            <span className="grid size-10 place-items-center rounded-full bg-mist text-blue"><Icon name="heart" size={19} /></span>
            <div><p className="text-sm font-bold">{t("Care that feels personal")}</p><p className="text-sm text-ink">{t("Comfort at every step")}</p></div>
          </div>
        </div>
      </div>
    </section>
    <div className="border-y border-line bg-white">
      <div className={`${wrap} grid divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0`}>
        {highlights.map(([icon, title, subtitle]) => <div key={title} className="flex items-center gap-3 py-4 sm:justify-center sm:px-3 lg:gap-4 lg:py-6"><span className="grid size-11 shrink-0 place-items-center rounded-full bg-mist text-blue"><Icon name={icon} size={21} /></span><div><p className="text-sm font-bold lg:text-base">{typeof title === 'string' ? t(title) : title}</p><p className="text-sm text-ink">{t(subtitle)}</p></div></div>)}
      </div>
    </div>
  </>
}

function About() {
  const { t, hrefFor } = useLocale()
  return <section id="about" className={`${wrap} ${section} grid items-center gap-10 md:grid-cols-2 lg:gap-20`}>
    <div className="relative mb-3 md:mb-0">
      <div aria-hidden="true" className="absolute top-4 end-[-9px] bottom-[-9px] start-4 rounded-ss-[72px] rounded-ee-[68px] border border-[#87b2e5] sm:end-[-13px] sm:bottom-[-13px]" />
      <Photo image="clinic" alt={t("Sunlit dental treatment suite with a blue chair and oak cabinetry")} className="relative aspect-[1.22] w-full rounded-ss-[72px] rounded-ee-[68px] object-[50%_61%]" />
    </div>
    <div>
      <Label>{t("Welcome to Dentora")}</Label>
      <h2 className={`${heading} mt-4`}>{t("Modern dentistry.")}<br /><em className="font-normal text-blue">{t("A personal touch.")}</em></h2>
      <p className="mt-5 max-w-md leading-7 text-ink">{t("At Dentora, good dental care starts with feeling at ease. From a routine checkup to a more involved treatment, we take the time to understand your needs and explain what comes next.")}</p>
      <ul className="mt-5 grid gap-3">{highlights.map(([, title]) => <li key={title} className="flex items-center gap-3 text-sm font-semibold"><span className="grid size-6 place-items-center rounded-full bg-mist text-blue"><Icon name="check" size={14} /></span>{typeof title === 'string' ? t(title) : title}</li>)}</ul>
      <a href={hrefFor('about')} className={`${textLink} mt-4`}>{t("Discover Our Clinic") + " "}<Icon name="arrow" size={17} /></a>
    </div>
  </section>
}

function Services({ catalog = false }: { catalog?: boolean }) {
  const { t, serviceHref } = useLocale()
  return <section id="services" className={`${section} border-y border-line bg-paper`}>
    <div className={wrap}>
      <div className="mb-9 flex flex-wrap items-end justify-between gap-4 lg:mb-12">
        <div><Label>{t(catalog ? 'Treatment directory' : 'What we do')}</Label><h2 className={`${heading} mt-4`}>{t(catalog ? 'Explore your options.' : 'Care for every smile.')}</h2></div>
        <p className="max-w-sm text-base leading-7 text-ink">{t(catalog ? 'Each treatment starts with an assessment. Learn what to expect and what to ask at a consultation.' : 'From everyday prevention to more specialized care, explore the treatments that can support your oral health.')}</p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-12">
        {services.map((service, index) => <article key={service.id} className={`group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-line bg-white ${index === 0 || index === 5 ? 'lg:col-span-5' : index === 1 || index === 4 ? 'lg:col-span-4' : 'lg:col-span-3'}`}>
          <a href={serviceHref(service.id)} tabIndex={-1} aria-hidden="true" className="block overflow-hidden"><Photo image={service.image} alt="" className="h-51 w-full transition-transform duration-500 group-hover:scale-[1.04] lg:h-55" /></a>
          <div className="flex flex-1 flex-col px-5 pt-5 pb-3 lg:px-6">
            <h3 className="font-display text-[26px] leading-tight tracking-[-.025em]">{t(service.title)}</h3>
            <p className="mt-2 flex-1 text-sm leading-6 text-ink">{t(service.description)}</p>
            <a href={serviceHref(service.id)} aria-label={t('Learn more about {name}', { name: t(service.title) })} className={`${textLink} mt-2 self-start`}>{t("Learn More") + " "}<Icon name="arrow" size={16} /></a>
          </div>
        </article>)}
      </div>
    </div>
  </section>
}

function Why() {
  const { t } = useLocale()
  return <section id="why-dentora" className={`${section} relative isolate overflow-hidden bg-navy text-white`}>
    <svg aria-hidden="true" viewBox="0 0 530 460" className="pointer-events-none absolute -end-32 -bottom-44 -z-10 w-[630px] text-[#719ac7] rtl:-scale-x-100"><g fill="none" stroke="currentColor"><path d="M-30 421C100 42 364 470 559 0" /><path d="M-30 441C100 62 364 490 559 20" /><path d="M-30 461C100 82 364 510 559 40" /></g></svg>
    <div className={`${wrap} grid items-center gap-10 md:grid-cols-[1fr_.9fr] lg:gap-22`}>
      <div>
        <p className="flex items-center gap-2.5 text-sm font-bold tracking-[.13em] text-[#bddcff] uppercase"><span className="h-px w-6 bg-current" />{" " + t("Why Dentora")}</p>
        <h2 className={`${heading} mt-4`}>{t("The difference is") + " "}<em className="font-normal text-[#bddcff]">{t("in the care.")}</em></h2>
        <ul className="mt-7 divide-y divide-[#4a607e]">
          {reasons.map(([title, description]) => <li key={title} className="flex items-start gap-3 py-3"><Icon name="check" size={19} /><div><h3 className="text-base font-bold">{typeof title === 'string' ? t(title) : title}</h3><p className="mt-0.5 text-sm leading-6 text-[#dce9f8]">{t(description)}</p></div></li>)}
        </ul>
      </div>
      <Photo image="consultation" alt={t("A dental professional discussing a scan with a patient")} className="aspect-[1.05] w-full rounded-se-[95px] rounded-es-[95px]" />
    </div>
  </section>
}

function Team({ profiles = false }: { profiles?: boolean }) {
  const { t } = useLocale()
  return <section id="dentists" className={`${wrap} ${section}`}>
    <div className="mb-9 flex flex-wrap items-end justify-between gap-4 lg:mb-11">
      <div><Label>{t("Meet our dentists")}</Label><h2 className={`${heading} mt-4`}>{t(profiles ? 'Sample team profiles.' : 'The faces behind the care.')}</h2></div>
      <p className="max-w-xs text-sm leading-6 text-ink">{t(profiles ? 'Names, titles, specialties, biographies, and images are illustrative. Replace them with verified clinic information; no qualifications are claimed.' : 'These fictional profiles and illustrative portraits show how your clinic team could be introduced.')}</p>
    </div>
    <div className="grid gap-8 sm:grid-cols-3 sm:gap-5 lg:gap-7">
      {team.map((person) => <article key={person.name} className="group min-w-0">
        <div className="relative overflow-hidden rounded-ss-[46px] rounded-ee-[46px] bg-mist"><Photo image={person.image} alt={t('Illustrative portrait for the fictional {name}', { name: t(person.name) })} className="aspect-[1.09] w-full object-[50%_35%] transition-transform duration-500 group-hover:scale-[1.04]" /><span className="absolute end-3 bottom-3 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-blue">{t("Fictional profile")}</span></div>
        <h3 className="mt-4 font-display text-[27px] tracking-[-.03em]">{t(person.name)}</h3>
        <p className="mt-1 text-sm font-bold text-blue">{t(person.specialty)}</p>
        <p className="mt-2 text-sm leading-6 text-ink">{t(person.description)}</p>
      </article>)}
    </div>
  </section>
}

function Journey() {
  const { t, number } = useLocale()
  return <section className={`${section} border-y border-line bg-paper`}>
    <div className={wrap}>
      <div className="flex flex-col items-center text-center"><Label>{t("Your patient journey")}</Label><h2 className={`${heading} mt-4`}>{t("Four steps to a healthier smile.")}</h2></div>
      <ol className="mt-10 grid gap-y-8 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
        {journey.map(([icon, title, description], index) => <li key={title} className="relative isolate flex flex-col items-center px-4 text-center">
          {index < journey.length - 1 && <span aria-hidden="true" className="absolute top-8 start-1/2 -z-10 hidden h-px w-full bg-[#b8cee7] lg:block" />}
          <span className="relative grid size-16 place-items-center rounded-full border border-[#b8cee7] bg-white text-blue"><Icon name={icon} size={25} /><span className="absolute -top-1 -end-1 grid size-6 place-items-center rounded-full bg-navy text-xs font-bold text-white">{number(index + 1, 2)}</span></span>
          <h3 className="mt-4 font-display text-[22px] leading-tight">{typeof title === 'string' ? t(title) : title}</h3><p className="mt-2 max-w-[220px] text-sm leading-6 text-ink">{t(description)}</p>
        </li>)}
      </ol>
    </div>
  </section>
}

function Testimonials() {
  const { t, number } = useLocale()
  const [active, setActive] = useState(0)
  const [quote, attribution] = testimonials[active]
  const move = (direction: number) => setActive((current) => (current + direction + testimonials.length) % testimonials.length)
  return <section className={`${wrap} ${section}`}>
    <div className="grid overflow-hidden rounded-2xl bg-mist md:grid-cols-[.72fr_1.28fr]">
      <Photo image="patient" alt={t("Illustrative portrait of a smiling woman in a clinic waiting area")} className="h-full max-h-[390px] min-h-60 w-full object-[50%_41%] md:max-h-none" />
      <div className="flex min-w-0 flex-col justify-center p-6 sm:p-10 lg:p-14">
        <Label>{t("Patient stories")}</Label><h2 className="sr-only">{t("Sample patient testimonials")}</h2>
        <p className="mt-4 self-start rounded-full border border-[#a3bfde] px-3 py-1 text-xs font-bold text-blue">{t("Sample testimonial · not a real review")}</p>
        <div aria-live="polite" className="mt-5">
          <blockquote className="font-display text-[clamp(1.7rem,3.25vw,3.05rem)] leading-[1.22] tracking-[-.038em]">“{t(quote)}”</blockquote>
          <p className="mt-4 text-sm font-semibold text-ink">— {t(attribution)}</p>
        </div>
        <div className="mt-5 flex items-center gap-2">
          <button type="button" onClick={() => move(-1)} aria-label={t("Previous sample testimonial")} className="grid size-11 place-items-center rounded-full border border-[#9db9d7] hover:bg-white"><Icon name="back" size={18} /></button>
          <button type="button" onClick={() => move(1)} aria-label={t("Next sample testimonial")} className="grid size-11 place-items-center rounded-full border border-[#9db9d7] hover:bg-white"><Icon name="arrow" size={18} /></button>
          <span className="ms-2 text-sm font-semibold text-ink">{number(active + 1)} / {number(testimonials.length)}</span>
        </div>
      </div>
    </div>
  </section>
}

function Accordion({ items, id, initial = null }: { items: readonly Question[]; id: string; initial?: number | null }) {
  const { t } = useLocale()
  const [open, setOpen] = useState<number | null>(initial)
  return <div className="border-t border-line">
    {items.map(([question, answer], index) => <div className="border-b border-line" key={question}>
      <h3><button type="button" aria-expanded={open === index} aria-controls={`${id}-answer-${index}`} id={`${id}-question-${index}`} onClick={() => setOpen(open === index ? null : index)} className="flex min-h-16 w-full items-center justify-between gap-5 py-3 text-start text-base font-bold hover:text-blue">{t(question)}<span className={`grid size-8 shrink-0 place-items-center rounded-full bg-mist text-blue transition-transform ${open === index ? 'rotate-45' : ''}`}><Icon name="plus" size={17} /></span></button></h3>
      <div id={`${id}-answer-${index}`} role="region" aria-labelledby={`${id}-question-${index}`} hidden={open !== index} className="max-w-xl pb-5 pe-5 leading-7 text-ink">{t(answer)}</div>
    </div>)}
  </div>
}

function FAQ() {
  const { t } = useLocale()
  return <section className={`${section} border-t border-line bg-paper`} id="faq">
    <div className={`${wrap} grid gap-8 lg:grid-cols-[.72fr_1.28fr] lg:gap-18`}>
      <div><Label>{t("Common questions")}</Label><h2 className={`${heading} mt-4`}>{t("Good to know")}<br />{t("before you go.")}</h2><p className="mt-4 max-w-sm leading-7 text-ink">{t("A few answers to help you feel prepared for your next dental visit.")}</p></div>
      <Accordion items={faqs} id="faq" initial={0} />
    </div>
  </section>
}

function Contact({ book, whatsapp }: { book: () => void; whatsapp: () => void }) {
  const { t } = useLocale()
  return <section id="contact" className="relative isolate overflow-hidden bg-mist py-19 text-center md:py-24">
    <svg aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 size-full" viewBox="0 0 1200 370" preserveAspectRatio="xMidYMid slice" fill="none" stroke="#a4c7ec"><path d="M-170 240C20 130 95 427 321 386M-170 260C20 150 95 447 321 406M903-15c169-41 204 215 371 128M918-33c169-41 204 215 371 128" /></svg>
    <div className={`${wrap} flex flex-col items-center`}>
      <Label>{t("Let’s talk about your smile")}</Label>
      <h2 className={`${heading} mt-4 max-w-3xl`}>{t("Ready for a healthier,") + " "}<em className="font-normal text-blue">{t("brighter smile?")}</em></h2>
      <p className="mt-5 max-w-lg leading-7 text-ink">{t("Whether you’re due for a checkup or curious about a treatment, a conversation is a good place to start.")}</p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <button type="button" onClick={book} className={primary}><Icon name="calendar" size={18} />{" " + t("Book Appointment")}</button>
        <button type="button" onClick={whatsapp} className={`${secondary} bg-white`}><Icon name="whatsapp" size={19} />{" " + t("Contact on WhatsApp")}</button>
      </div>
    </div>
  </section>
}

function Footer({ page, social }: { page: string; social: (name: string) => void }) {
  const { t, hrefFor, serviceHref, number } = useLocale()
  return <footer className="bg-navy pt-13 pb-12 text-white sm:pb-0">
    <div className={wrap}>
      <div className="grid gap-7 pb-9 sm:grid-cols-2 lg:grid-cols-[1.15fr_.75fr_1fr_1.2fr]">
        <div><Logo light /><p className="mt-4 max-w-[235px] text-sm leading-6 text-[#dce9f8]">{t("A modern dental clinic concept built around comfortable, personal care.")}</p><div className="mt-2 flex flex-wrap gap-x-4">{Object.entries(clinic.socials).map(([name, url]) => url ? <a key={name} href={url} className="inline-flex min-h-11 items-center text-sm text-[#bddcff] hover:underline">{t(name)}</a> : <button type="button" key={name} onClick={() => social(name)} className="min-h-11 text-sm text-[#bddcff] hover:underline">{t(name)} <IconInline /></button>)}</div></div>
        <div><h2 className="mb-2 text-base font-bold">{t("Explore")}</h2><ul>{[...nav, ['FAQ', 'faq']].map(([name, id]) => <li key={id}><a className="inline-flex min-h-11 items-center text-sm text-[#dce9f8] hover:underline aria-[current]:underline" href={hrefFor(id)} aria-current={page === id ? 'page' : undefined}>{t(name)}</a></li>)}</ul></div>
        <div><h2 className="mb-2 text-base font-bold">{t("Services")}</h2><ul>{services.map((item) => <li key={item.id}><a className="inline-flex min-h-11 items-center text-sm text-[#dce9f8] hover:underline" href={serviceHref(item.id)}>{t(item.title)}</a></li>)}</ul></div>
        <div><h2 className="mb-3 text-base font-bold">{t("Clinic details") + " "}<span className="text-xs font-medium text-[#bddcff]">{t("(sample)")}</span></h2><address className="text-sm leading-6 text-[#dce9f8] not-italic">{t(clinic.address)}<br />{t(clinic.city)}<br /><bdi dir="ltr">{clinic.phone}</bdi><br /><bdi dir="ltr">{clinic.email}</bdi></address><h3 className="mt-4 mb-2 text-base font-bold">{t("Opening hours")}</h3><ul className="text-sm leading-6 text-[#dce9f8]">{clinic.hours.map((line) => <li key={line}>{t(line)}</li>)}</ul></div>
      </div>
      <div className="flex flex-wrap justify-between gap-2 border-t border-[#4a607e] py-5 text-sm text-[#dce9f8]"><p>© {number(new Date().getFullYear())} {t(clinic.name)} {t(clinic.descriptor)}</p><p>{t("Website concept · Not an operating clinic")}</p></div>
    </div>
  </footer>
}

function IconInline() {
  return <span className="ms-1 inline-flex align-middle"><Icon name="diagonal" size={13} /></span>
}

function Dialog({ modal, close }: { modal: Modal; close: () => void }) {
  const { t, whatsappHref, whatsappMessage } = useLocale()
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    const dialog = ref.current
    dialog?.showModal()
    return () => { dialog?.close(); if (previous?.getClientRects().length) previous.focus(); else document.querySelector<HTMLButtonElement>('[aria-controls="mobile-navigation"]')?.focus() }
  }, [])
  const title = modal.kind === 'book' ? t('Book an appointment') : modal.kind === 'whatsapp' ? t('Contact on WhatsApp') : t('{name} link preview', { name: t(modal.name) })
  return <dialog ref={ref} aria-labelledby="dialog-title" onCancel={(event) => { event.preventDefault(); close() }} onClick={(event) => { if (event.target === event.currentTarget) close() }} className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg overflow-auto rounded-2xl border border-line bg-white p-0 text-navy shadow-xl backdrop:bg-navy/55">
    <div className="p-6 sm:p-8">
      <div className="flex items-start justify-between gap-3"><Label>{t("Demo preview")}</Label><button type="button" onClick={close} aria-label={t("Close dialog")} className="-mt-2 -me-2 grid size-11 shrink-0 place-items-center rounded-full border border-line hover:bg-mist"><Icon name="close" /></button></div>
      <h2 id="dialog-title" className="mt-2 font-display text-[34px] leading-tight tracking-[-.04em]">{title}</h2>
      {modal.kind === 'book' ? <RequestForm kind="appointment" service={modal.service} /> : modal.kind === 'whatsapp' ? <div className="mt-4">
          <p className="text-sm leading-6 text-ink">{t("No clinic number is connected in this demo. You can open the example message in WhatsApp; it won’t be sent automatically.")}</p>
          <p className="mt-4 rounded-lg bg-mist p-4 text-sm leading-6">{whatsappMessage}</p>
          <a href={whatsappHref()} target="_blank" rel="noreferrer" className={`${primary} mt-5`}><Icon name="whatsapp" />{" " + t("Open WhatsApp") + " "}<Icon name="diagonal" size={16} /></a>
        </div> : <p className="mt-4 text-sm leading-6 text-ink">{t('This demo isn’t connected to a real {name} account. A clinic can replace this link with its own profile.', { name: t(modal.name) })}</p>}
    </div>
  </dialog>
}

const fieldStyle = 'min-h-11 w-full min-w-0 rounded-lg border border-[#a5bdd8] bg-white px-3 text-base font-medium aria-[invalid=true]:border-[#9f2939]'
type RequestField = { name: string; label: string; type?: 'tel' | 'email' | 'date' | 'time'; auto?: string; wide?: boolean; multiline?: boolean; optional?: boolean; max?: number }
const personFields: RequestField[] = [
  { name: 'name', label: 'Full name', auto: 'name', max: 100 },
  { name: 'phone', label: 'Phone number', type: 'tel', auto: 'tel', max: 32 },
]
const bookingFields: RequestField[] = [
  ...personFields, { name: 'service', label: 'Preferred service', wide: true },
  { name: 'date', label: 'Preferred date', type: 'date' }, { name: 'time', label: 'Preferred time', type: 'time' },
  { name: 'message', label: 'Additional message (optional)', multiline: true, wide: true, optional: true, max: 1500 },
]
const contactFields: RequestField[] = [
  ...personFields, { name: 'email', label: 'Email', type: 'email', auto: 'email', max: 254 },
  { name: 'subject', label: 'Subject', max: 120 }, { name: 'message', label: 'Message', wide: true, multiline: true, max: 1500 },
]
const arabicPlaceholders: Record<string, string> = {
  name: 'Sample name', phone: 'Sample phone number', email: 'Sample email address',
  subject: 'What is your message about?', message: 'Write your message here',
}

function RequestForm({ kind, service }: { kind: 'appointment' | 'contact'; service?: string }) {
  const { language, t } = useLocale()
  const booking = kind === 'appointment'
  const fields = booking ? bookingFields : contactFields
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [preview, setPreview] = useState<{ service: string; preferred: Date | null } | null>(null)
  const previewHeading = useRef<HTMLHeadingElement>(null)
  useEffect(() => { if (preview !== null) previewHeading.current?.focus() }, [preview])
  const today = new Date()
  const minDate = new Date(today.getTime() - today.getTimezoneOffset() * 60_000).toISOString().slice(0, 10)
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const values = new FormData(form)
    const value = (name: string) => String(values.get(name) || '').trim()
    const next: Record<string, string> = {}
    for (const field of fields) {
      const input = form.elements.namedItem(field.name) as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      const text = value(field.name)
      if (!text && !field.optional) next[field.name] = `Enter ${field.label.toLowerCase() === 'email' ? 'an email address' : `your ${field.label.toLowerCase()}`}.`
      else if (field.type === 'email' && input.validity.typeMismatch) next.email = 'Enter a valid email address, such as name@example.com.'
      else if (field.type === 'tel') {
        const digits = text.replace(/[٠-٩۰-۹]/g, (digit) => String(digit.charCodeAt(0) & 15))
        if (!/^[+0-9().\s-]+$/.test(digits) || !/^\d{7,15}$/.test(digits.replace(/\D/g, ''))) next.phone = 'Enter a phone number with 7–15 digits.'
      }
      else if (field.type === 'date' && input.validity.rangeUnderflow) next.date = 'Choose today or a future date.'
      else if (!input.validity.valid) next[field.name] = 'Check this value and try again.'
    }
    const preferred = booking ? new Date(`${value('date')}T${value('time')}`) : null
    if (preferred && !next.date && !next.time && preferred.getTime() <= Date.now()) next.time = 'Choose a time in the future.'
    setErrors(next)
    const first = Object.keys(next)[0]
    if (first) {
      requestAnimationFrame(() => (form.elements.namedItem(first) as HTMLElement | null)?.focus())
      return
    }
    // Integration boundary: send validated values to an approved endpoint here, never in demo mode.
    setPreview({ service: value('service'), preferred })
  }
  if (preview !== null) return <div className="mt-5 rounded-xl border border-line bg-mist p-5">
    <h3 tabIndex={-1} ref={previewHeading} className="text-base font-bold">{t(booking ? 'Appointment preview complete' : 'Message preview complete')}</h3>
    {preview.preferred && <p className="mt-2 text-sm leading-6">{t(preview.service)} · {new Intl.DateTimeFormat(languageTag(language), { dateStyle: 'long', timeStyle: 'short' }).format(preview.preferred)}</p>}
    <p className="mt-2 text-sm leading-6 text-ink">{t(booking ? 'No appointment was booked. Your details were not sent or saved.' : 'Your form passed validation. No message was sent or saved because the demo is not connected to a clinic.')}</p>
    <button type="button" className={`${textLink} mt-2`} onClick={() => { setPreview(null); requestAnimationFrame(() => document.getElementById(`${kind}-name`)?.focus()) }}>{t("Start a new preview") + " "}<Icon name="arrow" size={16} /></button>
  </div>
  return <form noValidate onSubmit={submit} className="mt-4">
    <p className="text-sm leading-6 text-ink">{t(booking ? 'Use sample information only. This demo does not send or store appointment requests. All fields are required unless marked optional.' : 'Use sample information only. This demo does not send or store messages. All fields are required unless marked optional.')}</p>
    {Object.keys(errors).length > 0 && <p role="alert" className="mt-4 rounded-lg bg-[#fff1f3] px-4 py-3 text-sm font-semibold text-[#8c2131]">{t("Check the highlighted fields before continuing.")}</p>}
    <div className="mt-4 grid gap-4 min-[440px]:grid-cols-2">
      {fields.map((field) => {
        const id = `${kind}-${field.name}`
        const placeholder = language === 'ar' && arabicPlaceholders[field.name] ? t(arabicPlaceholders[field.name]) : undefined
        const attributes = { id, name: field.name, required: !field.optional, 'aria-invalid': Boolean(errors[field.name]), 'aria-describedby': errors[field.name] ? `${id}-error` : undefined }
        return <div key={field.name} className={`grid content-start gap-1.5 ${field.wide ? 'min-[440px]:col-span-2' : ''}`}>
          <label htmlFor={id} className="text-sm font-bold">{t(field.label)}</label>
          {field.name === 'service' ? <select {...attributes} className={fieldStyle} defaultValue={service || 'Initial consultation'}><option value="Initial consultation">{t('Initial consultation')}</option>{services.map((item) => <option value={item.title} key={item.id}>{t(item.title)}</option>)}</select> :
            field.multiline ? <textarea {...attributes} placeholder={placeholder} rows={booking ? 2 : 5} maxLength={field.max} className={`${fieldStyle} resize-y py-2`} /> :
              <input {...attributes} type={field.type || 'text'} lang={languageTag(language)} dir={field.type === 'tel' || field.type === 'email' ? 'ltr' : undefined} placeholder={placeholder} autoComplete={field.auto} maxLength={field.max} min={field.type === 'date' ? minDate : undefined} className={`${fieldStyle} rtl:placeholder:text-right`} />}
          {errors[field.name] && <p id={`${id}-error`} className="text-sm text-[#8c2131]">{t(errors[field.name])}</p>}
        </div>
      })}
    </div>
    <button className={`${primary} mt-5`} type="submit">{t(booking ? 'Preview Appointment' : 'Preview Message')} <Icon name="arrow" size={17} /></button>
  </form>
}

const subheading = 'font-display text-[clamp(1.65rem,2.9vw,2.55rem)] leading-[1.15] tracking-[-.035em]'

function PageHero({ label, title, description, image, alt, children }: { label: string; title: ReactNode; description: string; image?: string; alt?: string; children?: ReactNode }) {
  const { t } = useLocale()
  return <section className="relative isolate overflow-hidden border-b border-line bg-paper">
    <svg aria-hidden="true" viewBox="0 0 490 280" className="pointer-events-none absolute -end-30 -bottom-24 -z-10 w-[500px] text-[#a8c9ed] rtl:-scale-x-100" fill="none" stroke="currentColor"><path d="M0 234C137 18 297 308 515 33M0 254C137 38 297 328 515 53M0 274C137 58 297 348 515 73" /></svg>
    <div className={`${wrap} ${image ? 'grid items-center gap-9 py-14 md:grid-cols-[1fr_.94fr] md:py-18 lg:gap-16 xl:py-22' : 'py-16 md:py-23'}`}>
      <div>
        <Label>{t(label)}</Label>
        <h1 className="mt-4 max-w-4xl font-display text-[clamp(2.7rem,5.65vw,5.35rem)] leading-[1.08] tracking-[-.043em] text-balance">{typeof title === 'string' ? t(title) : title}</h1>
        <p className="mt-5 max-w-xl text-base leading-7 text-ink md:text-lg md:leading-8">{t(description)}</p>
        {children && <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">{children}</div>}
      </div>
      {image && <div className="relative pb-2 pe-2 sm:pb-3 sm:pe-3"><span aria-hidden="true" className="absolute inset-0 top-3 start-3 rounded-ss-[24%] rounded-ee-[25%] border border-[#88b3e6]" /><Photo image={image} alt={alt || ''} eager className="relative aspect-[1.35] w-full rounded-ss-[24%] rounded-ee-[25%]" /></div>}
    </div>
  </section>
}

function BookButton({ book, label = 'Book Appointment' }: { book: () => void; label?: string }) {
  const { t } = useLocale()
  return <button type="button" className={primary} onClick={book}><Icon name="calendar" size={18} /> {t(label)}</button>
}

function PageCTA({ title, description, book, whatsapp, contact = false }: { title: string; description: string; book?: () => void; whatsapp?: () => void; contact?: boolean }) {
  const { t, hrefFor } = useLocale()
  return <section className="relative isolate overflow-hidden bg-mist py-17 text-center md:py-21">
    <svg aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 size-full" viewBox="0 0 1200 335" preserveAspectRatio="xMidYMid slice" fill="none" stroke="#a4c7ec"><path d="M-170 240C20 130 95 427 321 386M-170 260C20 150 95 447 321 406M903-15c169-41 204 215 371 128M918-33c169-41 204 215 371 128" /></svg>
    <div className={`${wrap} flex flex-col items-center`}>
      <Label>{t("Take the next step")}</Label><h2 className={`${heading} mt-4`}>{typeof title === 'string' ? t(title) : title}</h2>
      <p className="mt-4 max-w-xl leading-7 text-ink">{t(description)}</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {book && <BookButton book={book} />}
        {whatsapp && <button type="button" onClick={whatsapp} className={`${book ? secondary : primary} ${book ? 'bg-white' : ''}`}><Icon name="whatsapp" size={19} />{" " + t("Contact on WhatsApp")}</button>}
        {contact && <a href={hrefFor('contact')} className={`${secondary} bg-white`}>{t("Contact Us") + " "}<Icon name="arrow" size={17} /></a>}
      </div>
    </div>
  </section>
}

function DetailGrid({ items, steps = false, four = false }: { items: readonly Question[]; steps?: boolean; four?: boolean }) {
  const { t, number } = useLocale()
  const List = steps ? 'ol' : 'ul'
  return <List className={`mt-8 grid gap-5 ${four ? 'sm:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-3'}`}>
    {items.map(([title, text], index) => <li key={title} className="border-t border-[#a9c7ec] pt-5 md:pe-4">
      <span className="grid size-11 place-items-center rounded-full bg-mist text-sm font-bold text-blue">{steps ? number(index + 1, 2) : <Icon name="check" size={18} />}</span>
        <h3 className="mt-4 font-display text-[1.55rem] leading-tight tracking-[-.035em]">{typeof title === 'string' ? t(title) : title}</h3><p className="mt-2 leading-7 text-ink">{t(text)}</p>
    </li>)}
  </List>
}

function EditorialSection({ label, title, children, image, alt }: { label: string; title: string; children: ReactNode; image: string; alt: string }) {
  const { t } = useLocale()
  return <section className={`${wrap} ${section} grid items-center gap-9 md:grid-cols-2 lg:gap-18`}>
    <Photo image={image} alt={alt} className="aspect-[1.32] w-full rounded-se-[20%] rounded-es-[20%]" />
    <div><Label>{t(label)}</Label><h2 className={`${heading} mt-4`}>{typeof title === 'string' ? t(title) : title}</h2><div className="mt-5 grid gap-4 leading-7 text-ink">{children}</div></div>
  </section>
}

function AboutPage({ book }: { book: () => void }) {
  const { t } = useLocale()
  const philosophy: Question[] = [
    ['Patient-first care', 'We begin by listening to what matters to you and what would make the visit more comfortable.'],
    ['Modern technology', 'Digital tools can help explain what the dentist sees and support informed decisions.'],
    ['Personalized treatment', 'We discuss options, costs, timing, and trade-offs before deciding on a plan together.'],
    ['Long-term dental health', 'Prevention, regular follow-up, and realistic home-care routines matter as much as the treatment itself.'],
  ]
  return <>
    <PageHero label={t("About Dentora")} title={<>{t("More Than Dentistry.") + " "}<em className="font-normal text-blue">{t("A Commitment to Your Smile.")}</em></>} description={t("We believe a dental visit should feel calm, clear, and personal, with time to understand your options.")} image="suite" alt={t("Bright dental treatment room with oak cabinets and a blue dental chair")}><a href="#our-story" className={secondary}>{t("Get to Know Us") + " "}<Icon name="arrow" size={17} /></a></PageHero>
    <div id="our-story"><EditorialSection label={t("Our story")} title={t("Care that starts with a conversation.")} image="consultation" alt={t("Dental professional and patient discussing a scan")}>
      <p>{t("Dentora is a clinic concept built around a simple idea: people should feel heard before any treatment is discussed. That starts with asking about previous visits, concerns, and what you want to achieve.")}</p>
      <p>{t("Modern dentistry can offer several paths forward. We make space to explain the options plainly, so you can decide what fits your needs and pace.")}</p>
    </EditorialSection></div>
    <section className={`${section} border-y border-line bg-paper`}><div className={wrap}><Label>{t("Our philosophy")}</Label><h2 className={`${heading} mt-4`}>{t("What guides our care.")}</h2><DetailGrid items={philosophy} four /></div></section>
    <section className={`${wrap} ${section}`}>
      <Label>{t("Our clinic")}</Label><div className="mt-4 flex flex-wrap items-end justify-between gap-4"><h2 className={heading}>{t("A space to feel at ease.")}</h2><p className="max-w-sm leading-7 text-ink">{t("Illustrative interiors show how treatment rooms and equipment could be presented. These are not photographs of an operating Dentora clinic.")}</p></div>
      <div className="mt-8 grid gap-6 md:grid-cols-[1.35fr_1fr]">
        {[['suite', 'A light-filled treatment suite'], ['clinic', 'A modern dental chair and overhead equipment']].map(([image, caption]) => <figure key={image}><Photo image={image} alt={caption} className="h-65 w-full rounded-ss-[56px] rounded-ee-[56px] sm:h-80 lg:h-96" /><figcaption className="mt-3 text-sm text-ink">{t(caption)} · {t('Sample image')}</figcaption></figure>)}
      </div>
    </section>
    <Why />
    <PageCTA title={t("Ready to Take Care of Your Smile?")} description={t("Start with a consultation and a conversation about what matters to you.")} book={book} />
  </>
}

function ServicesPage({ book }: { book: () => void }) {
  const { t } = useLocale()
  return <>
    <PageHero label={t("Our dental services")} title={<>{t("Complete Dental Care") + " "}<em className="font-normal text-blue">{t("for Every Smile.")}</em></>} description={t("From routine checkups to restorative and cosmetic options, find out what each treatment involves and how it might support your oral health.")} image="general" alt={t("Dentist performing a routine examination")}><a href="#services" className={secondary}>{t("Browse Treatments") + " "}<Icon name="arrow" size={17} /></a></PageHero>
    <Services catalog />
    <PageCTA title={t("Not Sure Where to Start?")} description={t("A consultation is a chance to discuss your concerns and get help choosing the next step.")} book={book} />
  </>
}

function ServiceDetail({ item, book, whatsapp }: { item: typeof services[number]; book: () => void; whatsapp: () => void }) {
  const { t, hrefFor } = useLocale()
  return <>
    <PageHero label={t("Our dental services")} title={item.title} description={item.description} image={item.image} alt={item.alt}>
      <BookButton book={book} /><a href={hrefFor('services')} className={textLink}><Icon name="back" size={17} />{" " + t("All dental services")}</a>
    </PageHero>
    <section className={`${wrap} ${section} grid items-start gap-8 md:grid-cols-[1.1fr_.9fr] lg:gap-16`}>
      <div><Label>{t("Treatment overview")}</Label><h2 className={`${heading} mt-4`}>{t("What it involves.")}</h2><p className="mt-5 max-w-xl leading-8 text-ink">{t(item.detail)}</p></div>
      <aside aria-label={t("Reasons to consider this treatment")} className="rounded-se-[48px] rounded-es-[48px] border border-line bg-paper p-6 sm:p-8">
        <h3 className="font-display text-[1.6rem] leading-tight tracking-[-.035em]">{t("Common reasons to ask")}</h3><ul className="mt-4 divide-y divide-line">{item.reasons.map((reason) => <li key={reason} className="flex items-start gap-3 py-3 leading-6 text-ink"><span className="mt-0.5 text-blue"><Icon name="check" size={18} /></span>{t(reason)}</li>)}</ul>
      </aside>
    </section>
    <section className={`${section} border-y border-line bg-paper`}><div className={wrap}><Label>{t("Potential benefits")}</Label><h2 className={`${heading} mt-4`}>{t("What it may help with.")}</h2><DetailGrid items={item.benefits} /></div></section>
    <section className={`${wrap} ${section}`}><Label>{t("Treatment process")}</Label><h2 className={`${heading} mt-4`}>{t("What to expect.")}</h2><DetailGrid items={item.steps} steps /></section>
    <section className={`${section} border-t border-line bg-paper`}><div className={`${wrap} grid gap-8 lg:grid-cols-[.72fr_1.28fr] lg:gap-16`}><div><Label>{t("Treatment FAQ")}</Label><h2 className={`${heading} mt-4`}>{t("Questions before you decide.")}</h2></div><Accordion items={item.questions} id={`${item.id}-faq`} /></div></section>
    <PageCTA title={t("Interested in This Treatment?")} description={t("Ask about suitability, alternatives, and timing at a consultation.")} book={book} whatsapp={whatsapp} />
  </>
}

function DentistsPage({ book }: { book: () => void }) {
  const { t } = useLocale()
  return <>
    <PageHero label={t("Our dentists")} title={<>{t("Meet the People") + " "}<em className="font-normal text-blue">{t("Behind Your Smile.")}</em></>} description={t("Get a feel for how a Dentora team could introduce its areas of focus and the care patients can expect. All profiles shown here are fictional.")} />
    <Team profiles />
    <div className="border-y border-line bg-paper"><EditorialSection label={t("Our approach")} title={t("Care is a conversation.")} image="consultation" alt={t("A patient and dentist reviewing a scan together")}>
      <p>{t("A visit starts with listening: what brings you in, what feels unfamiliar, and what you’d like to understand before you decide.")}</p>
      <p>{t("We explain findings in plain language, talk through alternatives, and leave time for questions. If you’re anxious or want to take a break, say so at any point in the visit.")}</p>
    </EditorialSection></div>
    <PageCTA title={t("Let’s Talk About Your Smile.")} description={t("A first visit is a chance to talk about your goals and understand your options.")} book={book} />
  </>
}

function ClinicMap() {
  const { t } = useLocale()
  const query = encodeURIComponent(clinic.mapLocation)
  return <section className={`${section} border-y border-line bg-paper`}><div className={wrap}>
    <Label>{t("Find us")}</Label><h2 className={`${heading} mt-4`}>{t("Clinic location.")}</h2>
    {clinic.mapLocation ? <><iframe title={t("Dentora Dental Clinic location on Google Maps")} src={`https://maps.google.com/maps?q=${query}&output=embed`} loading="lazy" className="mt-7 h-84 w-full rounded-2xl border border-line" /><a className={`${textLink} mt-2`} href={`https://www.google.com/maps/search/?api=1&query=${query}`} target="_blank" rel="noreferrer">{t("Open in Google Maps") + " "}<Icon name="diagonal" size={16} /></a></> :
      <div className="relative isolate mt-7 grid min-h-72 place-items-center overflow-hidden rounded-2xl border border-line bg-mist p-5 text-center">
        <svg aria-hidden="true" className="absolute inset-0 -z-10 size-full" viewBox="0 0 1100 360" preserveAspectRatio="xMidYMid slice" fill="none" stroke="#bccfe4" strokeWidth="2"><path d="M20-50 139 410M197-50l-36 214 135 270M366-40l-40 169 71 289M601-40 483 138l70 248M819-30 689 443M977-45 891 410M-50 94l403 35 251-17 555 159M-40 274l408-56 307 122 479-121M-60 6l446 52 492-46 263 44" /></svg>
        <div className="max-w-sm rounded-xl border border-line bg-white p-5"><span className="mx-auto grid size-11 place-items-center rounded-full bg-mist text-blue"><Icon name="location" size={23} /></span><h3 className="mt-3 text-base font-bold">{t("Google Maps placeholder")}</h3><p className="mt-2 text-sm leading-6 text-ink">{t("No location is connected. The clinic’s verified address will appear here once configured.")}</p></div>
      </div>}
  </div></section>
}

function ContactPage({ whatsapp }: { whatsapp: () => void }) {
  const { t } = useLocale()
  return <>
    <PageHero label={t("Contact us")} title={<>{t("We’d Love to") + " "}<em className="font-normal text-blue">{t("Hear From You.")}</em></>} description={t("Have a question about a treatment or a first visit? Explore the contact options below. The details on this site are for demonstration only.")} />
    <section className={`${wrap} ${section} grid items-start gap-9 md:grid-cols-[1fr_.85fr] lg:gap-16`}>
      <div>
        <Label>{t("Contact details")}</Label><h2 className={`${heading} mt-4`}>{t("Get in touch.")}</h2>
        <dl className="mt-5 divide-y divide-line border-y border-line">
          {[['Phone', clinic.phone], ['WhatsApp', clinic.whatsapp ? `+${clinic.whatsapp}` : clinic.whatsappPlaceholder], ['Email', clinic.email], ['Address', `${t(clinic.address)}${t(', ')}${t(clinic.city)}`]].map(([label, value]) => <div key={label} className="grid gap-1 py-3 sm:grid-cols-[7rem_1fr]"><dt className="text-sm font-bold">{t(label)}</dt><dd className="break-words text-sm leading-6 text-ink">{label === 'Address' ? value : <bdi dir="ltr">{value}</bdi>}</dd></div>)}
        </dl>
        <p className="mt-4 text-sm text-ink">{t("Sample contact information.")}</p>
      </div>
      <div className="rounded-se-[48px] rounded-es-[48px] border border-line bg-paper p-6 sm:p-8"><Label>{t("Sample schedule")}</Label><h2 className={`${subheading} mt-3`}>{t("Opening hours.")}</h2><ul className="mt-4 divide-y divide-line border-y border-line">{clinic.hours.map((line) => <li key={line} className="py-3 text-sm leading-6 text-ink">{t(line)}</li>)}</ul></div>
    </section>
    <ClinicMap />
    <section className={`${wrap} ${section} grid items-start gap-7 md:grid-cols-[.75fr_1.25fr] lg:gap-16`}>
      <div><Label>{t("Contact form")}</Label><h2 className={`${heading} mt-4`}>{t("Write a message.")}</h2><p className="mt-4 max-w-sm leading-7 text-ink">{t("Try the form with a sample question about a visit. Please don’t include health information. This form is not monitored.")}</p></div>
      <div className="min-w-0 rounded-2xl border border-line bg-paper px-5 pt-1 pb-5 sm:px-8 sm:pt-4 sm:pb-8"><RequestForm kind="contact" /></div>
    </section>
    <PageCTA title={t("Prefer to Chat?")} description={t("Try the WhatsApp preview. No clinic number is connected to this demonstration.")} whatsapp={whatsapp} />
  </>
}

function FAQPage({ book }: { book: () => void }) {
  const { t } = useLocale()
  return <>
    <PageHero label={t("Frequently asked questions")} title={<>{t("Good to Know") + " "}<em className="font-normal text-blue">{t("Before You Go.")}</em></>} description={t("Find straightforward answers about booking, checkups, dental treatments, and feeling comfortable during your visit.")} />
    <div className={`${wrap} ${section} grid items-start gap-8 lg:grid-cols-[.32fr_1fr] lg:gap-18`}>
      <nav aria-label={t("FAQ categories")} className="rounded-xl border border-line bg-paper p-4 lg:sticky lg:top-5"><Label>{t("Browse by topic")}</Label><ul className="mt-2 flex flex-wrap gap-x-4 lg:block">{faqGroups.map((group) => <li key={group.id}><a href={`#${group.id}`} className={textLink}>{t(group.title)} <Icon name="arrow" size={15} /></a></li>)}</ul></nav>
      <div className="grid gap-11">{faqGroups.map((group) => <section id={group.id} key={group.id} className="scroll-mt-8"><h2 className={`${subheading} mb-4`}>{t(group.title)}</h2><Accordion items={group.questions} id={group.id} /></section>)}</div>
    </div>
    <PageCTA title={t("Still Have a Question?")} description={t("Visit the contact page or try the appointment request preview.")} contact book={book} />
  </>
}

function routeParts() {
  const segment = (window.location.pathname.startsWith(basePath) ? window.location.pathname.slice(basePath.length) : window.location.pathname).replace(/^\/+|\/+$/g, '')
  const [leading, ...rest] = segment.split('/')
  return isLanguage(leading) ? { page: rest.join('/'), explicit: leading } : { page: segment, explicit: undefined }
}

function initialLanguage(): Language {
  const { explicit } = routeParts()
  if (explicit) return explicit
  try {
    const stored = localStorage.getItem(languageKey)
    if (isLanguage(stored)) return stored
  } catch { /* Storage can be unavailable in embedded browsers. */ }
  return 'ar'
}

export default function App() {
  const [language, setLanguage] = useState(initialLanguage)
  const setCurrent = (next: Language) => {
    const { page } = routeParts()
    window.history.replaceState(window.history.state, '', localizedPath(basePath, next, page) + window.location.search + window.location.hash)
    setLanguage(next)
  }
  useLayoutEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = direction(language)
    try { localStorage.setItem(languageKey, language) } catch { /* The URL still carries the language. */ }
  }, [language])
  return <Locale.Provider value={{ language, setLanguage: setCurrent }}><Site /></Locale.Provider>
}

function Site() {
  const { language, t, hrefFor, serviceHref, whatsappHref } = useLocale()
  const [modal, setModal] = useState<Modal | null>(null)
  const { page } = routeParts()
  const legacy = page === '' ? new URLSearchParams(window.location.search).get('service') : null
  const detail = services.find((item) => `services/${item.id}` === page || item.id === (legacy === 'root-canal-treatment' ? 'root-canal' : legacy))
  const activePage = detail ? `services/${detail.id}` : page
  const meta = pageMeta.find((item) => item.path === activePage)
  const book = () => setModal({ kind: 'book', service: detail?.title })
  const whatsapp = () => { if (clinic.whatsapp) window.open(whatsappHref(clinic.whatsapp), '_blank', 'noopener,noreferrer'); else setModal({ kind: 'whatsapp' }) }
  useEffect(() => {
    if (legacy && detail) window.history.replaceState(null, '', serviceHref(detail.id) + window.location.hash)
    const title = pageTitle(language, activePage, meta?.title || 'Page not found')
    const description = t(meta?.description || 'This page could not be found on the Dentora Dental Clinic demo website.')
    document.title = title
    for (const [attribute, key, value] of [['name', 'description', description], ['property', 'og:title', title], ['property', 'og:description', description], ['property', 'og:locale', language === 'ar' ? 'ar_EG' : 'en_US']]) {
      const tag = document.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`) ?? document.createElement('meta')
      tag.setAttribute(attribute, key)
      tag.content = value
      if (!tag.isConnected) document.head.append(tag)
    }
    for (const code of ['ar', 'en', 'x-default'] as const) {
      const link = document.querySelector<HTMLLinkElement>(`link[hreflang="${code}"]`) ?? document.createElement('link')
      link.rel = 'alternate'
      link.hreflang = code
      link.href = localizedPath(basePath, code === 'en' ? 'en' : 'ar', activePage)
      if (!link.isConnected) document.head.append(link)
    }
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]') ?? document.createElement('link')
    canonical.rel = 'canonical'
    canonical.href = localizedPath(basePath, language, activePage)
    if (!canonical.isConnected) document.head.append(canonical)
  }, [activePage, detail, legacy, meta, language])
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView()
  }, [activePage])
  const content = detail ? <ServiceDetail item={detail} book={book} whatsapp={whatsapp} /> :
    page === 'about' ? <AboutPage book={book} /> : page === 'services' ? <ServicesPage book={book} /> :
    page === 'dentists' ? <DentistsPage book={book} /> : page === 'contact' ? <ContactPage whatsapp={whatsapp} /> :
    page === 'faq' ? <FAQPage book={book} /> : page === '' ? <><Hero book={book} /><About /><Services /><Why /><Team /><Journey /><Testimonials /><FAQ /><Contact book={book} whatsapp={whatsapp} /></> :
    <PageHero label={t("Page not found")} title={t("This page isn’t here.")} description={t("Use the navigation or return to the homepage to find what you’re looking for.")}><a href={hrefFor()} className={primary}><Icon name="back" size={17} />{" " + t("Back to Home")}</a></PageHero>
  return <>
    <a href="#main-content" className="fixed top-3 start-3 z-50 -translate-y-[150%] rounded-full bg-white px-5 py-3 text-sm font-bold text-navy focus:translate-y-0">{t("Skip to content")}</a>
    <Header book={book} page={activePage} />
    <main id="main-content" tabIndex={-1}>{content}</main>
    <Footer page={activePage} social={(name) => setModal({ kind: 'social', name })} />
    <button type="button" onClick={whatsapp} aria-label={t("Contact on WhatsApp")} title={t("Contact on WhatsApp")} className="fixed end-3 bottom-[max(.75rem,env(safe-area-inset-bottom))] z-10 grid size-11 place-items-center rounded-full border border-[#a8c3e0] bg-white text-blue shadow-[0_3px_12px_#14274425] transition-colors hover:bg-mist sm:end-4 lg:end-5"><Icon name="whatsapp" size={23} /></button>
    {modal && <Dialog modal={modal} close={() => setModal(null)} />}
  </>
}
