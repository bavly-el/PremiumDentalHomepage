import { useEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'

const clinic = {
  name: 'Dentora',
  descriptor: 'Dental Clinic',
  address: '123 Example Avenue, Suite 200',
  city: 'Your City, ZIP',
  phone: '(000) 000-0000',
  email: 'hello@dentora.example',
  hours: ['Mon–Fri: 9:00 am – 6:00 pm', 'Sat: By appointment', 'Sun: Closed'],
  whatsapp: '',
  socials: { Instagram: '', Facebook: '' },
}

const nav = [['Home', 'home'], ['About Us', 'about'], ['Services', 'services'], ['Our Dentists', 'dentists'], ['Contact', 'contact']]
const services = [
  { id: 'general-dentistry', title: 'General Dentistry', image: 'general', description: 'Preventive care, routine checkups, and gentle cleanings for a lasting healthy smile.', detail: 'A routine visit is a chance to talk about your dental health, review any concerns, and plan preventive care that fits your needs.' },
  { id: 'dental-implants', title: 'Dental Implants', image: 'implant', description: 'Explore natural-looking options for replacing missing teeth.', detail: 'An implant consultation can help you understand the options for replacing missing teeth. A dentist will assess your oral health and talk through suitability, alternatives, and timing.' },
  { id: 'teeth-whitening', title: 'Teeth Whitening', image: 'whitening', description: 'A dentist-guided approach to a brighter smile.', detail: 'A dentist can assess the cause of discoloration and discuss whitening options, what results are realistic, and how to manage possible sensitivity.' },
  { id: 'orthodontics', title: 'Orthodontics', image: 'aligners', description: 'Thoughtful alignment options for a smile that feels like you.', detail: 'An orthodontic assessment looks at the position of your teeth and how your bite fits. It’s a starting point for discussing options such as clear aligners and what treatment may involve.' },
  { id: 'root-canal-treatment', title: 'Root Canal Treatment', image: 'root', description: 'Care focused on relieving discomfort and preserving your natural tooth.', detail: 'When the tissue inside a tooth becomes infected or inflamed, a dentist may recommend a root canal. An examination helps determine whether that treatment or another option is appropriate.' },
  { id: 'cosmetic-dentistry', title: 'Cosmetic Dentistry', image: 'cosmetic', description: 'Personalized refinements that complement your natural smile.', detail: 'A cosmetic consultation starts with what you’d like to change. Your dentist can explain options, trade-offs, and which treatments suit your teeth and long-term oral health.' },
]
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
const faqs = [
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
  whatsapp: <><path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.1-4.9a8.5 8.5 0 1 1 16.4-3.9Z" /><path d="M9 8c-1.6 1.1.4 4 1.5 5s3.7 2.5 4.6 1l.4-.8-2.3-1.2-.8.7c-1.4-.5-2.1-1.4-2.5-2.5l.6-.7L9.7 8Z" /></>,
}

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">{drawings[name]}</svg>
}

const wrap = 'mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16 xl:px-[76px]'
const section = 'py-18 md:py-24 xl:py-28'
const heading = 'font-display text-[clamp(2.55rem,4.5vw,4.2rem)] leading-[1.08] tracking-[-0.043em] text-balance'
const primary = 'inline-flex min-h-13 items-center justify-center gap-3 rounded-full bg-navy px-6 py-3 text-center text-sm font-bold text-white transition-colors hover:bg-blue'
const secondary = 'inline-flex min-h-13 items-center justify-center gap-3 rounded-full border border-[#afc4dc] px-6 py-3 text-center text-sm font-bold text-navy transition-colors hover:border-blue hover:bg-mist'
const textLink = 'inline-flex min-h-11 items-center gap-2 text-sm font-bold text-blue transition-colors hover:text-navy hover:underline'
const serviceHref = (id: string) => `?service=${id}`

function Label({ children }: { children: ReactNode }) {
  return <p className="flex items-center gap-2.5 text-sm font-bold tracking-[0.13em] text-blue uppercase"><span className="h-px w-6 shrink-0 bg-current" />{children}</p>
}

