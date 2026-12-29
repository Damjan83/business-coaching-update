import { useRef, useState } from 'react'

const nav = [
  ['O koučingu', '#o-koucingu'],
  ['Proces', '#proces'],
  ['Za koga je', '#za-koga'],
  ['Koristi', '#koristi'],
  ['O meni', '#o-nama'],
  ['Kontakt', '#kontakt'],
]

const contactDetails = [
  { label: 'Ime i prezime', value: '' },
  { label: 'Kompanija', value: 'Business Architects' },
  { label: 'Email', value: '' },
  { label: 'Telefon', value: '' },
]

const icons = {
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  diagonal: 'M6 18 18 6M8 6h10v10',
  down: 'M12 4v15m-6-6 6 6 6-6',
  target: 'M20.4 9a9 9 0 1 1-5.4-5.4M16 11a4 4 0 1 1-3-3m-1 4 9-9m-4 0h4v4',
  sessions: 'M20 11.5a7.5 7.5 0 0 1-7.5 7.5H5l1.5-3A7.5 7.5 0 1 1 20 11.5Z M9 11.5h7m-7 3h4',
  chart: 'M4 4v16h16M7 15l4-4 3 2 6-7m-5 0h5v5',
  change: 'M12 21v-9m0 3C6 15 4 11 4 7c4 0 8 2 8 8Zm0-3c0-5 3-8 8-8 0 5-3 8-8 8Z',
  people: 'M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2m18 0v-2a4 4 0 0 0-3-4m-2-12a4 4 0 0 1 0 8M13.5 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
  compass: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-5-4-2 6-6 2 2-6 6-2Z',
  check: 'm5 12 4 4L19 6',
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'm6 6 12 12M18 6 6 18',
}

