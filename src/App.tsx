import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { profile, projects, skills, type Project, type Skill } from './portfolio'

const glyphs: Record<string, ReactNode> = {
  code: <><path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18"/></>,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
  external: <path d="M13 5h6v6m0-6-9 9m8-1v6H5V6h6"/>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
  phone: <path d="M7 3H5a2 2 0 0 0-2 2c0 8.8 7.2 16 16 16a2 2 0 0 0 2-2v-2l-5-2-2 2a12 12 0 0 1-7-7l2-2-2-5Z"/>,
  chat: <path d="M21 11.5a9 9 0 0 1-9 9 9 9 0 0 1-3.8-.8L3 21l1.3-5.2A9 9 0 1 1 21 11.5ZM8 11.5h.01m3.99 0h.01m3.99 0h.01"/>,
  user: <><circle cx="12" cy="8" r="3"/><path d="M5 20v-2a7 7 0 0 1 14 0v2"/></>,
  java: <><path d="M4 10h13v5a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4Zm13 1h2a2 2 0 1 1 0 4h-2M3 22h16M9 7c-3-3 3-3 1-6m4 6c-2-2 2-3 2-5"/></>,
  cpu: <><rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6" rx="1"/><path d="M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3"/></>,
  globe: <><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></>,
  github: <><path d="M9 19c-4 1-4-2-6-2m12 5v-4a3 3 0 0 0-.8-2.3c2.7-.3 5.5-1.3 5.5-6A4.7 4.7 0 0 0 18.4 6a4.4 4.4 0 0 0-.1-3.5S17.3 2.2 15 4a13 13 0 0 0-6 0C6.7 2.2 5.7 2.5 5.7 2.5A4.4 4.4 0 0 0 5.6 6a4.7 4.7 0 0 0-1.3 3.7c0 4.7 2.8 5.7 5.5 6A3 3 0 0 0 9 18v4"/></>,
  linkedin: <><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 10v6m0-9v.1M12 16v-6m0 2a2 2 0 0 1 4 0v4"/></>,
  menu: <path d="M4 6h16M4 12h16M4 18h16"/>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
  terminal: <path d="m5 6 6 6-6 6m8 0h6"/>,
  layers: <path d="m3 8 9-5 9 5-9 5-9-5Zm0 5 9 5 9-5M3 18l9 5 9-5"/>,
}

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">{glyphs[name] || glyphs.external}</svg>
}

const wrap = 'mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-14'
const primary = 'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg bg-[#2979ff] px-5 py-2.5 text-sm font-semibold text-[#040a15] shadow-[0_0_24px_#2979ff35] transition hover:bg-[#6aa2ff]'
const secondary = 'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg border border-[#2b3c57] bg-[#0c1524] px-5 py-2.5 text-sm font-semibold text-white transition hover:border-[#559aff] hover:bg-[#132641]'
const textLink = 'inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#8dbbff] transition hover:text-white'
const panel = 'rounded-xl border border-[#203049] bg-[#101827]'
const nav = [{ id: '', label: 'Home' }, ...skills.map(skill => ({ id: skill.id, label: skill.nav })), { id: 'contact', label: 'Contact' }]
const href = (id = '') => `#/${id}`

const circuits = [
  'M0 104H124L169 149H353L395 191H564', 'M0 134H76L134 192H221L248 219H310',
  'M0 510H180L223 467H326L380 413H434', 'M11 546H124L170 500H253',
  'M537 0V44L594 101H739L777 139H1036L1088 87H1280', 'M704 0V30L760 86H918L954 122H1011',
  'M1280 126H1148L1088 186H992L958 220H813L780 187H707', 'M1280 210H1180L1117 273H1063L1026 310H934',
  'M1280 248H1222L1170 300H1141L1089 352H1022', 'M1280 473H1188L1132 417H1058L1018 377H931',
  'M1280 531H1193L1115 453H1015L963 505H804L771 538H650', 'M1231 570L1175 514H1070L1029 555H932',
  'M474 572V531L545 460H636L703 393H760', 'M629 572V539L702 466H760L804 422H876',
  'M615 263H689L721 295H856', 'M815 0V38H840L883 81H1053L1134 0',
]
const nodes = [[76,134],[169,149],[248,219],[223,467],[395,191],[594,101],[739,101],[954,122],[1088,87],[1148,126],[1117,273],[1170,300],[1089,352],[1188,473],[1058,417],[963,505],[804,505],[702,466],[545,460],[689,263],[883,81],[170,500]]