function Photo({ image, alt, className = '', eager = false }: { image: string; alt: string; className?: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  return failed
    ? <div role="img" aria-label={alt} className={`grid place-items-center bg-mist p-5 text-center text-sm text-blue ${className}`}><span>Photo unavailable</span></div>
    : <img src={`${import.meta.env.BASE_URL}dentora/${image}.webp`} alt={alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} decoding="async" onError={() => setFailed(true)} className={`object-cover ${className}`} />
}

function Logo({ light = false }: { light?: boolean }) {
  return <a href="./#home" aria-label={`${clinic.name} ${clinic.descriptor} home`} className="inline-flex min-h-11 items-center gap-2.5">
    <span className={`grid size-10 place-items-center rounded-full border ${light ? 'border-[#6381a4] text-[#bad9ff]' : 'border-[#cfdef0] bg-mist text-blue'}`}><Icon name="tooth" size={23} /></span>
    <span className="flex flex-col"><span className="font-display text-[28px] leading-[.93] tracking-[-.055em]">{clinic.name}<span className="text-[#5896df]">.</span></span><span className="mt-1.5 text-xs leading-none font-bold tracking-[.12em] uppercase">{clinic.descriptor}</span></span>
  </a>
}

type Modal = { kind: 'book'; service?: string } | { kind: 'whatsapp' } | { kind: 'social'; name: string }

function Header({ book, detail }: { book: () => void; detail: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState(window.location.hash.slice(1) || 'home')
  useEffect(() => {
    const onHash = () => setActive(window.location.hash.slice(1) || 'home')
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  return <header className="relative z-20 border-b border-line bg-white">
    <div className={`${wrap} flex min-h-[84px] items-center justify-between gap-4`}>
      <Logo />
      <nav aria-label="Main navigation" className="hidden items-center gap-5 lg:flex xl:gap-9">
        {nav.map(([label, id]) => <a key={id} href={`${detail ? './' : ''}#${id}`} aria-current={(detail ? id === 'services' : active === id) ? 'location' : undefined} className="relative inline-flex min-h-11 items-center text-sm font-semibold text-ink hover:text-blue aria-[current]:text-blue aria-[current]:after:absolute aria-[current]:after:inset-x-1/4 aria-[current]:after:bottom-0 aria-[current]:after:h-px aria-[current]:after:bg-blue">{label}</a>)}
      </nav>
      <button type="button" onClick={book} className={`${primary} hidden lg:inline-flex`}>Book Appointment <Icon name="diagonal" size={16} /></button>
      <button type="button" aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)} className="grid size-11 place-items-center rounded-full border border-line lg:hidden"><Icon name={menuOpen ? 'close' : 'menu'} /></button>
    </div>
    <nav id="mobile-navigation" aria-label="Mobile navigation" hidden={!menuOpen} className="absolute inset-x-0 top-full border-b border-line bg-white px-6 py-4 shadow-lg lg:hidden" onKeyDown={(event) => { if (event.key === 'Escape') { setMenuOpen(false); document.querySelector<HTMLButtonElement>('[aria-controls="mobile-navigation"]')?.focus() } }}>
      {nav.map(([label, id]) => <a key={id} onClick={() => setMenuOpen(false)} href={`${detail ? './' : ''}#${id}`} className="flex min-h-11 items-center border-b border-line text-sm font-semibold hover:text-blue">{label}</a>)}
      <button type="button" onClick={() => { setMenuOpen(false); book() }} className={`${primary} mt-4`}>Book Appointment <Icon name="diagonal" size={16} /></button>
    </nav>
  </header>
}

function Hero({ book }: { book: () => void }) {
  const shape = 'M .50 .057 C .66 .044 .84 -.035 .949 .094 C 1.015 .173 .999 .31 .997 .465 C .994 .63 1.017 .771 .94 .873 C .839 1.006 .634 .968 .493 .974 C .314 .985 .133 .987 .056 .849 C -.013 .731 .021 .592 .039 .468 C .063 .304 .027 .177 .171 .104 C .266 .056 .388 .068 .50 .057 Z'
  return <>
    <section id="home" className="overflow-hidden bg-paper">
      <div className={`${wrap} grid items-center gap-8 pt-13 pb-10 md:min-h-[640px] md:grid-cols-[.88fr_1.12fr] md:gap-1 md:py-12 xl:min-h-[660px] xl:gap-3`}>
        <div className="relative z-10 lg:pb-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#cedff1] bg-white px-3.5 py-2 text-sm font-bold tracking-[.105em] text-blue uppercase"><Icon name="sparkle" size={15} /> Your smile, our priority</span>
          <h1 className="mt-6 max-w-[640px] font-display text-[clamp(3rem,6.5vw,6.35rem)] leading-[1.015] tracking-[-.062em] md:text-[clamp(3rem,5.8vw,6rem)]">Confident smiles begin with <em className="font-normal text-blue">exceptional</em> dental care<span className="text-blue">.</span></h1>
          <p className="mt-6 max-w-[385px] text-base leading-7 text-ink lg:mt-7 lg:text-[17px]">Discover personalized dental treatments, modern technology, and compassionate care designed around your smile.</p>
          <div className="mt-7 flex flex-wrap gap-3 lg:mt-8">
            <button type="button" className={primary} onClick={book}><Icon name="calendar" size={18} /> Book an Appointment</button>
            <a href="#services" className={secondary}>Explore Our Services <Icon name="arrow" size={17} /></a>
          </div>
        </div>
        <div className="relative isolate mx-auto w-full max-w-[780px] md:ml-0 md:w-[calc(100%+26px)] xl:w-[calc(100%+38px)]">
          <svg aria-hidden="true" width="0" height="0" className="absolute"><defs><clipPath id="hero-curve" clipPathUnits="objectBoundingBox"><path d={shape} /></clipPath></defs></svg>
          <div className="relative aspect-[1.13] overflow-hidden bg-mist md:aspect-[1.17] xl:aspect-[1.26]" style={{ clipPath: 'url(#hero-curve)' }}>
            <Photo image="hero" alt="A dentist in blue scrubs caring for a patient in a bright treatment room" eager className="absolute inset-0 size-full object-[55%_49%]" />
          </div>
          <svg aria-hidden="true" className="pointer-events-none absolute inset-0 size-full overflow-visible" viewBox="0 0 1000 1000" preserveAspectRatio="none" fill="none">
            <path d="M -6 613 C 36 366 -21 168 163 97 C 261 59 370 90 510 54 C 627 23 703 -15 792 0" stroke="#548ed2" strokeWidth="1.1" vectorEffect="non-scaling-stroke" />
            <path d="M 183 987 C 340 1037 482 989 636 990 C 767 992 925 986 984 851 C 1015 774 1005 707 1013 612" stroke="#548ed2" strokeWidth="1.1" vectorEffect="non-scaling-stroke" />
            <path d="M 198 1005 C 368 1051 476 1013 641 1009 C 800 1006 946 997 1003 854" stroke="#a9c7ec" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          </svg>
          <div className="absolute top-[3%] left-[4%] text-blue sm:left-[2%]"><Icon name="sparkle" size={30} /></div>
          <div className="absolute bottom-[7%] left-[1%] flex items-center gap-3 rounded-xl border border-line bg-white px-3.5 py-2.5 shadow-[0_8px_28px_#14274418] sm:px-4 sm:py-3 md:-left-2">
            <span className="grid size-10 place-items-center rounded-full bg-mist text-blue"><Icon name="heart" size={19} /></span>
            <div><p className="text-sm font-bold">Care that feels personal</p><p className="text-sm text-ink">Comfort at every step</p></div>
          </div>
        </div>
      </div>
    </section>
    <div className="border-y border-line bg-white">
      <div className={`${wrap} grid divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0`}>
        {highlights.map(([icon, title, subtitle]) => <div key={title} className="flex items-center gap-3 py-4 sm:justify-center sm:px-3 lg:gap-4 lg:py-6"><span className="grid size-11 shrink-0 place-items-center rounded-full bg-mist text-blue"><Icon name={icon} size={21} /></span><div><p className="text-sm font-bold lg:text-base">{title}</p><p className="text-sm text-ink">{subtitle}</p></div></div>)}
      </div>
    </div>
  </>
}

function About() {
  return <section id="about" className={`${wrap} ${section} grid items-center gap-10 md:grid-cols-2 lg:gap-20`}>
    <div className="relative mb-3 md:mb-0">
      <div aria-hidden="true" className="absolute top-4 right-[-9px] bottom-[-9px] left-4 rounded-tl-[72px] rounded-br-[68px] border border-[#87b2e5] sm:right-[-13px] sm:bottom-[-13px]" />
      <Photo image="clinic" alt="Sunlit dental treatment suite with a blue chair and oak cabinetry" className="relative aspect-[1.22] w-full rounded-tl-[72px] rounded-br-[68px] object-[50%_61%]" />
    </div>
    <div>
      <Label>Welcome to Dentora</Label>
      <h2 className={`${heading} mt-4`}>Modern dentistry.<br /><em className="font-normal text-blue">A personal touch.</em></h2>
      <p className="mt-5 max-w-md leading-7 text-ink">At Dentora, good dental care starts with feeling at ease. From a routine checkup to a more involved treatment, we take the time to understand your needs and explain what comes next.</p>
      <ul className="mt-5 grid gap-3">{highlights.map(([, title]) => <li key={title} className="flex items-center gap-3 text-sm font-semibold"><span className="grid size-6 place-items-center rounded-full bg-mist text-blue"><Icon name="check" size={14} /></span>{title}</li>)}</ul>
      <a href="#why-dentora" className={`${textLink} mt-4`}>Discover Our Clinic <Icon name="arrow" size={17} /></a>
    </div>
  </section>
}

function Services() {
  return <section id="services" className={`${section} border-y border-line bg-paper`}>
    <div className={wrap}>
      <div className="mb-9 flex flex-wrap items-end justify-between gap-4 lg:mb-12">
        <div><Label>What we do</Label><h2 className={`${heading} mt-4`}>Care for every smile.</h2></div>
        <p className="max-w-sm text-base leading-7 text-ink">From everyday prevention to more specialized care, explore the treatments that can support your oral health.</p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-12">
        {services.map((service, index) => <article key={service.id} className={`group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-line bg-white ${index === 0 || index === 5 ? 'lg:col-span-5' : index === 1 || index === 4 ? 'lg:col-span-4' : 'lg:col-span-3'}`}>
          <a href={serviceHref(service.id)} tabIndex={-1} aria-hidden="true" className="block overflow-hidden"><Photo image={service.image} alt="" className="h-51 w-full transition-transform duration-500 group-hover:scale-[1.04] lg:h-55" /></a>
          <div className="flex flex-1 flex-col px-5 pt-5 pb-3 lg:px-6">
            <h3 className="font-display text-[26px] leading-tight tracking-[-.025em]">{service.title}</h3>
            <p className="mt-2 flex-1 text-sm leading-6 text-ink">{service.description}</p>
            <a href={serviceHref(service.id)} aria-label={`Learn more about ${service.title}`} className={`${textLink} mt-2 self-start`}>Learn More <Icon name="arrow" size={16} /></a>
          </div>
        </article>)}
      </div>
    </div>
  </section>
}

function Why() {
  return <section id="why-dentora" className={`${section} relative isolate overflow-hidden bg-navy text-white`}>
    <svg aria-hidden="true" viewBox="0 0 530 460" className="pointer-events-none absolute -right-32 -bottom-44 -z-10 w-[630px] text-[#719ac7]"><g fill="none" stroke="currentColor"><path d="M-30 421C100 42 364 470 559 0" /><path d="M-30 441C100 62 364 490 559 20" /><path d="M-30 461C100 82 364 510 559 40" /></g></svg>
    <div className={`${wrap} grid items-center gap-10 md:grid-cols-[1fr_.9fr] lg:gap-22`}>
      <div>
        <p className="flex items-center gap-2.5 text-sm font-bold tracking-[.13em] text-[#bddcff] uppercase"><span className="h-px w-6 bg-current" /> Why Dentora</p>
        <h2 className={`${heading} mt-4`}>The difference is <em className="font-normal text-[#bddcff]">in the care.</em></h2>
        <ul className="mt-7 divide-y divide-[#4a607e]">
          {reasons.map(([title, description]) => <li key={title} className="flex items-start gap-3 py-3"><Icon name="check" size={19} /><div><h3 className="text-base font-bold">{title}</h3><p className="mt-0.5 text-sm leading-6 text-[#dce9f8]">{description}</p></div></li>)}
        </ul>
      </div>
      <Photo image="consultation" alt="A dental professional discussing a scan with a patient" className="aspect-[1.05] w-full rounded-tr-[95px] rounded-bl-[95px]" />
    </div>
  </section>
}

function Team() {
  return <section id="dentists" className={`${wrap} ${section}`}>
    <div className="mb-9 flex flex-wrap items-end justify-between gap-4 lg:mb-11">
      <div><Label>Meet our dentists</Label><h2 className={`${heading} mt-4`}>The faces behind the care.</h2></div>
      <p className="max-w-xs text-sm leading-6 text-ink">These fictional profiles and illustrative portraits show how your clinic team could be introduced.</p>
    </div>
    <div className="grid gap-8 sm:grid-cols-3 sm:gap-5 lg:gap-7">
      {team.map((person) => <article key={person.name} className="group min-w-0">
        <div className="relative overflow-hidden rounded-tl-[46px] rounded-br-[46px] bg-mist"><Photo image={person.image} alt={`Illustrative portrait for the fictional ${person.name}`} className="aspect-[1.09] w-full object-[50%_35%] transition-transform duration-500 group-hover:scale-[1.04]" /><span className="absolute right-3 bottom-3 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-blue">Fictional profile</span></div>
        <h3 className="mt-4 font-display text-[27px] tracking-[-.03em]">{person.name}</h3>
        <p className="mt-1 text-sm font-bold text-blue">{person.specialty}</p>
        <p className="mt-2 text-sm leading-6 text-ink">{person.description}</p>
      </article>)}
    </div>
  </section>
}

function Journey() {
  return <section className={`${section} border-y border-line bg-paper`}>
    <div className={wrap}>
      <div className="flex flex-col items-center text-center"><Label>Your patient journey</Label><h2 className={`${heading} mt-4`}>Four steps to a healthier smile.</h2></div>
      <ol className="mt-10 grid gap-y-8 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
        {journey.map(([icon, title, description], index) => <li key={title} className="relative isolate flex flex-col items-center px-4 text-center">
          {index < journey.length - 1 && <span aria-hidden="true" className="absolute top-8 left-1/2 -z-10 hidden h-px w-full bg-[#b8cee7] lg:block" />}
          <span className="relative grid size-16 place-items-center rounded-full border border-[#b8cee7] bg-white text-blue"><Icon name={icon} size={25} /><span className="absolute -top-1 -right-1 grid size-6 place-items-center rounded-full bg-navy text-xs font-bold text-white">0{index + 1}</span></span>
          <h3 className="mt-4 font-display text-[22px] leading-tight">{title}</h3><p className="mt-2 max-w-[220px] text-sm leading-6 text-ink">{description}</p>
        </li>)}
      </ol>
    </div>
  </section>
}

function Testimonials() {
  const [active, setActive] = useState(0)
  const [quote, attribution] = testimonials[active]
  const move = (direction: number) => setActive((current) => (current + direction + testimonials.length) % testimonials.length)
  return <section className={`${wrap} ${section}`}>
    <div className="grid overflow-hidden rounded-2xl bg-mist md:grid-cols-[.72fr_1.28fr]">
      <Photo image="patient" alt="Illustrative portrait of a smiling woman in a clinic waiting area" className="h-full max-h-[390px] min-h-60 w-full object-[50%_41%] md:max-h-none" />
      <div className="flex min-w-0 flex-col justify-center p-6 sm:p-10 lg:p-14">
        <Label>Patient stories</Label><h2 className="sr-only">Sample patient testimonials</h2>
        <p className="mt-4 self-start rounded-full border border-[#a3bfde] px-3 py-1 text-xs font-bold text-blue">Sample testimonial · not a real review</p>
        <div aria-live="polite" className="mt-5">
          <blockquote className="font-display text-[clamp(1.7rem,3.25vw,3.05rem)] leading-[1.22] tracking-[-.038em]">“{quote}”</blockquote>
          <p className="mt-4 text-sm font-semibold text-ink">— {attribution}</p>
        </div>
        <div className="mt-5 flex items-center gap-2">
          <button type="button" onClick={() => move(-1)} aria-label="Previous sample testimonial" className="grid size-11 place-items-center rounded-full border border-[#9db9d7] hover:bg-white"><Icon name="back" size={18} /></button>
          <button type="button" onClick={() => move(1)} aria-label="Next sample testimonial" className="grid size-11 place-items-center rounded-full border border-[#9db9d7] hover:bg-white"><Icon name="arrow" size={18} /></button>
          <span className="ml-2 text-sm font-semibold text-ink">{active + 1} / {testimonials.length}</span>
        </div>
      </div>
    </div>
  </section>
}

function FAQ() {
  const [open, setOpen] = useState<number | null>(0)
  return <section className={`${section} border-t border-line bg-paper`} id="faq">
    <div className={`${wrap} grid gap-8 lg:grid-cols-[.72fr_1.28fr] lg:gap-18`}>
      <div><Label>Common questions</Label><h2 className={`${heading} mt-4`}>Good to know<br />before you go.</h2><p className="mt-4 max-w-sm leading-7 text-ink">A few answers to help you feel prepared for your next dental visit.</p></div>
      <div className="border-t border-line">
        {faqs.map(([question, answer], index) => <div className="border-b border-line" key={question}>
          <h3><button type="button" aria-expanded={open === index} aria-controls={`faq-answer-${index}`} id={`faq-question-${index}`} onClick={() => setOpen(open === index ? null : index)} className="flex min-h-16 w-full items-center justify-between gap-5 py-3 text-left text-base font-bold hover:text-blue">{question}<span className={`grid size-8 shrink-0 place-items-center rounded-full bg-mist text-blue transition-transform ${open === index ? 'rotate-45' : ''}`}><Icon name="plus" size={17} /></span></button></h3>
          <div id={`faq-answer-${index}`} role="region" aria-labelledby={`faq-question-${index}`} hidden={open !== index} className="max-w-xl pb-5 pr-5 leading-7 text-ink">{answer}</div>
        </div>)}
      </div>
    </div>
  </section>
}

function Contact({ book, whatsapp }: { book: () => void; whatsapp: () => void }) {
  return <section id="contact" className="relative isolate overflow-hidden bg-mist py-19 text-center md:py-24">
    <svg aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 size-full" viewBox="0 0 1200 370" preserveAspectRatio="xMidYMid slice" fill="none" stroke="#a4c7ec"><path d="M-170 240C20 130 95 427 321 386M-170 260C20 150 95 447 321 406M903-15c169-41 204 215 371 128M918-33c169-41 204 215 371 128" /></svg>
    <div className={`${wrap} flex flex-col items-center`}>
      <Label>Let’s talk about your smile</Label>
      <h2 className={`${heading} mt-4 max-w-3xl`}>Ready for a healthier, <em className="font-normal text-blue">brighter smile?</em></h2>
      <p className="mt-5 max-w-lg leading-7 text-ink">Whether you’re due for a checkup or curious about a treatment, a conversation is a good place to start.</p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <button type="button" onClick={book} className={primary}><Icon name="calendar" size={18} /> Book Appointment</button>
        <button type="button" onClick={whatsapp} className={`${secondary} bg-white`}><Icon name="whatsapp" size={19} /> Contact on WhatsApp</button>
      </div>
    </div>
  </section>
}

function Footer({ detail, social }: { detail: boolean; social: (name: string) => void }) {
  return <footer className="bg-navy pt-13 text-white">
    <div className={wrap}>
      <div className="grid gap-7 pb-9 sm:grid-cols-2 lg:grid-cols-[1.15fr_.75fr_1fr_1.2fr]">
        <div><Logo light /><p className="mt-4 max-w-[235px] text-sm leading-6 text-[#dce9f8]">A modern dental clinic concept built around comfortable, personal care.</p><div className="mt-2 flex flex-wrap gap-x-4">{Object.entries(clinic.socials).map(([name, url]) => url ? <a key={name} href={url} className="inline-flex min-h-11 items-center text-sm text-[#bddcff] hover:underline">{name}</a> : <button type="button" key={name} onClick={() => social(name)} className="min-h-11 text-sm text-[#bddcff] hover:underline">{name} <IconInline /></button>)}</div></div>
        <div><h2 className="mb-2 text-base font-bold">Explore</h2><ul>{nav.map(([name, id]) => <li key={id}><a className="inline-flex min-h-11 items-center text-sm text-[#dce9f8] hover:underline" href={`${detail ? './' : ''}#${id}`}>{name}</a></li>)}</ul></div>
        <div><h2 className="mb-2 text-base font-bold">Services</h2><ul>{services.map((item) => <li key={item.id}><a className="inline-flex min-h-11 items-center text-sm text-[#dce9f8] hover:underline" href={serviceHref(item.id)}>{item.title}</a></li>)}</ul></div>
        <div><h2 className="mb-3 text-base font-bold">Clinic details <span className="text-xs font-medium text-[#bddcff]">(sample)</span></h2><address className="text-sm leading-6 text-[#dce9f8] not-italic">{clinic.address}<br />{clinic.city}<br />{clinic.phone}<br />{clinic.email}</address><h3 className="mt-4 mb-2 text-base font-bold">Opening hours</h3><ul className="text-sm leading-6 text-[#dce9f8]">{clinic.hours.map((line) => <li key={line}>{line}</li>)}</ul></div>
      </div>
      <div className="flex flex-wrap justify-between gap-2 border-t border-[#4a607e] py-5 text-sm text-[#dce9f8]"><p>© {new Date().getFullYear()} {clinic.name} {clinic.descriptor}</p><p>Website concept · Not an operating clinic</p></div>
    </div>
  </footer>
}

function IconInline() {
  return <span className="ml-1 inline-flex align-middle"><Icon name="diagonal" size={13} /></span>
}

function Dialog({ modal, close }: { modal: Modal; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const [confirmation, setConfirmation] = useState<{ service: string; date: string } | null>(null)
  const confirmationHeading = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    const dialog = ref.current
    dialog?.showModal()
    return () => { dialog?.close(); if (previous?.getClientRects().length) previous.focus(); else document.querySelector<HTMLButtonElement>('[aria-controls="mobile-navigation"]')?.focus() }
  }, [])
  useEffect(() => { if (confirmation) confirmationHeading.current?.focus() }, [confirmation])
  const today = new Date()
  const minDate = new Date(today.getTime() - today.getTimezoneOffset() * 60_000).toISOString().slice(0, 10)
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const values = new FormData(event.currentTarget)
    const date = new Date(`${values.get('date')}T12:00:00`)
    setConfirmation({ service: String(values.get('service')), date: new Intl.DateTimeFormat(undefined, { dateStyle: 'long' }).format(date) })
  }
  const title = modal.kind === 'book' ? 'Book an appointment' : modal.kind === 'whatsapp' ? 'Contact on WhatsApp' : `${modal.name} link preview`
  return <dialog ref={ref} aria-labelledby="dialog-title" onCancel={(event) => { event.preventDefault(); close() }} onClick={(event) => { if (event.target === event.currentTarget) close() }} className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg overflow-auto rounded-2xl border border-line bg-white p-0 text-navy shadow-xl backdrop:bg-navy/55">
    <div className="p-6 sm:p-8">
      <div className="flex items-start justify-between gap-3"><Label>Demo preview</Label><button type="button" onClick={close} aria-label="Close dialog" className="-mt-2 -mr-2 grid size-11 shrink-0 place-items-center rounded-full border border-line hover:bg-mist"><Icon name="close" /></button></div>
      <h2 id="dialog-title" className="mt-2 font-display text-[34px] leading-tight tracking-[-.04em]">{title}</h2>
      {modal.kind === 'book' ? confirmation ? <div className="mt-5 rounded-xl bg-mist p-4"><h3 tabIndex={-1} ref={confirmationHeading} className="font-bold">Appointment preview complete</h3><p className="mt-2 text-sm leading-6">{confirmation.service} · {confirmation.date}</p><p className="mt-2 text-sm leading-6 text-ink">No appointment was booked, and nothing was sent or saved.</p></div> :
        <form onSubmit={submit} className="mt-4 grid gap-4">
          <p className="text-sm leading-6 text-ink">Try the booking flow with a visit type and preferred date. This demo does not send or store requests.</p>
          <label className="grid gap-1.5 text-sm font-bold">Visit type<select name="service" defaultValue={modal.service || 'Initial consultation'} className="min-h-11 w-full rounded-lg border border-[#a5bdd8] bg-white px-3 text-sm font-medium"><option>Initial consultation</option>{services.map((service) => <option key={service.id}>{service.title}</option>)}</select></label>
          <label className="grid gap-1.5 text-sm font-bold">Preferred date<input name="date" type="date" min={minDate} required className="min-h-11 w-full min-w-0 rounded-lg border border-[#a5bdd8] bg-white px-3 text-sm font-medium" /></label>
          <button className={`${primary} mt-1`} type="submit">Preview Appointment <Icon name="arrow" size={17} /></button>
        </form> : modal.kind === 'whatsapp' ? <div className="mt-4">
          <p className="text-sm leading-6 text-ink">No clinic number is connected in this demo. You can open the example message in WhatsApp; it won’t be sent automatically.</p>
          <p className="mt-4 rounded-lg bg-mist p-4 text-sm leading-6">Hello {clinic.name}, I’d like to ask about booking a dental consultation.</p>
          <a href={`https://wa.me/?text=${encodeURIComponent(`Hello ${clinic.name}, I’d like to ask about booking a dental consultation.`)}`} target="_blank" rel="noreferrer" className={`${primary} mt-5`}><Icon name="whatsapp" /> Open WhatsApp <Icon name="diagonal" size={16} /></a>
        </div> : <p className="mt-4 text-sm leading-6 text-ink">This demo isn’t connected to a real {modal.name} account. A clinic can replace this link with its own profile.</p>}
    </div>
  </dialog>
}

