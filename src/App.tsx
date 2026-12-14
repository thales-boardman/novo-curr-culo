import { useEffect, useRef, useState } from 'react'
import './App.css'

type Language = 'pt' | 'en'

const copy = {
  pt: {
    navResume: 'Currículo',
    navProjects: 'Projetos',
    navContact: 'Contato',
    contrast: 'Contraste',
    print: 'Exportar PDF',
    role: 'DESENVOLVEDOR WEB | FULL STACK JÚNIOR',
    available: 'Disponível para início imediato',
    profileTitle: 'Perfil profissional',
    profile: 'Sou Thales Alves Boardman, Desenvolvedor Web Júnior com experiência prática no setor público, atuando no desenvolvimento e manutenção de sites institucionais utilizando WordPress e Drupal.',
    profile2: 'Contribuí para a criação de formulários internos e externos, landing pages, automação de coleta de notícias, coleta e classificação de e-mails e padronização de assinaturas. Possuo experiência com CodeIgniter 4, HTML, CSS, JavaScript, Git, Python e edição básica de imagens.',
    profile3: 'Sou focado em soluções funcionais, organizadas, responsivas e acessíveis. Busco integrar uma equipe de tecnologia, contribuir com meus conhecimentos e continuar evoluindo como Desenvolvedor Web.',
    experienceTitle: 'Experiência',
    company: 'Prefeitura de Novo Hamburgo',
    position: 'Estagiário de TI / Desenvolvedor Web',
    period: '2024 — 2026',
    experience: [
      'Desenvolvimento e manutenção de sites WordPress e Drupal.',
      'Criação de formulários internos e externos para diversos setores.',
      'Desenvolvimento da nova intranet institucional com CodeIgniter 4.',
      'Criação e padronização de assinaturas de e-mail.',
      'Ajustes e criação de páginas no portal Mixmob.',
      'Melhorias de layout, estrutura, acessibilidade e responsividade.',
      'Suporte técnico e manutenção de conteúdo institucional.',
      'Criação de landing pages e páginas informativas.',
      'Automação com Python para coleta de notícias e classificação de e-mails.',
    ],
    educationTitle: 'Formação',
    education: [
      ['Superior de Tecnologia em Desenvolvimento Web', 'Anhanguera • Concluído em julho de 2026'],
      ['TQI Fullstack Developer — DIO', '125 horas • Concluído em 03/09/2026'],
      ['Ensino Médio', 'Concluído'],
    ],
    skillsTitle: 'Habilidades técnicas',
    skills: ['HTML / CSS', 'JavaScript', 'WordPress', 'Drupal', 'CodeIgniter 4', 'PHP básico', 'Python', 'Git / GitHub', 'VS Code', 'Landing pages', 'Editor de imagens', 'Editor de vídeos'],
    softTitle: 'Competências',
    soft: ['Organização', 'Trabalho em equipe', 'Resolução de problemas', 'Aprendizado rápido', 'Resiliência', 'Comunicação direta'],
    languagesTitle: 'Idiomas',
    languages: ['Português — nativo', 'Inglês'],
    certificatesTitle: 'Certificados',
    certificates: ['Superior de Tecnologia em Desenvolvimento Web', 'Web Designer', 'Editor de Imagens', 'Editor de Vídeos', 'Adobe Dreamweaver', 'Jornada Python', 'CodeIgniter 4 — Desenvolva Sites com Qualidade', 'Imersão em Inteligência Artificial', 'TQI Fullstack Developer — DIO'],
    projectsTitle: 'Projetos selecionados',
    projects: [
      ['Nova Intranet', 'Prefeitura de Novo Hamburgo', 'Modelo inicial em CodeIgniter 4 com busca, login, upload, gerenciamento de ramais e recursos de acessibilidade.'],
      ['Marketplace de NFTs', 'Desafio técnico Jungle Gaming', 'Aplicação frontend responsiva em React e TypeScript, com catálogo, filtros, favoritos, carrinho, checkout simulado e testes E2E com Playwright.'],
      ['Automação de notícias e e-mails', 'Python / APIs', 'Coleta e classificação de notícias, análise por API e exportação para planilhas; coleta e organização de e-mails.'],
      ['Portal Mixmob e assinatura institucional', 'Prefeitura / WordPress', 'Ajustes de navegação, páginas institucionais e gerador de assinatura utilizado por servidores públicos.'],
    ],
  },
  en: {
    navResume: 'Resume',
    navProjects: 'Projects',
    navContact: 'Contact',
    contrast: 'Contrast',
    print: 'Export PDF',
    role: 'WEB DEVELOPER | JUNIOR FULL STACK',
    available: 'Available to start immediately',
    profileTitle: 'Professional profile',
    profile: 'I am Thales Alves Boardman, a Junior Web Developer with hands-on experience in the public sector, working on the development and maintenance of institutional websites using WordPress and Drupal.',
    profile2: 'I contributed to internal and external forms, landing pages, news collection automation, email collection and classification, and standardized email signatures. I have experience with CodeIgniter 4, HTML, CSS, JavaScript, Git, Python, and basic image editing.',
    profile3: 'I focus on functional, organized, responsive, and accessible solutions. I am looking to join a technology team, contribute my knowledge, and continue growing as a Web Developer.',
    experienceTitle: 'Experience',
    company: 'Novo Hamburgo City Hall',
    position: 'IT Intern / Web Developer',
    period: '2024 — 2026',
    experience: [
      'Development and maintenance of WordPress and Drupal websites.',
      'Creation of internal and external forms for multiple departments.',
      'Development of the institutional intranet using CodeIgniter 4.',
      'Creation and standardization of email signatures.',
      'Adjustments and page creation on the Mixmob portal.',
      'Layout, structure, accessibility, and responsiveness improvements.',
      'Technical support and institutional content maintenance.',
      'Development of landing pages and informational pages.',
      'Python automation for news collection and email classification.',
    ],
    educationTitle: 'Education',
    education: [
      ['Higher Technology Degree in Web Development', 'Anhanguera • Graduated July 2026'],
      ['TQI Fullstack Developer — DIO', '125 hours • Completed 09/03/2026'],
      ['High School Diploma', 'Completed'],
    ],
    skillsTitle: 'Technical skills',
    skills: ['HTML / CSS', 'JavaScript', 'WordPress', 'Drupal', 'CodeIgniter 4', 'Basic PHP', 'Python', 'Git / GitHub', 'VS Code', 'Landing pages', 'Image editing', 'Video editing'],
    softTitle: 'Core competencies',
    soft: ['Organization', 'Teamwork', 'Problem-solving', 'Fast learning', 'Resilience', 'Direct communication'],
    languagesTitle: 'Languages',
    languages: ['Portuguese — native', 'English'],
    certificatesTitle: 'Certificates',
    certificates: ['Higher Technology Degree in Web Development', 'Web Designer', 'Image Editor', 'Video Editor', 'Adobe Dreamweaver', 'Python Journey', 'CodeIgniter 4 — Quality Website Development', 'Artificial Intelligence in Practice', 'TQI Fullstack Developer — DIO'],
    projectsTitle: 'Selected projects',
    projects: [
      ['New Intranet', 'Novo Hamburgo City Hall', 'Initial CodeIgniter 4 model with search, login, uploads, extension management, and accessibility features.'],
      ['NFT Marketplace', 'Jungle Gaming technical challenge', 'Responsive React and TypeScript frontend with catalog, filters, favorites, cart, simulated checkout, and Playwright E2E tests.'],
      ['News and email automation', 'Python / APIs', 'News collection and classification, API analysis, spreadsheet export, and email organization.'],
      ['Mixmob portal and institutional signature', 'City Hall / WordPress', 'Navigation improvements, institutional pages, and a signature generator used by public employees.'],
    ],
  },
} as const