function CircuitField() {
  return <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_73%_42%,#102c5c_0%,#0c1830_34%,#080d18_72%)]" />
    <div className="absolute inset-0 bg-[linear-gradient(#4376bc13_1px,transparent_1px),linear-gradient(90deg,#4376bc13_1px,transparent_1px)] bg-[size:37px_37px] [mask-image:linear-gradient(to_right,transparent,#000_42%)]" />
    <svg viewBox="0 0 1280 572" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full opacity-70 [mask-image:linear-gradient(to_right,#0003,#0002_37%,#000_64%)]">
      {circuits.map((d, i) => <g key={d} fill="none"><path d={d} stroke="#3068ae" strokeWidth="1" opacity=".52"/><path d={d} stroke={i % 3 === 0 ? '#61defe' : '#408bff'} strokeWidth="1.5" strokeDasharray="9 490" className="motion-safe:animate-[signal_11s_linear_infinite]" style={{ animationDelay: `${-i * 1.37}s` }}/></g>)}
      {nodes.map(([x,y],i) => <g key={i}><circle cx={x} cy={y} r="5" fill="#2979ff" opacity=".25" className="motion-safe:animate-[glimmer_4s_ease-in-out_infinite]" style={{ animationDelay: `${i * -.37}s` }}/><circle cx={x} cy={y} r="2" fill={i % 2 ? '#4bdcff' : '#639bff'}/></g>)}
      {Array.from({ length: 35 }, (_, i) => <circle key={i} cx={480 + (i * 127 % 790)} cy={18 + (i * 73 % 540)} r={i % 4 === 0 ? 1.6 : .75} fill="#59c8ff" className="motion-safe:animate-[dust_8s_ease-in-out_infinite]" style={{ animationDelay: `${i * -.73}s` }}/>)}
    </svg>
    <div className="absolute inset-0 bg-gradient-to-t from-[#080d18] via-transparent to-[#080d18]/35"/>
    {[
      ['left-[54%] top-[13%]', 'public class Developer {'],
      ['right-[5%] top-[21%]', '01001 10110'],
      ['right-[6%] bottom-[23%]', 'return solution;'],
      ['left-[52%] bottom-[15%]', 'const future = build();'],
      ['right-[16%] bottom-[8%]', '01101 00101 10010'],
    ].map(([pos, code], i) => <span key={code} className={`absolute hidden font-mono text-xs text-[#6aa8e4]/50 motion-safe:animate-[float_7s_ease-in-out_infinite] md:block ${pos}`} style={{ animationDelay: `${i * -1.1}s` }}>{code}</span>)}
  </div>
}

function Photo() {
  const [failed, setFailed] = useState(false)
  const showPhoto = profile.photo && !failed
  return <div className="relative isolate mx-auto w-full max-w-[410px] py-8 sm:py-12 lg:-translate-y-2">
    <div aria-hidden="true" className="absolute -inset-4 -z-10 bg-[radial-gradient(ellipse_at_center,#2279ff3d,transparent_65%)]"/>
    <div className="relative mx-auto aspect-square w-[85%] max-w-[340px]">
      <svg aria-hidden="true" className="absolute -inset-[8%] h-[116%] w-[116%] origin-center motion-safe:animate-[orbit_50s_linear_infinite]" viewBox="0 0 400 400" fill="none">
        <circle cx="200" cy="200" r="191" stroke="#3162a4" strokeDasharray="2 7"/>
        <circle cx="200" cy="200" r="181" stroke="#224b88"/>
        <path d="M200 9a191 191 0 0 1 133 54M200 391a191 191 0 0 1-135-56" stroke="#3a8cff" strokeWidth="2"/>
        <path d="M391 200a191 191 0 0 1-26 96M9 200a191 191 0 0 1 26-96" stroke="#43dfff" strokeWidth="2"/>
        <circle cx="333" cy="63" r="4" fill="#54dfff"/><circle cx="65" cy="335" r="4" fill="#54dfff"/>
      </svg>
      <div className="absolute inset-0 overflow-hidden rounded-full border border-[#387ae0] bg-[radial-gradient(circle_at_50%_37%,#182d4d,#0b162a_68%)] shadow-[0_0_52px_#2979ff30,inset_0_0_35px_#2979ff20]">
        {showPhoto ? <img className="h-full w-full object-cover" src={profile.photo} alt={`Portrait of ${profile.name}`} onError={() => setFailed(true)} /> :
          <>
            <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(#4376bc18_1px,transparent_1px),linear-gradient(90deg,#4376bc18_1px,transparent_1px)] bg-[size:22px_22px]" />
            <svg aria-hidden="true" viewBox="0 0 280 280" className="absolute inset-0 h-full w-full">
              <defs><linearGradient id="silhouette" x2="0" y2="1"><stop stopColor="#2b476b"/><stop offset="1" stopColor="#142843"/></linearGradient></defs>
              <circle cx="140" cy="131" r="84" fill="none" stroke="#2d4e76" strokeDasharray="3 6"/>
              <circle cx="140" cy="131" r="65" fill="none" stroke="#2b476b"/>
              <path d="M140 63v137M70 131h140" stroke="#2d4e76" opacity=".6"/>
              <circle cx="140" cy="107" r="33" fill="url(#silhouette)" stroke="#4b6c95"/>
              <path d="M77 193v-8c0-25 28-45 63-45s63 20 63 45v8Z" fill="url(#silhouette)" stroke="#4b6c95"/>
            </svg>
            <span className="absolute inset-x-0 bottom-[16%] text-center font-mono text-xs font-semibold tracking-[.22em] text-[#c2d5ef]">YOUR PHOTO HERE</span>
          </>}
      </div>
      <span aria-hidden="true" className="absolute -left-[9%] top-[24%] rounded-lg border border-[#315b91] bg-[#101e36] p-2.5 text-[#7ab2ff] shadow-[0_0_22px_#2979ff44] motion-safe:animate-[float_6s_ease-in-out_infinite]"><Icon name="code" size={23}/></span>
      <span aria-hidden="true" className="absolute -right-[4%] bottom-[10%] rounded-lg border border-[#27657d] bg-[#102238] p-2.5 text-[#62e5ff] shadow-[0_0_22px_#00d4ff30] motion-safe:animate-[float_7s_ease-in-out_infinite_-2s]"><Icon name="terminal" size={23}/></span>
    </div>
  </div>
}

function Logo() {
  return <a href={href()} className="inline-flex min-h-11 shrink-0 items-center gap-2.5 font-display text-xl font-bold text-white" aria-label={`${profile.name} home`}><span className="grid size-9 place-items-center rounded-lg border border-[#3064b0] bg-[#112748] text-[#7db6ff]"><Icon name="code" size={19}/></span>{profile.initials}<span className="-ml-2.5 text-[#5fa0ff]">.</span></a>
}

function Header({ page }: { page: string }) {
  const [open, setOpen] = useState(false)
  const menuRef = useRef<HTMLButtonElement>(null)
  return <header className="sticky top-0 z-30 border-b border-[#1e2e46] bg-[#080d18]/95 backdrop-blur-xl">
    <div className={`${wrap} flex h-[72px] items-center justify-between gap-4`}>
      <Logo/>
      <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex xl:gap-8">
        {nav.map(({ id, label }) => <a key={id} href={href(id)} aria-current={page === id ? 'page' : undefined} className={`relative inline-flex min-h-11 items-center whitespace-nowrap text-sm font-medium transition hover:text-white ${page === id ? 'text-[#83b8ff] after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:rounded-full after:bg-[#438eff]' : 'text-muted'}`}>{label}</a>)}
      </nav>
      <a href={href('contact')} className={`${secondary} hidden min-h-11 border-[#3263a6] bg-[#11203a] px-4 text-[#a7cbff] lg:inline-flex`}>Let’s Connect <Icon name="arrow" size={16}/></a>
      <button ref={menuRef} type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-nav" className={`${secondary} px-3 lg:hidden`} onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'menu'}/></button>
    </div>
    <nav id="mobile-nav" hidden={!open} aria-label="Mobile navigation" className="border-t border-[#203049] px-6 py-3 lg:hidden" onKeyDown={e => { if (e.key === 'Escape') { setOpen(false); menuRef.current?.focus() } }}>
      {nav.map(({ id, label }) => <a key={id} className={`flex min-h-11 items-center text-sm ${page === id ? 'text-[#9ac5ff]' : 'text-muted'}`} aria-current={page === id ? 'page' : undefined} href={href(id)} onClick={() => { setOpen(false); if (page === id) menuRef.current?.focus() }}>{label}</a>)}
      <a href={href('contact')} className={`${secondary} mt-2`} onClick={() => { setOpen(false); if (page === 'contact') menuRef.current?.focus() }}>Let’s Connect <Icon name="arrow" size={16}/></a>
    </nav>
  </header>
}

function Label({ children }: { children: ReactNode }) {
  return <div className="flex items-center gap-3 font-mono text-sm font-medium tracking-[.11em] text-[#8dbdff]"><span aria-hidden="true" className="h-px w-6 bg-[#4b9aff]"/>{children}</div>
}

function SectionHeading({ label, title, description }: { label: string; title: string; description?: string }) {
  return <div><Label>{label}</Label><h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-[40px]">{title}</h2>{description && <p className="mt-3 max-w-[58ch] text-base leading-7 text-muted">{description}</p>}</div>
}

function Hero() {
  return <section className="relative isolate overflow-hidden border-b border-[#1d2a41]">
    <CircuitField/>
    <div className={`${wrap} relative grid items-center gap-6 pt-14 sm:pt-18 lg:min-h-[584px] lg:grid-cols-[1.27fr_1fr] lg:gap-8 lg:py-[74px]`}>
      <div>
        <div className="inline-flex items-center gap-2.5 rounded-full border border-[#28497d] bg-[#0e1d35] px-3.5 py-2 font-mono text-xs font-semibold tracking-[.12em] text-[#a6ccff]"><span className="size-1.5 rounded-full bg-[#56dfff] shadow-[0_0_10px_#00d4ff] motion-safe:animate-[glimmer_4s_infinite]"/> DEVELOPER PORTFOLIO</div>
        <h1 className="mt-6 font-display text-[clamp(2.15rem,6.2vw,3.9rem)] leading-[1.04] font-bold tracking-[-.062em] text-white lg:text-[clamp(2.5rem,4.35vw,4.05rem)]">
          <span className="block">SOFTWARE DEVELOPER.</span>{' '}<span className="block">PROBLEM SOLVER.</span>{' '}<span className="block bg-gradient-to-r from-[#5294ff] via-[#55baff] to-[#55e1ff] bg-clip-text text-transparent">DIGITAL CREATOR.</span>
        </h1>
        <p className="mt-6 max-w-[49ch] text-base leading-7 text-[#b7c5db] sm:text-[17px]">I build software solutions and digital experiences through Java, C++, and modern web technologies. Explore my skills, projects and technical journey.</p>
        <div className="mt-8 flex flex-wrap gap-3"><a href="#/featured" className={primary}>Explore My Projects <Icon name="arrow" size={18}/></a><a href={href('contact')} className={secondary}><Icon name="mail" size={17}/> Get In Touch</a></div>
      </div>
      <Photo/>
    </div>
  </section>
}

function SkillsGrid() {
  return <div className="grid gap-5 md:grid-cols-3">{skills.map((skill, i) => <article key={skill.id} className={`${panel} group relative flex flex-col p-6 transition hover:-translate-y-1 hover:border-[#4c79b8] motion-reduce:hover:translate-y-0`}>
    <div className="flex items-start justify-between"><span className="grid size-12 place-items-center rounded-lg border border-[#2b4770] bg-[#132641]" style={{ color: skill.color }}><Icon name={skill.icon} size={24}/></span><span aria-hidden="true" className="font-mono text-xs tracking-widest text-[#8296b2]">0{i + 1}</span></div>
    <h3 className="mt-5 font-display text-xl font-bold">{skill.name}</h3><p className="mt-2 flex-1 text-sm leading-6 text-muted">{skill.description}</p>
    <a className={`${textLink} mt-3 self-start`} href={href(skill.id)}>Explore {skill.short} <Icon name="arrow" size={16}/></a>
  </article>)}</div>
}

function Preview({ project }: { project: Project }) {
  const [failed, setFailed] = useState(false)
  const skill = skills.find(item => item.id === project.category)!
  return <div className="relative isolate aspect-[16/9] overflow-hidden border-b border-[#203049] bg-[#0b1426]">
    {project.image && !failed ? <img src={project.image} alt={`${project.title} preview`} className="h-full w-full object-cover" loading="lazy" decoding="async" onError={() => setFailed(true)}/> :
      <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(ellipse_at_center,#19355a,transparent_75%),linear-gradient(#4376bc18_1px,transparent_1px),linear-gradient(90deg,#4376bc18_1px,transparent_1px)] bg-[size:auto,23px_23px,23px_23px]">
        <div className="w-[62%] max-w-[340px] rounded-lg border border-[#375c87] bg-[#101d33] shadow-[0_10px_28px_#03091580]">
          <div className="flex gap-1.5 border-b border-[#2a466a] px-3 py-2" aria-hidden="true"><i className="size-1.5 rounded-full bg-[#698ebd]"/><i className="size-1.5 rounded-full bg-[#4e75a4]"/><i className="size-1.5 rounded-full bg-[#3b5a83]"/></div>
          <div className="flex flex-col items-center gap-2 py-4 font-mono text-xs font-medium tracking-wider text-[#b9cce8] sm:py-5"><span style={{ color: skill.color }}><Icon name={skill.icon} size={25}/></span> PREVIEW PLACEHOLDER</div>
        </div>
      </div>}
  </div>
}

type Notice = (label: string) => void
function External({ url, label, icon, notice, className = textLink }: { url?: string; label: string; icon: string; notice: Notice; className?: string }) {
  return url
    ? <a className={className} href={url} target={url.startsWith('mailto:') ? undefined : '_blank'} rel="noopener noreferrer"><Icon name={icon} size={17}/>{label}</a>
    : <button className={`${className} cursor-pointer`} type="button" onClick={() => notice(label)}><Icon name={icon} size={17}/>{label}</button>
}

function ProjectGrid({ items, notice, layout = 'grid' }: { items: Project[]; notice: Notice; layout?: 'grid' | 'wide' }) {
  if (!items.length) return <p className={`${panel} p-6 text-muted`}>No projects have been added to this section yet.</p>
  return <div className={layout === 'wide' ? 'grid gap-6' : 'grid gap-5 md:grid-cols-2 xl:grid-cols-3'}>
    {items.map(project => <article key={`${project.category}-${project.title}`} className={`${panel} overflow-hidden ${layout === 'wide' ? 'grid items-center lg:grid-cols-[1.35fr_1fr]' : 'flex flex-col'}`}>
      <Preview project={project}/>
      <div className="flex flex-1 flex-col p-6">
        {project.sample && <div className="mb-2 self-start rounded border border-[#304563] bg-[#132641] px-2 py-1 font-mono text-xs tracking-wide text-[#b4cff3]">PROJECT PLACEHOLDER</div>}
        <h3 className="font-display text-xl font-bold">{project.title}</h3><p className="mt-2 flex-1 text-sm leading-6 text-muted">{project.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">{project.tags.map(tag => <span key={tag} className="rounded border border-[#2c4364] bg-[#11213a] px-2.5 py-1 text-xs font-medium text-[#bed6f8]">{tag}</span>)}</div>
        <div className="mt-3 flex flex-wrap gap-x-5">{project.category === 'web' && <External url={project.live} label="Live Website" icon="external" notice={notice}/>}<External url={project.github} label={project.category === 'web' ? 'View Source Code' : 'View on GitHub'} icon="github" notice={notice}/></div>
      </div>
    </article>)}
  </div>
}

function Home({ notice }: { notice: Notice }) {
  return <>
    <Hero/>
    <section className="border-b border-[#1d2a41] bg-[#0c1321]">
      <div className={`${wrap} grid items-center gap-5 py-11 md:grid-cols-[.72fr_1.28fr] md:gap-10 md:py-13`}>
        <div className="flex items-center gap-4"><span className="grid size-[52px] shrink-0 place-items-center rounded-xl border border-[#2a4771] bg-[#122440] text-[#8dbdff]"><Icon name="user" size={24}/></span><SectionHeading label="01 / INTRODUCTION" title="About Me"/></div>
        <p className="max-w-[67ch] text-base leading-7 text-muted">{profile.bio}</p>
      </div>
    </section>
    <section className={`${wrap} py-16 sm:py-20`}><SectionHeading label="02 / EXPERTISE" title="Skills & Specializations" description="Three areas of focus, from application logic to the interfaces people use."/><div className="mt-8"><SkillsGrid/></div></section>
    <section id="featured" tabIndex={-1} className="scroll-mt-24 border-y border-[#1d2a41] bg-[#0c1321]">
      <div className={`${wrap} py-16 sm:py-20`}><div className="mb-8 flex flex-wrap items-end justify-between gap-5"><SectionHeading label="03 / PORTFOLIO" title="Featured Projects" description="Preview how your Java, C++, and web projects will be presented."/><a href={href('projects')} className={secondary}>View All Projects <Icon name="arrow" size={17}/></a></div><ProjectGrid items={projects.filter(project => project.featured)} notice={notice}/></div>
    </section>
  </>
}

function PageHero({ label, title, description }: { label: string; title: string; description: string }) {
  return <section className="relative isolate overflow-hidden border-b border-[#1d2a41]"><CircuitField/><div className={`${wrap} relative py-16 sm:py-24`}><Label>{label}</Label><h1 className="mt-5 max-w-4xl font-display text-4xl leading-tight font-bold tracking-[-.05em] sm:text-6xl">{title}</h1><p className="mt-5 max-w-[60ch] text-base leading-7 text-[#bfcee4] sm:text-lg">{description}</p></div></section>
}

function SkillPage({ skill, notice }: { skill: Skill; notice: Notice }) {
  return <><PageHero label={`SPECIALIZATION / ${skill.short.toUpperCase()}`} title={skill.name} description={skill.intro}/>
    <section className={`${wrap} py-12`}><SectionHeading label="01 / TOOLKIT" title="Core Skills"/><div className="mt-6 flex flex-wrap gap-3">{skill.tools.map(tool => <span key={tool} className={`${panel} inline-flex items-center gap-2.5 px-4 py-3 text-sm text-[#d4e3f9]`}><span style={{ color: skill.color }}><Icon name={skill.icon} size={16}/></span>{tool}</span>)}</div></section>
    <section className={`${wrap} pb-18`}><SectionHeading label="02 / PORTFOLIO" title={`${skill.short} Projects`}/><div className="mt-7"><ProjectGrid key={skill.id} items={projects.filter(project => project.category === skill.id)} notice={notice} layout={skill.id === 'web' ? 'wide' : 'grid'}/></div></section>
  </>
}

function Archive({ notice }: { notice: Notice }) {
  const [category, setCategory] = useState('all')
  const items = projects.filter(project => category === 'all' || project.category === category)
  return <><PageHero label="PORTFOLIO / INDEX" title="All Projects" description="Browse the portfolio by specialization."/>
    <section className={`${wrap} py-12 sm:py-16`} aria-label="Project listing"><div className="mb-7 flex flex-wrap gap-2" role="group" aria-label="Filter by specialization">{[{ id: 'all', short: 'All projects' }, ...skills].map(item => <button type="button" key={item.id} aria-pressed={category === item.id} onClick={() => setCategory(item.id)} className={`${secondary} cursor-pointer aria-pressed:border-[#629aff] aria-pressed:bg-[#19365c]`}>{item.short}</button>)}</div><p className="mb-5 text-sm text-muted" role="status">{items.length} {items.length === 1 ? 'project' : 'projects'}</p><ProjectGrid items={items} notice={notice}/></section>
  </>
}

const directContacts = [
  { label: 'Email', icon: 'mail', value: profile.email, url: `mailto:${profile.email}` },
  { label: 'WhatsApp', icon: 'chat', value: profile.whatsapp, url: `https://wa.me/${profile.whatsappInternational}` },
  { label: 'Personal phone', icon: 'phone', value: profile.phone, url: `tel:${profile.phone}` },
  { label: 'LinkedIn', icon: 'linkedin', value: 'View LinkedIn profile', url: profile.linkedin },
].filter(item => item.value && item.url && (item.label !== 'WhatsApp' || profile.whatsappInternational))

const additionalContacts = [
  { label: 'GitHub', icon: 'github', url: profile.github },
  ...profile.social.map(item => ({ ...item, icon: 'external' })),
]

function ContactDetails({ notice }: { notice: Notice }) {
  return <section aria-label="Contact details" className="min-w-0">
    <SectionHeading label="01 / DIRECT CONTACT" title="Contact Details"/>
    <ul className="mt-5 grid gap-3">
      {directContacts.map(({ label, icon, url, value }) => <li key={label}>
        <a href={url} target={url.startsWith('https://') ? '_blank' : undefined} rel="noopener noreferrer" className={`${panel} group flex min-h-18 items-center gap-3 p-3 transition hover:border-[#559aff] hover:bg-[#132641] sm:p-4`}>
          <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-[#2b4770] bg-[#132641] text-[#8dbdff]"><Icon name={icon} size={19}/></span>
          <span className="min-w-0 flex-1"><span className="block text-sm font-semibold text-white">{label}</span><span className="mt-1 block text-sm break-words text-muted">{value}</span></span>
          <span className="text-[#8dbdff]"><Icon name={url.startsWith('https://') ? 'external' : 'arrow'} size={17}/></span>
        </a>
      </li>)}
    </ul>
    <div className="mt-3 flex flex-wrap gap-x-4">{additionalContacts.map(item => <External key={item.label} {...item} notice={notice}/>)}</div>
  </section>
}

function Contact({ notice }: { notice: Notice }) {
  const [draft, setDraft] = useState('')
  const [feedback, setFeedback] = useState('')
  const control = 'w-full rounded-lg border border-[#324563] bg-[#0b1424] px-3.5 py-3 text-sm text-white placeholder:text-[#9baeca] focus:border-[#6aa2ff]'
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const values = ['name', 'email', 'subject', 'message'].map(key => String(data.get(key) || '').trim())
    if (values.some(value => !value)) { setFeedback('Please complete all four fields before preparing your draft.'); setDraft(''); return }
    const [name, email, subject, message] = values
    const body = `From: ${name} (${email})\n\n${message}`
    setDraft(`Subject: ${subject}\n${body}`)
    if (profile.email) {
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      setFeedback('Draft prepared. If your mail app opened, review and send it there. Nothing has been sent by this site.')
    } else setFeedback('Draft prepared. No recipient email is configured, but you can copy your message below. Nothing has been sent.')
  }
  return <><PageHero label="CONTACT / SAY HELLO" title="Let’s Connect" description="Get in touch about a project, a collaboration, or a conversation about software."/>
    <div className={`${wrap} grid gap-8 py-12 md:grid-cols-[.75fr_1.25fr] sm:py-16`}>
      <ContactDetails notice={notice}/>
      <section className={`${panel} p-5 sm:p-8`}><SectionHeading label="02 / MESSAGE" title="Write a Message"/><p className="mt-3 text-sm leading-6 text-muted">This form prepares an email draft. It does not send or store messages.</p>
        <form onSubmit={submit} onChange={() => { if (draft || feedback) { setDraft(''); setFeedback('') } }} className="mt-6 grid gap-4">
          <div className="grid gap-4 sm:grid-cols-2">{[{ name: 'name', label: 'Name', auto: 'name' }, { name: 'email', label: 'Email', auto: 'email' }].map(item => <label key={item.name} className="grid gap-2 text-sm font-medium">{item.label}<input name={item.name} type={item.name === 'email' ? 'email' : 'text'} autoComplete={item.auto} required maxLength={160} className={control}/></label>)}</div>
          <label className="grid gap-2 text-sm font-medium">Subject<input name="subject" required maxLength={160} className={control}/></label>
          <label className="grid gap-2 text-sm font-medium">Message<textarea name="message" required maxLength={3000} rows={5} className={`${control} resize-y`}/></label>
          <button type="submit" className={`${primary} cursor-pointer justify-self-start`}>Prepare Email Draft <Icon name="arrow" size={17}/></button>
        </form>
        <div role="status">{feedback && <p className="mt-4 text-sm leading-6 text-[#b9dcff]">{feedback}</p>}</div>
        {draft && <div className="mt-3"><label className="grid gap-2 text-sm">Email draft<textarea readOnly rows={4} value={draft} className={control}/></label><button type="button" className={`${textLink} cursor-pointer`} onClick={async () => { try { await navigator.clipboard.writeText(draft); setFeedback('Draft copied. Nothing has been sent.') } catch { setFeedback('Clipboard unavailable. Select and copy the draft text manually.') } }}>Copy draft</button></div>}
      </section>
    </div>
  </>
}

function Footer({ notice }: { notice: Notice }) {
  return <footer className="border-t border-[#1d2a41] bg-[#090f1b]"><div className={wrap}>
    <div className="grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_.7fr]">
      <div><Logo/><div className="mt-2 font-display text-lg font-bold">{profile.name}</div><p className="mt-2 max-w-[30ch] text-sm leading-6 text-muted">Software developer focused on Java, C++, and modern web experiences.</p></div>
      <nav aria-label="Footer navigation"><h2 className="font-display text-lg font-bold">Navigation</h2><div className="mt-2 grid grid-cols-2 gap-x-3 sm:max-w-[330px]">{nav.map(item => <a className="flex min-h-11 items-center text-sm text-muted hover:text-white" key={item.id} href={href(item.id)}>{item.label}</a>)}<a className="flex min-h-11 items-center text-sm text-muted hover:text-white" href={href('projects')}>All Projects</a></div></nav>
      <div><h2 className="font-display text-lg font-bold">Connect</h2><div className="mt-2 flex flex-wrap gap-x-4">{[...directContacts.filter(item => item.label === 'Email' || item.label === 'LinkedIn'), ...additionalContacts].map(item => <External key={item.label} {...item} notice={notice}/>)}</div></div>
    </div>
    <div className="border-t border-[#1d2a41] py-5 text-sm text-muted">© {new Date().getFullYear()} {profile.name}. All rights reserved.</div>
  </div></footer>
}

function route() {
  const id = window.location.hash.replace(/^#\/?/, '').replace(/\/$/, '')
  return id === 'featured' || id === 'projects' || nav.some(item => item.id === id) ? id : ''
}

export default function App() {
  const [location, setLocation] = useState(route)
  const [missing, setMissing] = useState('')
  const dialog = useRef<HTMLDialogElement>(null)
  const main = useRef<HTMLElement>(null)
  const page = location === 'featured' ? '' : location
  const skill = skills.find(item => item.id === page)
  useEffect(() => {
    const update = () => {
      const next = route()
      setLocation(next)
      requestAnimationFrame(() => {
        const featured = next === 'featured' && document.getElementById('featured')
        if (featured) { featured.focus({ preventScroll: true }); featured.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }) }
        else { window.scrollTo(0, 0); main.current?.focus({ preventScroll: true }) }
      })
    }
    window.addEventListener('hashchange', update)
    if (route() === 'featured') update()
    return () => window.removeEventListener('hashchange', update)
  }, [])
  useEffect(() => {
    const title = skill?.name || (page === 'contact' ? 'Contact' : page === 'projects' ? 'All Projects' : 'Software Developer Portfolio')
    document.title = `${title} | ${profile.name}`
    document.querySelector('meta[name="description"]')?.setAttribute('content', skill?.intro || `${profile.name} — software developer portfolio covering Java, C++, and modern web design and development.`)
  }, [page, skill])
  function notice(label: string) { setMissing(label); dialog.current?.showModal() }
  return <>
    <a href="#main-content" onClick={e => { e.preventDefault(); main.current?.focus(); main.current?.scrollIntoView() }} className={`${primary} fixed top-2 left-2 z-50 -translate-y-[150%] focus:translate-y-0`}>Skip to content</a>
    <Header key={page} page={page}/>
    <main ref={main} id="main-content" tabIndex={-1} className="scroll-mt-[72px] focus:outline-none">{skill ? <SkillPage skill={skill} notice={notice}/> : page === 'contact' ? <Contact notice={notice}/> : page === 'projects' ? <Archive notice={notice}/> : <Home notice={notice}/>}</main>
    <Footer notice={notice}/>
    <dialog ref={dialog} aria-labelledby="link-dialog-title" className={`${panel} fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-md p-6 text-white backdrop:bg-[#030711]/80`} onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}>
      <h2 id="link-dialog-title" className="font-display text-2xl font-bold">Link not configured</h2><p className="mt-3 text-sm leading-6 text-muted">“{missing}” is an editable placeholder. Add the corresponding URL or email address in <code className="text-[#b9dcff]">src/portfolio.ts</code> to enable this link.</p>
      <form method="dialog" className="mt-5"><button autoFocus className={`${secondary} cursor-pointer`}>Close</button></form>
    </dialog>
  </>
}