function ServiceDetail({ item, book }: { item: typeof services[number]; book: () => void }) {
  return <main id="main-content" className="bg-paper"><div className={`${wrap} ${section}`}>
    <a href="./#services" className={`${textLink} mb-5`}><Icon name="back" size={17} /> All dental services</a>
    <div className="grid items-center gap-9 md:grid-cols-2 lg:gap-16">
      <div><Label>Our Dental Services</Label><h1 className={`${heading} mt-4`}>{item.title}</h1><p className="mt-5 text-lg leading-7 text-ink">{item.description}</p><p className="mt-5 max-w-lg leading-7 text-ink">{item.detail}</p><button type="button" className={`${primary} mt-7`} onClick={book}><Icon name="calendar" size={18} /> Book a Consultation</button><p className="mt-4 text-sm text-ink">Demo treatment page · No appointments are booked.</p></div>
      <Photo image={item.image} alt={`Illustrative photo for ${item.title}`} eager className="aspect-[1.15] w-full rounded-tl-[70px] rounded-br-[70px]" />
    </div>
  </div></main>
}

export default function App() {
  const [modal, setModal] = useState<Modal | null>(null)
  const detail = services.find((item) => item.id === new URLSearchParams(window.location.search).get('service'))
  const book = () => setModal({ kind: 'book', service: detail?.title })
  const whatsapp = () => { if (clinic.whatsapp) window.open(`https://wa.me/${clinic.whatsapp}`, '_blank', 'noopener,noreferrer'); else setModal({ kind: 'whatsapp' }) }
  useEffect(() => {
    if (detail) document.title = `${detail.title} — ${clinic.name} ${clinic.descriptor}`
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView()
  }, [detail])
  return <>
    <a href="#main-content" className="fixed top-3 left-3 z-50 -translate-y-[150%] rounded-full bg-white px-5 py-3 text-sm font-bold text-navy focus:translate-y-0">Skip to content</a>
    <Header book={book} detail={Boolean(detail)} />
    {detail ? <ServiceDetail item={detail} book={book} /> : <main id="main-content"><Hero book={book} /><About /><Services /><Why /><Team /><Journey /><Testimonials /><FAQ /><Contact book={book} whatsapp={whatsapp} /></main>}
    <Footer detail={Boolean(detail)} social={(name) => setModal({ kind: 'social', name })} />
    {modal && <Dialog modal={modal} close={() => setModal(null)} />}
  </>
}