function ScrambleText({ text }: { text: string }) {
  const [display, setDisplay] = useState(text)

  useEffect(() => {
    const chars = '01アイウエオ░▒▓<>/\\'
    let frame = 0
    const interval = window.setInterval(() => {
      setDisplay(
        text.split('').map((char, index) =>
          char === ' ' ? ' ' : index < frame ? char : chars[Math.floor(Math.random() * chars.length)],
        ).join(''),
      )
      frame++
      if (frame > text.length) {
        setDisplay(text)
        window.clearInterval(interval)
      }
    }, 5)
    return () => window.clearInterval(interval)
  }, [text])

  return <>{display}</>
}

function MatrixRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const context = canvas.getContext('2d')
    if (!context) return
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
    const fontSize = 16
    const columns = Math.floor(canvas.width / fontSize)
    const drops = Array.from({ length: columns }, () => Math.random() * -50)
    const chars = 'アカサタナハマヤラワ01ZXY'
    const draw = () => {
      context.fillStyle = 'rgba(3, 8, 6, 0.09)'
      context.fillRect(0, 0, canvas.width, canvas.height)
      context.fillStyle = '#65ff9a'
      context.font = `${fontSize}px monospace`
      drops.forEach((drop, i) => {
        const char = chars[Math.floor(Math.random() * chars.length)]
        context.fillText(char, i * fontSize, drop * fontSize)
        if (drop * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0
        drops[i]++
      })
    }
    const interval = window.setInterval(draw, 45)
    return () => window.clearInterval(interval)
  }, [])

  return <canvas ref={canvasRef} className="matrix-rain" aria-hidden="true" />
}