function Icon({ name, size = 20 }: { name: keyof typeof icons; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d={icons[name]} /></svg>
}

function Brand() {
  return <a href="#vrh" className="inline-flex min-h-11 items-center gap-3" aria-label="Business Architects — početak">
    <svg aria-hidden="true" width="38" height="38" viewBox="0 0 40 40" fill="none" className="shrink-0">
      <rect x="1" y="1" width="38" height="38" rx="2" fill="currentColor" />
      <path d="m8.5 29 9-18 9 18m-14.6-6.9h11.2M22 18l3.5-7 9 18m-10.8-7h7.3" stroke="#E3C394" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    <span className="text-[15px] leading-[1.05] font-extrabold tracking-[-.04em]">Business<br />Architects</span>
  </a>
}

function Eyebrow({ children }: { children: string }) {
  return <p className="flex items-center gap-3 text-sm font-extrabold tracking-[.16em] uppercase"><span aria-hidden="true" className="h-px w-7 shrink-0 bg-gold" />{children}</p>
}

function Photo({ src, alt, hero = false }: { src: string; alt: string; hero?: boolean }) {
  const [unavailable, setUnavailable] = useState(false)
  return unavailable
    ? <div className="grid h-full w-full place-items-center bg-[#dcded0] p-8 text-center" role="img" aria-label={alt}><Icon name="people" size={48} /></div>
    : <img src={src} alt={alt} loading={hero ? 'eager' : 'lazy'} fetchPriority={hero ? 'high' : 'auto'} onError={() => setUnavailable(true)} className={`h-full w-full object-cover ${hero ? 'object-[50%_54%]' : 'object-center'}`} />
}

const steps: { icon: keyof typeof icons; label: string; title: string; text: string }[] = [
  { icon: 'target', label: 'Definisanje pravca', title: 'Sve počinje od cilja kompanije', text: 'Proces počinje razgovorom sa vlasnikom kompanije, tokom kojeg se definiše glavni poslovni cilj i ključne promene koje je potrebno ostvariti. Jasno definisan cilj usmerava ceo program rada.' },
  { icon: 'sessions', label: 'Personalizovan program', title: 'Rad prilagođen ljudima i njihovim ulogama', text: 'Na osnovu cilja kompanije kreira se personalizovan program rada sa vlasnikom i menadžerima, uz individualne koučing sesije prilagođene njihovim ulogama, izazovima i razvojnim potrebama.' },
  { icon: 'chart', label: 'Kontinuitet i praćenje', title: 'Promena se primenjuje u svakodnevnom radu', text: 'Tokom programa održava se unapred definisan broj individualnih sesija nedeljno. Fokus je na konkretnim situacijama, promeni načina razmišljanja i ponašanja i primeni novih pristupa u svakodnevnom radu.' },
  { icon: 'change', label: 'Rezultati i poslovna korist', title: 'Uspeh se meri trajnom promenom', text: 'Program se kontinuirano prilagođava potrebama kompanije. Uspeh se meri ne samo ostvarenjem ciljeva koje smo postavili već i trajno usvojenim promenama u ponašanju, načinu upravljanja i poslovnoj kulturi.' },
]

const foundations: { icon: keyof typeof icons; text: string }[] = [
  { icon: 'compass', text: 'Koučing' },
  { icon: 'people', text: 'Poslovna psihologija' },
  { icon: 'chart', text: 'Više od 20 godina poslovnog iskustva' },
]

const benefits = [
  { title: 'Vrednost koja ostaje u kompaniji', intro: 'Razvoj ljudi postaje deo načina na koji kompanija posluje.', items: [
    ['Jasnije upravljanje', 'Vlasnik i menadžeri donose odluke sa većom jasnoćom i odgovornošću.'],
    ['Samostalniji tim', 'Zaposleni preuzimaju inicijativu i odgovornost za rezultate.'],
    ['Efikasnija saradnja', 'Bolja komunikacija, koordinacija i rešavanje problema.'],
    ['Održiva poslovna kultura', 'Nova ponašanja i standardi rada nastavljaju da se primenjuju i nakon programa.'],
  ] },
  { title: 'Razvoj koji zaposleni nosi sa sobom', intro: 'Lična kompetencija koja se prenosi na svaki budući izazov.', items: [
    ['Veća sigurnost u ulozi', 'Jasnije razumevanje sopstvene odgovornosti, prioriteta i doprinosa.'],
    ['Bolje donošenje odluka', 'Sposobnost sagledavanja situacije, izbora pristupa i preuzimanja odgovornosti.'],
    ['Razvijene komunikacione veštine', 'Umeće poslovnog pregovaranja i akvizicije novih klijenata, davanje povratne informacije i postavljanje granica.'],
    ['Samostalnost i inicijativa', 'Veća samostalnost u rešavanju prepreka i donošenju novih poslova, bez oslanjanja na druge (razvoj preduzimljivosti, akvizicije i inovativnosti).'],
  ] },
]

const expertise = [
  ['Poslovno iskustvo', 'Više od 20 godina u prodaji, razvoju poslovanja, liderstvu i upravljanju timovima u multinacionalnom okruženju.'],
  ['Poslovna psihologija', 'Razumevanje ponašanja, motivacije, komunikacije i odnosa koji utiču na poslovne rezultate.'],
  ['Koučing', 'Metodologija koja vlasniku pomaže da razvije sopstvena rešenja i uvede održive promene.'],
]

const focusAreas = ['Razvoj liderskih i menadžerskih veština', 'Unapređenje prodaje i poslovnih rezultata', 'Efikasnije upravljanje ljudima i timovima', 'Komunikacija i kvalitetnije donošenje odluka', 'Prepoznavanje prepreka i novih pravaca razvoja', 'Unapređenje organizacije i vođenja poslovanja']

const audiences = [
  {
    title: 'Za vlasnike preduzeća',
    icon: 'compass',
    text: 'Koučing pomaže vlasniku da razvije sopstvena rešenja i uvede održive promene u načinu na koji vodi sebe, ljude i poslovanje.',
    question: 'Koju odgovornost želite da prepustite timu i šta vam trenutno stoji na putu?',
  },
  {
    title: 'Za menadžere',
    icon: 'people',
    text: 'Menadžeri kroz individualne sesije rade na konkretnim situacijama iz svoje uloge i primenjuju nove pristupe u svakodnevnom radu.',
    question: 'Koji razgovor sa timom želite bolje da pripremite i kakav ishod očekujete?',
  },
] satisfies { title: string; icon: keyof typeof icons; text: string; question: string }[]

const conversation = [
  ['Cilj', 'Šta biste u poslovanju svoje kompanije najviše želeli da unapredite ili promenite u narednih 6–12 meseci?', 'Prepoznajemo cilj i prioritet.'],
  ['Prepreka', 'Šta vas trenutno najviše sprečava da ostvarite ono što želite?', 'Otkrivamo ključne izazove.'],
  ['Ljudi i upravljanje', 'Koliko ste zadovoljni time kako vaš tim preuzima odgovornost, donosi odluke i rešava probleme? Šta biste želeli da bude drugačije?', 'Povezujemo rezultate sa načinom rada ljudi.'],
  ['Trajna promena', 'Ako kroz rad na konkretnom cilju ili problemu unapredimo način na koji vi i vaš tim razmišljate, odlučujete i postupate, koliko vam je važno da te promene ostanu i pomognu vam u budućim izazovima?', 'Proveravamo dugoročnu vrednost i spremnost za razvoj.'],
]

const wrapper = 'mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-[5.55%]'
const primary = 'inline-flex min-h-13 items-center justify-center gap-5 rounded-[3px] bg-forest px-6 py-3.5 text-sm font-bold text-paper transition-colors hover:bg-[#3a4b38]'
const secondary = 'inline-flex min-h-11 items-center gap-2 text-sm font-extrabold underline decoration-gold underline-offset-[6px] transition-colors hover:text-moss'
const inquiryField = 'mt-2 min-h-11 w-full rounded-[3px] border border-[#8c9081] bg-white px-3 py-2 text-base'

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [question, setQuestion] = useState('')
  const dialog = useRef<HTMLDialogElement>(null)
  const inquiryForm = useRef<HTMLFormElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)

  function openInquiry(prompt = 'Ukratko opišite situaciju o kojoj želite da razgovaramo.') {
    setQuestion(prompt)
    dialog.current?.showModal()
  }

  return (
    <div id="vrh" className="bg-paper text-forest">
      <a href="#sadrzaj" className="sr-only z-50 bg-paper p-4 focus:not-sr-only focus:absolute">Pređi na sadržaj</a>
      <header className="relative z-10 border-b border-line">
        <div className={`${wrapper} flex min-h-20 items-center justify-between gap-6`}>
          <Brand />
          <nav aria-label="Glavni meni" className="hidden items-center gap-6 lg:flex xl:gap-9">
            {nav.map(([text, href]) => <a key={href} href={href} className="inline-flex min-h-11 items-center text-sm font-bold hover:underline hover:decoration-gold hover:underline-offset-6">{text}</a>)}
          </nav>
          <a href="#razgovor" className="hidden min-h-11 items-center gap-4 rounded-[3px] border border-forest/40 px-4 py-2 text-sm font-extrabold transition-colors hover:bg-forest hover:text-paper lg:inline-flex">Uvodni razgovor <Icon name="diagonal" size={16} /></a>
          <button ref={menuButton} type="button" className="grid size-11 place-items-center rounded-[3px] border border-line lg:hidden" aria-expanded={menuOpen} aria-controls="mobilni-meni" aria-label={menuOpen ? 'Zatvori meni' : 'Otvori meni'} onClick={() => setMenuOpen(!menuOpen)}><Icon name={menuOpen ? 'close' : 'menu'} /></button>
        </div>
        <nav id="mobilni-meni" aria-label="Mobilni meni" hidden={!menuOpen} className="border-t border-line bg-paper lg:hidden" onKeyDown={event => { if (event.key === 'Escape') { setMenuOpen(false); menuButton.current?.focus() } }}>
          <div className={`${wrapper} flex flex-col py-3`}>
            {[...nav, ['Uvodni razgovor', '#razgovor']].map(([text, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)} className="flex min-h-11 items-center justify-between border-b border-line text-sm font-bold last:border-b-0">{text}<Icon name="diagonal" size={15} /></a>)}
          </div>
        </nav>
      </header>

      <main id="sadrzaj">
        <section id="o-koucingu" aria-labelledby="hero-title" className={`${wrapper} grid items-center gap-10 pt-12 pb-10 sm:pt-15 lg:grid-cols-[1fr_1.04fr] lg:gap-[5.6%] lg:pt-14 lg:pb-12`}>
          <div className="animate-enter lg:pb-7">
            <div className="text-moss"><Eyebrow>Razvoj poslovanja kroz razvoj ljudi</Eyebrow></div>
            <h1 id="hero-title" className="mt-7 font-display text-[clamp(2.55rem,5.5vw,5.4rem)] leading-[.96] font-normal tracking-[-.052em]">
              Personalizovani<br className="hidden sm:block" /> <em className="font-normal text-moss">poslovni koučing</em>
            </h1>
            <p className="mt-5 text-sm font-extrabold text-moss">Strukturisan proces · Jasni ciljevi · Trajna promena</p>
            <p className="mt-4 max-w-[55ch] text-base leading-[1.75] text-muted sm:text-[17px]">Poslovni koučing je strukturisan proces usmeren na rešavanje konkretnih poslovnih problema i ostvarivanje jasno definisanih ciljeva kompanije, kroz trajnu promenu neželjenih u željena poslovna ponašanja i izgradnju održive poslovne kulture.</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
              <a className={primary} href="#razgovor">Uvodni razgovor <Icon name="diagonal" size={17} /></a>
              <a className={secondary} href="#proces">Kako radimo <Icon name="down" size={16} /></a>
            </div>
          </div>
          <figure className="animate-enter [animation-delay:100ms]">
            <div className="relative aspect-[1.15] overflow-hidden rounded-t-[3px] bg-[#dcded0]">
              <Photo hero src="/images/coaching.webp" alt="Ilustrativna fotografija: dvoje ljudi u poslovnom razgovoru za drvenim stolom" />
              <div aria-hidden="true" className="pointer-events-none absolute inset-3 border border-white/30 sm:inset-4" />
            </div>
            <figcaption className="flex min-h-11 items-center justify-between gap-3 border-x border-b border-line px-4 text-sm font-bold text-moss sm:px-5"><span>Prostor za razgovor i razvoj</span><span aria-hidden="true" className="text-right">01 / 02</span></figcaption>
          </figure>
        </section>

        <section aria-label="Temelji našeg rada" className="border-y border-line bg-sand">
          <ul className={`${wrapper} grid md:grid-cols-[1fr_1fr_1.25fr]`}>
            {foundations.map(({ icon, text }) => <li key={text} className="flex min-h-[68px] items-center gap-3 border-b border-line py-3 text-sm font-extrabold last:border-b-0 md:min-h-[78px] md:justify-center md:border-r md:border-b-0 md:px-4 md:last:border-r-0"><span className="grid size-9 shrink-0 place-items-center rounded-full border border-[#c8c5b4] text-moss"><Icon name={icon} size={19} /></span>{text}</li>)}
          </ul>
        </section>

        <section id="proces" aria-labelledby="proces-title" className={`${wrapper} py-16 sm:py-20 lg:py-23`}>
          <div data-aos="fade-up" className="grid items-end gap-5 lg:grid-cols-[1fr_.54fr] lg:gap-12">
            <div>
              <div className="text-moss"><Eyebrow>Kako radimo</Eyebrow></div>
              <h2 id="proces-title" className="mt-5 font-display text-[clamp(2.7rem,5vw,4.7rem)] leading-[.99] tracking-[-.045em]">Put do trajne promene.</h2>
            </div>
            <p className="max-w-[45ch] text-base leading-relaxed text-muted">Od razumevanja poslovnog konteksta i definisanja željene promene do individualnog rada, redovnog praćenja i merljive poslovne koristi.</p>
          </div>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ icon, label, title, text }, index) => <li key={title} data-aos="fade-up" data-aos-delay={index * 100} className="rounded-[3px] border border-line bg-[#faf8f2] p-6">
              <span className="grid size-11 place-items-center rounded-full bg-sand text-moss"><Icon name={icon} size={22} /></span>
              <p className="mt-6 text-sm font-extrabold text-moss">{label}</p>
              <h3 className="mt-2 font-display text-[1.8rem] leading-none tracking-[-.025em]">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{text}</p>
            </li>)}
          </ol>
          <aside data-aos="fade-up" className="mt-5 flex items-start gap-4 rounded-[3px] border-l-2 border-gold bg-sand px-5 py-4 sm:px-6">
            <div className="mt-0.5 text-moss"><Icon name="chart" /></div>
            <p className="max-w-[85ch] text-sm leading-relaxed text-muted"><strong className="text-forest">Na mesečnom nivou:</strong> Sa vlasnikom se analiziraju ostvareni rezultati, napredak menadžera i tima, kao i prepreke koje zahtevaju dodatnu pažnju.</p>
          </aside>
        </section>

        <section id="za-koga" aria-labelledby="za-koga-title" className="border-t border-line bg-[#f1eee4]">
          <div className={`${wrapper} grid gap-8 py-14 sm:py-18 lg:grid-cols-[.72fr_1.28fr] lg:gap-12`}>
            <div>
              <div data-aos="fade-right"><div className="text-moss"><Eyebrow>Za koga je koučing</Eyebrow></div>
              <h2 id="za-koga-title" className="mt-5 max-w-[16ch] font-display text-[clamp(2.65rem,4.4vw,4.1rem)] leading-[.98] tracking-[-.045em]">Jedan cilj kompanije, individualni pristup.</h2>
            </div></div>
            <div className="grid gap-4 sm:grid-cols-2">
              {audiences.map(({ title, icon, text, question }, index) => (
                <article key={title} data-aos="fade-up" data-aos-delay={index * 100} className="flex flex-col rounded-[3px] border border-line bg-paper p-5 sm:p-6">
                  <div className="mb-4 text-moss"><Icon name={icon} size={23} /></div>
                  <h3 className="font-display text-[1.75rem] leading-none tracking-[-.025em]">{title}</h3>
                  <p className="mt-3 mb-3 flex-1 text-sm leading-relaxed text-muted">{text}</p>
                  <button type="button" className={`${secondary} self-start text-left`} aria-label={`Pošaljite upit — ${title.toLowerCase()}`} onClick={() => openInquiry(question)}>Pošaljite upit <Icon name="diagonal" size={15} /></button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="koristi" aria-labelledby="koristi-title" className="bg-forest text-paper">
          <div className={`${wrapper} py-16 sm:py-20`}>
            <div data-aos="fade-up" className="text-[#e3c394]"><Eyebrow>Poslovna transformacija</Eyebrow></div>
            <h2 data-aos="fade-up" id="koristi-title" className="mt-5 max-w-[23ch] font-display text-[clamp(2.8rem,5.3vw,5.1rem)] leading-[.98] tracking-[-.045em]">Nije u pitanju 12 razgovora mesečno.</h2>
            <p className="mt-5 max-w-[76ch] leading-relaxed text-[#e0dfd3]">U pitanju je proces poslovne transformacije. Individualne sesije su alat. Suština je promena koja se vidi u svakodnevnom radu i postaje deo načina na koji kompanija posluje.</p>
            <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-16">
              {benefits.map(({ title, intro, items }) => (
                <article key={title} data-aos="fade-up">
                  <h3 className="font-display text-3xl">{title}</h3>
                  <p className="mt-2 mb-5 text-sm leading-relaxed text-[#e0dfd3]">{intro}</p>
                  <ul>
                    {items.map(([name, text]) => <li key={name} className="flex gap-4 border-b border-paper/25 py-4 first:border-t"><span className="mt-0.5 text-[#e3c394]"><Icon name="check" /></span><div><h4 className="font-extrabold">{name}</h4><p className="mt-1 text-sm leading-relaxed text-[#e0dfd3]">{text}</p></div></li>)}
                  </ul>
                </article>
              ))}
            </div>
            <p className="mt-8 max-w-[86ch] border-l-2 border-gold pl-4 leading-relaxed text-[#e0dfd3]"><strong className="text-paper">Merljiva poslovna korist za kompaniju:</strong> Cilj je da se razvoj ljudi pretoči u bolje upravljanje, odgovornije ponašanje, efikasniji tim i rezultate koji podržavaju poslovne ciljeve kompanije.</p>
          </div>
        </section>

        <section id="o-nama" aria-labelledby="o-nama-title" className={`${wrapper} grid items-center gap-9 py-16 sm:py-20 lg:grid-cols-2 lg:gap-[8%] lg:py-24`}>
          <figure data-aos="fade-right">
            <div className="aspect-[1.45] overflow-hidden rounded-t-[3px] bg-sand"><Photo src="/images/team.webp" alt="Ilustrativna fotografija: poslovni tim razgovara oko stola" /></div>
            <figcaption className="flex min-h-11 items-center justify-between gap-3 border-x border-b border-line px-4 text-sm font-bold text-moss"><span>Ljudi u središtu poslovanja</span><span aria-hidden="true">02 / 02</span></figcaption>
          </figure>
          <div data-aos="fade-up">
            <div className="text-moss"><Eyebrow>Business Architects</Eyebrow></div>
            <h2 id="o-nama-title" className="mt-5 font-display text-[clamp(2.7rem,4.5vw,4.35rem)] leading-[.99] tracking-[-.045em]">Tri kompetencije. <em className="font-normal text-moss">Jedan integrisan pristup.</em></h2>
            <p className="mt-5 text-base leading-relaxed text-muted">Poslovno iskustvo daje razumevanje konteksta. Poslovna psihologija daje razumevanje ljudi. Koučing daje metodologiju za razvoj i promenu.</p>
            <dl className="mt-5 divide-y divide-line">
              {expertise.map(([title, text]) => <div key={title} className="py-3"><dt className="font-extrabold">{title}</dt><dd className="mt-1 text-sm leading-relaxed text-muted">{text}</dd></div>)}
            </dl>
          </div>
          <div data-aos="fade-up" className="grid gap-7 border-t border-line pt-7 lg:col-span-2 lg:grid-cols-2 lg:gap-12">
            <div>
              <h3 className="font-display text-3xl">Moje iskustvo i obrazovanje</h3>
              <p className="mt-3 leading-relaxed text-muted">Diplomirani sam ekonomista i master poslovne psihologije. Tokom karijere neposredno sam radila na razvoju prodajnih funkcija, unapređenju rezultata i upravljanju ljudima. Dodatno sam se usavršavala u koučingu, ličnoj i poslovnoj komunikaciji kroz Ultra Coaching Academy Olivere Ptice.</p>
              <p className="mt-3 leading-relaxed text-muted">Ne nudim samo niz pojedinačnih razgovora, već strukturisan proces poslovne i lične transformacije. Cilj je trajna promena načina na koji vlasnik vodi sebe, ljude i poslovanje — jer održiv rast počinje razvojem ljudi koji vode kompaniju.</p>
            </div>
            <div>
              <h3 className="font-display text-3xl">Fokus rada sa vlasnicima malih i srednjih preduzeća</h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-muted">{focusAreas.map(area => <li key={area}>{area}</li>)}</ul>
            </div>
          </div>
        </section>

        <section id="razgovor" aria-labelledby="razgovor-title" className="border-y border-line bg-sand">
          <div className={`${wrapper} grid items-start gap-7 py-14 sm:py-18 lg:grid-cols-[1fr_.8fr] lg:items-center lg:gap-16`}>
            <div>
              <div className="text-moss"><Eyebrow>Prvi korak / Uvodni test</Eyebrow></div>
              <h2 id="razgovor-title" className="mt-5 font-display text-[clamp(2.6rem,5vw,4.5rem)] leading-none tracking-[-.045em]">Da li je poslovni koučing pravi korak za vas?</h2>
              <p className="mt-4 max-w-[48ch] leading-relaxed text-muted">Četiri pitanja pomažu da prepoznamo prostor za razvoj i trajnu promenu. Ako prepoznajete prostor za promenu, sledeći korak je razgovor o cilju, očekivanjima i spremnosti za zajednički rad.</p>
              <button type="button" className={`${primary} mt-6`} onClick={() => openInquiry()}>Pošaljite upit <Icon name="diagonal" size={17} /></button>
              <p className="mt-3 text-sm leading-relaxed text-muted">Slanje upita preko sajta još nije dostupno.</p>
            </div>
            <div data-aos="fade-up" className="rounded-[3px] border border-line bg-paper p-5 sm:p-7">
              <h3 className="font-display text-[1.75rem] leading-none tracking-[-.025em]">Četiri pitanja za razmišljanje</h3>
              <ol className="mt-4">
                {conversation.map(([title, text, purpose], index) => (
                  <li key={title} className="flex gap-3 border-t border-line py-3 text-sm leading-relaxed">
                    <span aria-hidden="true" className="font-extrabold text-moss">0{index + 1}</span>
                    <div><h4 className="font-extrabold">{title}</h4><p className="mt-1">{text}</p><p className="mt-1 text-muted">{purpose}</p></div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
        <section id="kontakt" aria-labelledby="kontakt-title" className="border-b border-line">
          <div className={`${wrapper} grid items-start gap-7 py-14 sm:py-18 lg:grid-cols-[.8fr_1.2fr] lg:gap-16`}>
            <div>
              <div className="text-moss"><Eyebrow>Podaci o firmi</Eyebrow></div>
              <h2 id="kontakt-title" className="mt-5 font-display text-[clamp(2.6rem,5vw,4.5rem)] leading-none tracking-[-.045em]">Kontakt</h2>
            </div>
            <dl data-aos="fade-up" className="grid gap-x-7 gap-y-5 rounded-[3px] border border-line bg-sand p-5 sm:grid-cols-2 sm:p-7">
              {contactDetails.map(({ label, value }) => (
                <div key={label} className="min-w-0 border-b border-line pb-3">
                  <dt className="text-sm font-extrabold text-moss">{label}</dt>
                  <dd className="mt-2 min-h-6 break-words font-bold">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>

      <footer className={`${wrapper} flex flex-wrap items-center justify-between gap-x-9 gap-y-5 py-8`}>
        <Brand />
        <p className="text-sm text-muted">© {new Date().getFullYear()} Business Architects</p>
        <a className={secondary} href="#vrh">Na vrh <Icon name="diagonal" size={16} /></a>
      </footer>

      <dialog ref={dialog} aria-labelledby="dialog-title" aria-describedby="upit-napomena" onClose={() => inquiryForm.current?.reset()} className="fixed inset-0 m-auto max-h-[calc(100%-2rem)] w-[min(34rem,calc(100%-2rem))] overflow-auto rounded-[3px] border border-line bg-paper p-6 text-forest shadow-2xl backdrop:bg-forest/70 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <h2 id="dialog-title" className="font-display text-4xl leading-none">Upit za uvodni razgovor</h2>
          <form method="dialog"><button type="submit" aria-label="Zatvori" className="grid size-11 place-items-center rounded-[3px] border border-line"><Icon name="close" /></button></form>
        </div>
        <p id="upit-napomena" className="mt-4 rounded-[3px] border-l-2 border-gold bg-sand px-4 py-3 text-sm leading-relaxed text-muted">Slanje još nije dostupno. Uneti podaci se ne šalju i brišu se kada zatvorite obrazac.</p>
        <form ref={inquiryForm} className="mt-6" onSubmit={event => event.preventDefault()}>
          <label htmlFor="upit-email" className="block text-sm font-extrabold">Email za odgovor</label>
          <input id="upit-email" name="email" type="email" autoComplete="email" required className={inquiryField} />
          <label htmlFor="upit-poruka" className="mt-5 block text-sm font-extrabold">Poruka</label>
          <p id="upit-tema" className="mt-1 text-sm leading-relaxed text-muted">{question}</p>
          <textarea id="upit-poruka" name="message" aria-describedby="upit-tema" rows={4} required className={inquiryField} />
          <button type="submit" className={`${primary} mt-4 disabled:cursor-not-allowed disabled:border disabled:border-line disabled:bg-sand disabled:text-muted`} disabled>Pošaljite upit</button>
        </form>
      </dialog>
    </div>
  )
}