function App() {
  const [language, setLanguage] = useState<Language>(() => (localStorage.getItem('resume-language') as Language) || 'pt')
  const [theme, setTheme] = useState<'dark' | 'light'>(() => (localStorage.getItem('resume-theme') as 'dark' | 'light') || 'dark')
  const [menuOpen, setMenuOpen] = useState(false)
  const [languageAnimating, setLanguageAnimating] = useState(false)
  const [fontSize, setFontSize] = useState<'small' | 'medium' | 'large'>(() =>
    (localStorage.getItem('resume-font-size') as 'small' | 'medium' | 'large') || 'medium',
  )
  const [fontMenuOpen, setFontMenuOpen] = useState(false)
  const t = copy[language]

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('resume-theme', theme)
  }, [theme])

  useEffect(() => {
    localStorage.setItem('resume-font-size', fontSize)
  }, [fontSize])

  function changeLanguage(next: Language) {
    if (next === language) return
    setLanguageAnimating(true)
    window.setTimeout(() => {
      setLanguage(next)
      localStorage.setItem('resume-language', next)
    }, 100)
    window.setTimeout(() => setLanguageAnimating(false), 650)
  }

  function scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <div className={`${languageAnimating ? 'app language-transition' : 'app'} font-${fontSize}`}>
      {languageAnimating && <MatrixRain />}
      <header className="topbar">
        <button className="brand" onClick={() => scrollTo('profile')} aria-label="Voltar ao início">
          <span>TB</span>
          <span className="status-dot" />
        </button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="Navegação principal">
          <button onClick={() => scrollTo('profile')}><ScrambleText text={t.navResume} /></button>
          <div className={fontMenuOpen ? 'font-dropdown font-dropdown-open' : 'font-dropdown'}>
            <button onClick={() => setFontMenuOpen(!fontMenuOpen)}>
              <ScrambleText text={language === 'pt' ? 'Tamanho da fonte ▼' : 'Font size ▼'} />
            </button>
            <div className="font-menu">
              <button className={fontSize === 'small' ? 'active' : ''} onClick={() => { setFontSize('small'); setFontMenuOpen(false) }}>
                {language === 'pt' ? 'Pequena' : 'Small'}
              </button>
              <button className={fontSize === 'medium' ? 'active' : ''} onClick={() => { setFontSize('medium'); setFontMenuOpen(false) }}>
                {language === 'pt' ? 'Média' : 'Medium'}
              </button>
              <button className={fontSize === 'large' ? 'active' : ''} onClick={() => { setFontSize('large'); setFontMenuOpen(false) }}>
                {language === 'pt' ? 'Grande' : 'Large'}
              </button>
            </div>
          </div>
        </nav>
        <div className="controls">
          <button className="theme-button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Alternar contraste">
            <span className="theme-icon">{theme === 'dark' ? '☀' : '◐'}</span>
            <span><ScrambleText text={t.contrast} /></span>
          </button>
          <div className="language-toggle" aria-label="Selecionar idioma">
            <button className={language === 'pt' ? 'active' : ''} onClick={() => changeLanguage('pt')}>PT</button>
            <button className={language === 'en' ? 'active' : ''} onClick={() => changeLanguage('en')}>EN</button>
          </div>
          <button className="print-button" onClick={() => window.print()} aria-label="Exportar currículo em PDF">
            <span>↓</span><span><ScrambleText text={t.print} /></span>
          </button>
          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen}>☰</button>
        </div>
      </header>

      <main className="resume">
        <aside className="sidebar" id="contact">
          <div className="profile-frame">
            <img src={`${import.meta.env.BASE_URL}profile.jpg`} alt="Retrato de Thales Alves Boardman" />
            <span className="scan-line" />
          </div>
          <div className="identity">
            <p className="availability"><span /> <ScrambleText text={t.available} /></p>
          </div>

          <section>
            <h2>01 / <ScrambleText text={language === 'pt' ? 'Contato' : 'Contact'} /></h2>
            <a href="mailto:thalesboardman@gmail.com">thalesboardman@gmail.com</a>
            <a href="tel:+5551993617426">+55 (51) 99361-7426</a>
            <a href="https://www.linkedin.com/in/thales-boardman-898284258/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href="https://github.com/thales-boardman" target="_blank" rel="noreferrer">GitHub ↗</a>
          </section>

          <section>
            <h2>02 / <ScrambleText text={t.skillsTitle} /></h2>
            <div className="skill-grid">
              {t.skills.map(skill => <span key={skill}>{skill}</span>)}
            </div>
          </section>

          <section>
            <h2>03 / <ScrambleText text={t.languagesTitle} /></h2>
            {t.languages.map(languageItem => <p className="side-line" key={languageItem}>{languageItem}</p>)}
          </section>

          <section className="certificates">
            <h2>04 / <ScrambleText text={t.certificatesTitle} /></h2>
            <ul>{t.certificates.map(certificate => <li key={certificate}>{certificate}</li>)}</ul>
          </section>
        </aside>

        <article className="content" id="profile">
          <header className="hero">
            <p className="eyebrow"><span>●</span> THALES.ALVE//PORTFOLIO</p>
            <h1>Thales Alves<br /><strong>Boardman</strong></h1>
            <p className="role"><ScrambleText text={t.role} /></p>
          </header>

          <section className="section profile-section">
            <div className="section-index">01</div>
            <div>
              <h2><ScrambleText text={t.profileTitle} /></h2>
              <p><ScrambleText text={t.profile} /></p>
              <p><ScrambleText text={t.profile2} /></p>
              <p><ScrambleText text={t.profile3} /></p>
            </div>
          </section>

          <section className="section experience-section">
            <div className="section-index">02</div>
            <div>
              <h2><ScrambleText text={t.experienceTitle} /></h2>
              <div className="experience-card">
                <div className="experience-head">
                  <div>
                    <h3><ScrambleText text={t.position} /></h3>
                    <p><ScrambleText text={t.company} /></p>
                  </div>
                  <time><ScrambleText text={t.period} /></time>
                </div>
                <ul className="experience-list">
                  {t.experience.map(item => <li key={item}><ScrambleText text={item} /></li>)}
                </ul>
              </div>
            </div>
          </section>

          <section className="section education-section">
            <div className="section-index">03</div>
            <div>
              <h2><ScrambleText text={t.educationTitle} /></h2>
              <div className="timeline">
                {t.education.map(([title, detail]) => (
                  <div className="timeline-item" key={title}>
                    <span />
                    <div><h3><ScrambleText text={title} /></h3><p><ScrambleText text={detail} /></p></div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="section soft-section">
            <div className="section-index">04</div>
            <div>
              <h2><ScrambleText text={t.softTitle} /></h2>
              <div className="soft-grid">
                {t.soft.map((item, index) => <span key={item}><b>{String(index + 1).padStart(2, '0')}</b>{item}</span>)}
              </div>
            </div>
          </section>

          <section className="section projects-section" id="projects">
            <div className="section-index">05</div>
            <div>
              <h2><ScrambleText text={t.projectsTitle} /></h2>
              <div className="project-grid">
                {t.projects.map(([title, type, description], index) => (
                  <article className="project-card" key={title}>
                    <div className="project-number">{String(index + 1).padStart(2, '0')}</div>
                    <p>{type}</p>
                    <h3><ScrambleText text={title} /></h3>
                    <span>{description}</span>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </article>
      </main>

      <footer>
        <span>THALES.ALVES_BOARDMAN</span>
        <span>© 2026</span>
      </footer>
    </div>
  )
}

export default App
