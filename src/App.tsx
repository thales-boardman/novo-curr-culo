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
      'Atendimento presencial e online ao público interno e externo, com orientação sobre o site da Prefeitura, acesso administrativo e Expresso/e-mail.',
      'Manutenção de computadores e periféricos.',
      'Acompanhamento e cuidado de crianças e adolescentes na BACI de Santo Afonso.',
    ],
    educationTitle: 'Formação',
    education: [
      ['Superior de Tecnologia em Desenvolvimento Web', 'Anhanguera • Concluído em julho de 2026'],
      ['TQI Fullstack Developer — DIO', '125 horas • Concluído em 03/09/2026'],
      ['Ensino Médio', 'Concluído'],
    ],
    skillsTitle: 'Habilidades técnicas',
    skills: ['HTML / CSS', 'JavaScript', 'TypeScript', 'React.js', 'WordPress', 'Drupal', 'CodeIgniter 4', 'PHP básico', 'Python', 'Git / GitHub', 'VS Code', 'Landing pages', 'Editor de imagens', 'Editor de vídeos'],
    softTitle: 'Competências',
    soft: ['Organização', 'Trabalho em equipe', 'Resolução de problemas', 'Aprendizado rápido', 'Resiliência', 'Comunicação direta'],
    languagesTitle: 'Idiomas',
    languages: ['Português — nativo', 'Inglês — intermediário'],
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
      'In-person and online support for internal and external users, guiding them through the City Hall website, administrator access, and Expresso/email.',
      'Computer and peripheral maintenance.',
      'Care and supervision of children and adolescents at BACI in Santo Afonso.',
    ],
    educationTitle: 'Education',
    education: [
      ['Higher Technology Degree in Web Development', 'Anhanguera • Graduated July 2026'],
      ['TQI Fullstack Developer — DIO', '125 hours • Completed 09/03/2026'],
      ['High School Diploma', 'Completed'],
    ],
    skillsTitle: 'Technical skills',
    skills: ['HTML / CSS', 'JavaScript', 'TypeScript', 'React.js', 'WordPress', 'Drupal', 'CodeIgniter 4', 'Basic PHP', 'Python', 'Git / GitHub', 'VS Code', 'Landing pages', 'Image editing', 'Video editing'],
    softTitle: 'Core competencies',
    soft: ['Organization', 'Teamwork', 'Problem-solving', 'Fast learning', 'Resilience', 'Direct communication'],
    languagesTitle: 'Languages',
    languages: ['Portuguese — native', 'English — intermediate'],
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

function ProjectsPage({ language, onResume }: { language: Language; onResume: () => void }) {
  const isPt = language === 'pt'
  const professional = isPt
    ? [
        ['Site Cusco', 'Drupal / CSS', 'Criação de páginas internas utilizando Drupal, CSS e layout institucional.', 'https://www.novohamburgo.rs.gov.br/cusco'],
        ['Formulários da Prefeitura', 'Desenvolvimento web', 'Desenvolvimento de 68 formulários personalizados para setores internos e externos da Prefeitura.', 'https://www.novohamburgo.rs.gov.br/cusco/cidadao'],
        ['Nova Intranet', 'CodeIgniter 4', 'Modelo inicial com footer responsivo, busca, login, upload, gerenciamento de ramais e recursos de acessibilidade.', 'https://www.youtube.com/watch?v=ZHB-f88vuvU'],
        ['Marketplace de NFTs', 'React / TypeScript', 'Desafio técnico com catálogo, busca, filtros, favoritos, carrinho, checkout simulado e testes Playwright.', 'https://github.com/thales-boardman/frontend-challenge-Jungle-Gaming'],
        ['GitHub / Automações', 'Python / APIs', 'Projetos, gerador de assinatura institucional e automação de notícias e e-mails por API e planilhas.', 'https://github.com/thales-boardman?tab=repositories'],
      ]
    : [
        ['Cusco Website', 'Drupal / CSS', 'Creation of internal pages using Drupal, CSS, and the institutional layout.', 'https://www.novohamburgo.rs.gov.br/cusco'],
        ['City Hall Forms', 'Web development', 'Development of 68 custom forms for internal departments and public-facing services.', 'https://www.novohamburgo.rs.gov.br/cusco/cidadao'],
        ['New Intranet', 'CodeIgniter 4', 'Initial model with responsive footer, search, login, uploads, extension management, and accessibility features.', 'https://www.youtube.com/watch?v=ZHB-f88vuvU'],
        ['NFT Marketplace', 'React / TypeScript', 'Technical challenge with catalog, search, filters, favorites, cart, simulated checkout, and Playwright tests.', 'https://github.com/thales-boardman/frontend-challenge-Jungle-Gaming'],
        ['GitHub / Automations', 'Python / APIs', 'Public repositories, institutional signature generator, and news and email automation through APIs and spreadsheets.', 'https://github.com/thales-boardman?tab=repositories'],
      ]

  const personal: Array<[string, string, string, string | null, (string | null)?]> = isPt
    ? [
        ['Currículo Profissional', 'React / TypeScript', 'Redesign responsivo do currículo com identidade visual inspirada em Matrix, temas personalizáveis, tradução PT/EN, página de projetos e impressão preparada para PDF.', null, 'https://github.com/thales-boardman/novo-curr-culo'],
        ['Landing Page Obra Fácil', 'HTML / CSS', 'Projeto do Instituto Evoluir com foco em boas práticas de HTML e CSS.', null, 'https://github.com/thales-boardman/obra-facil-landing-page'],
        ['Estoque de Produtos', 'Java / Spring Boot', 'API REST com cadastro, busca, listagem e exclusão, com testes JUnit e Mockito.', null, 'https://github.com/thales-boardman/Estoque-Produtos'],
        ['Sistema de Aprovação de Despesas', 'Java', 'Simulação do padrão Chain of Responsibility com limites de aprovação por responsável.', null, 'https://github.com/thales-boardman/Sistema-de-Aprovacao-de-Despesas'],
        ['Banco Java', 'Java / POO', 'Banco fictício desenvolvido em VS Code para praticar conceitos de orientação a objetos.', null, 'https://github.com/thales-boardman/Banco-Java'],
        ['Jogo da Memória', 'JavaScript', 'Jogo desenvolvido com VS Code utilizando ícones em vez de imagens.', null, 'https://github.com/thales-boardman/jogo-da-mem-ria'],
        ['Projeto História', 'React / Node.js / Express / PostgreSQL', 'Site pessoal sobre acontecimentos históricos. Desenvolvi uma aplicação full-stack com React, Node.js, Express e PostgreSQL, incluindo autenticação com senhas protegidas por scrypt, sessões e favoritos persistidos por usuário; validei o fluxo de cadastro, login e persistência de dados.', 'https://thales-boardman.github.io/Projeto-Historia/', 'https://github.com/thales-boardman/Projeto-Historia'],
        ['Estante de Livros', 'React / Node.js / Express / PostgreSQL', 'Aplicação full stack para catalogar livros lidos e publicar avaliações pessoais, com busca, filtros, ordenação, páginas individuais e painel administrativo.', 'https://thales-boardman.github.io/Estante_de_livros/', 'https://github.com/thales-boardman/Estante_de_livros'],
      ]
    : [
        ['Professional Resume', 'React / TypeScript', 'Responsive résumé redesign with a Matrix-inspired visual identity, customizable themes, PT/EN translation, a projects page, and PDF-ready printing.', null, 'https://github.com/thales-boardman/novo-curr-culo'],
        ['Obra Fácil Landing Page', 'HTML / CSS', 'Instituto Evoluir course project focused on HTML and CSS best practices.', null, 'https://github.com/thales-boardman/obra-facil-landing-page'],
        ['Product Inventory', 'Java / Spring Boot', 'REST API for registration, search, listing, and deletion, with JUnit and Mockito tests.', null, 'https://github.com/thales-boardman/Estoque-Produtos'],
        ['Expense Approval System', 'Java', 'Chain of Responsibility implementation with approval limits for each responsible role.', null, 'https://github.com/thales-boardman/Sistema-de-Aprovacao-de-Despesas'],
        ['Java Bank', 'Java / OOP', 'Fictional bank application developed in VS Code to practice object-oriented concepts.', null, 'https://github.com/thales-boardman/Banco-Java'],
        ['Memory Game', 'JavaScript', 'Game built in VS Code using icons instead of images.', null, 'https://github.com/thales-boardman/jogo-da-mem-ria'],
        ['History Project', 'React / Node.js / Express / PostgreSQL', 'Personal website about historical events. Built a full-stack application with React, Node.js, Express, and PostgreSQL, including authentication with scrypt-protected passwords, sessions, and user-specific persisted favorites; validated the sign-up, login, and data persistence flow.', 'https://thales-boardman.github.io/Projeto-Historia/', 'https://github.com/thales-boardman/Projeto-Historia'],
        ['Bookshelf', 'React / Node.js / Express / PostgreSQL', 'Full-stack application to catalog read books and publish personal reviews, with search, filters, sorting, individual pages, and an admin panel.', 'https://thales-boardman.github.io/Estante_de_livros/', 'https://github.com/thales-boardman/Estante_de_livros'],
      ]

  return (
    <main className="projects-page">
      <header className="projects-hero">
        <p className="eyebrow"><span>●</span> THALES.ALVE//PROJECTS</p>
        <h1>{isPt ? 'PROJETOS' : 'PROJECTS'}<strong>{isPt ? 'DESENVOLVIDOS' : 'DEVELOPED'}</strong></h1>
        <p>{isPt ? 'Experiência profissional e projetos pessoais selecionados.' : 'Selected professional experience and personal projects.'}</p>
      </header>

      <section className="projects-section-page">
        <div className="projects-heading">
          <span>01</span>
          <h2>{isPt ? 'Projetos profissionais' : 'Professional projects'}</h2>
        </div>
        <div className="project-grid-page">
          {professional.map(([title, type, description, link], index) => (
            <article className="project-card-page" key={title}>
              <span className="project-number">{String(index + 1).padStart(2, '0')}</span>
              <p>{type}</p>
              <h3><ScrambleText text={title} /></h3>
              <span className="project-description">{description}</span>
              <a href={link} target="_blank" rel="noreferrer">{isPt ? 'Ver projeto' : 'View project'} ↗</a>
            </article>
          ))}
        </div>
      </section>

      <section className="projects-section-page">
        <div className="projects-heading">
          <span>02</span>
          <h2>{isPt ? 'Projetos pessoais' : 'Personal projects'}</h2>
        </div>
        <div className="project-grid-page personal-grid">
          {personal.map(([title, type, description, link, repositoryLink], index) => (
            <article className="project-card-page" key={title}>
              <span className="project-number">{String(index + 1).padStart(2, '0')}</span>
              <p>{type}</p>
              <h3><ScrambleText text={title} /></h3>
              <span className="project-description">{description}</span>
              {link && <a href={link} target="_blank" rel="noreferrer">{repositoryLink ? (isPt ? 'Ver site' : 'View site') : (isPt ? 'Ver projeto' : 'View project')} ↗</a>}
              {repositoryLink && <a href={repositoryLink} target="_blank" rel="noreferrer">GitHub ↗</a>}
            </article>
          ))}
        </div>
      </section>

      <button className="back-resume" onClick={onResume}>← <ScrambleText text={isPt ? 'Voltar ao currículo' : 'Back to resume'} /></button>
    </main>
  )
}

function PrintDocument({ language }: { language: Language }) {
  const t = copy[language]
  const isPt = language === 'pt'
  const professional = isPt
    ? [
        ['Site Cusco', 'Drupal / CSS', 'Criação de páginas internas utilizando Drupal, CSS e layout institucional.', 'https://www.novohamburgo.rs.gov.br/cusco'],
        ['Formulários da Prefeitura', 'Desenvolvimento web', 'Desenvolvimento de 68 formulários personalizados para setores internos e externos.', 'https://www.novohamburgo.rs.gov.br/cusco/cidadao'],
        ['Nova Intranet', 'CodeIgniter 4', 'Modelo inicial com busca, login, upload, gerenciamento de ramais e recursos de acessibilidade.', 'https://www.youtube.com/watch?v=ZHB-f88vuvU'],
        ['Marketplace de NFTs', 'React / TypeScript', 'Catálogo, filtros, favoritos, carrinho, checkout simulado e testes Playwright.', 'https://github.com/thales-boardman/frontend-challenge-Jungle-Gaming'],
        ['GitHub / Automações', 'Python / APIs', 'Projetos, gerador de assinatura institucional e automação de notícias e e-mails por API e planilhas.', 'https://github.com/thales-boardman?tab=repositories'],
      ]
    : [
        ['Cusco Website', 'Drupal / CSS', 'Creation of internal pages using Drupal, CSS, and the institutional layout.', 'https://www.novohamburgo.rs.gov.br/cusco'],
        ['City Hall Forms', 'Web development', 'Development of 68 custom forms for internal departments and public-facing services.', 'https://www.novohamburgo.rs.gov.br/cusco/cidadao'],
        ['New Intranet', 'CodeIgniter 4', 'Initial model with search, login, uploads, extension management, and accessibility features.', 'https://www.youtube.com/watch?v=ZHB-f88vuvU'],
        ['NFT Marketplace', 'React / TypeScript', 'Catalog, filters, favorites, cart, simulated checkout, and Playwright tests.', 'https://github.com/thales-boardman/frontend-challenge-Jungle-Gaming'],
        ['GitHub / Automations', 'Python / APIs', 'Public repositories, institutional signature generator, and news and email automation through APIs and spreadsheets.', 'https://github.com/thales-boardman?tab=repositories'],
      ]
  const personal: Array<[string, string, string, string | null, (string | null)?]> = isPt
    ? [
        ['Currículo Profissional', 'React / TypeScript', 'Redesign responsivo com temas, tradução PT/EN, página de projetos e impressão em PDF.', null, 'https://github.com/thales-boardman/novo-curr-culo'],
        ['Landing Page Obra Fácil', 'HTML / CSS', 'Projeto do Instituto Evoluir com boas práticas de HTML e CSS.', null, 'https://github.com/thales-boardman/obra-facil-landing-page'],
        ['Estoque de Produtos', 'Java / Spring Boot', 'API REST com cadastro, busca, listagem e exclusão, com testes JUnit e Mockito.', null, 'https://github.com/thales-boardman/Estoque-Produtos'],
        ['Sistema de Aprovação de Despesas', 'Java', 'Simulação do padrão Chain of Responsibility com limites de aprovação por responsável.', null, 'https://github.com/thales-boardman/Sistema-de-Aprovacao-de-Despesas'],
        ['Banco Java', 'Java / POO', 'Banco fictício para praticar conceitos de orientação a objetos.', null, 'https://github.com/thales-boardman/Banco-Java'],
        ['Jogo da Memória', 'JavaScript', 'Jogo desenvolvido com ícones em vez de imagens.', null, 'https://github.com/thales-boardman/jogo-da-mem-ria'],
        ['Projeto História', 'React / Node.js / Express / PostgreSQL', 'Site pessoal sobre acontecimentos históricos. Desenvolvi uma aplicação full-stack com React, Node.js, Express e PostgreSQL, incluindo autenticação com senhas protegidas por scrypt, sessões e favoritos persistidos por usuário; validei o fluxo de cadastro, login e persistência de dados.', 'https://thales-boardman.github.io/Projeto-Historia/', 'https://github.com/thales-boardman/Projeto-Historia'],
        ['Estante de Livros', 'React / Node.js / Express / PostgreSQL', 'Aplicação full stack para catalogar livros lidos e publicar avaliações pessoais, com busca, filtros, ordenação, páginas individuais e painel administrativo.', 'https://thales-boardman.github.io/Estante_de_livros/', 'https://github.com/thales-boardman/Estante_de_livros'],
      ]
    : [
        ['Professional Resume', 'React / TypeScript', 'Responsive redesign with themes, PT/EN translation, a projects page, and PDF-ready printing.', null, 'https://github.com/thales-boardman/novo-curr-culo'],
        ['Obra Fácil Landing Page', 'HTML / CSS', 'Instituto Evoluir course project following HTML and CSS best practices.', null, 'https://github.com/thales-boardman/obra-facil-landing-page'],
        ['Product Inventory', 'Java / Spring Boot', 'REST API for registration, search, listing, and deletion, with JUnit and Mockito tests.', null, 'https://github.com/thales-boardman/Estoque-Produtos'],
        ['Expense Approval System', 'Java', 'Chain of Responsibility implementation with approval limits for each role.', null, 'https://github.com/thales-boardman/Sistema-de-Aprovacao-de-Despesas'],
        ['Java Bank', 'Java / OOP', 'Fictional bank application for practicing object-oriented concepts.', null, 'https://github.com/thales-boardman/Banco-Java'],
        ['Memory Game', 'JavaScript', 'Game developed using icons instead of images.', null, 'https://github.com/thales-boardman/jogo-da-mem-ria'],
        ['History Project', 'React / Node.js / Express / PostgreSQL', 'Personal website about historical events. Built a full-stack application with React, Node.js, Express, and PostgreSQL, including authentication with scrypt-protected passwords, sessions, and user-specific persisted favorites; validated the sign-up, login, and data persistence flow.', 'https://thales-boardman.github.io/Projeto-Historia/', 'https://github.com/thales-boardman/Projeto-Historia'],
        ['Bookshelf', 'React / Node.js / Express / PostgreSQL', 'Full-stack application to catalog read books and publish personal reviews, with search, filters, sorting, individual pages, and an admin panel.', 'https://thales-boardman.github.io/Estante_de_livros/', 'https://github.com/thales-boardman/Estante_de_livros'],
      ]

  return (
    <div className="print-document">
      <header className="print-header">
        <div>
          <h1>Thales Alves Boardman</h1>
          <p>{t.role}</p>
        </div>
        <div className="print-contact">
          <p>{isPt ? 'Novo Hamburgo — RS' : 'Novo Hamburgo, RS, Brazil'}</p>
          <p>thalesboardman@gmail.com</p>
          <p>+55 (51) 99361-7426</p>
          <p>linkedin.com/in/thales-boardman-898284258</p>
          <p>github.com/thales-boardman</p>
        </div>
      </header>

      <section className="print-section">
        <h2>{t.profileTitle}</h2>
        <p>{t.profile}</p>
        <p>{t.profile2}</p>
        <p>{t.profile3}</p>
      </section>

      <section className="print-section">
        <h2>{t.experienceTitle}</h2>
        <h3>{t.position} — {t.company}</h3>
        <p className="print-period">{t.period}</p>
        <ul>{t.experience.map(item => <li key={item}>{item}</li>)}</ul>
      </section>

      <section className="print-section print-columns">
        <div>
          <h2>{t.educationTitle}</h2>
          {t.education.map(([title, detail]) => <p key={title}><strong>{title}</strong><br />{detail}</p>)}
        </div>
        <div>
          <h2>{t.skillsTitle}</h2>
          <p>{t.skills.join(' • ')}</p>
          <h2>{t.languagesTitle}</h2>
          <p>{t.languages.join(' • ')}</p>
        </div>
      </section>

      <section className="print-section print-columns">
        <div>
          <h2>{t.softTitle}</h2>
          <p>{t.soft.join(' • ')}</p>
        </div>
        <div>
          <h2>{t.certificatesTitle}</h2>
          <ul className="print-plain-list">{t.certificates.map(certificate => <li key={certificate}>{certificate}</li>)}</ul>
        </div>
      </section>

      <section className="print-section page-break">
        <h2>{isPt ? 'Projetos profissionais' : 'Professional projects'}</h2>
        <div className="print-project-grid">
          {professional.map(([title, type, description, link]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p className="print-project-type">{type}</p>
              <p>{description}</p>
              <p className="print-link">{link}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="print-section">
        <h2>{isPt ? 'Projetos pessoais' : 'Personal projects'}</h2>
        <div className="print-project-grid">
          {personal.map(([title, type, description, link, repositoryLink]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p className="print-project-type">{type}</p>
              <p>{description}</p>
              {link && <p className="print-link">{isPt ? 'Site:' : 'Website:'} {link}</p>}
              {repositoryLink && <p className="print-link">GitHub: {repositoryLink}</p>}
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}

function App() {
  const [language, setLanguage] = useState<Language>(() => (localStorage.getItem('resume-language') as Language) || 'pt')
  type Palette = 'matrix-dark' | 'matrix-light' | 'blue' | 'amber'
  const [theme, setTheme] = useState<Palette>(() => (localStorage.getItem('resume-theme') as Palette) || 'matrix-dark')
  const [themeMenuOpen, setThemeMenuOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [languageAnimating, setLanguageAnimating] = useState(false)
  const [fontSize, setFontSize] = useState<'small' | 'medium' | 'large'>(() =>
    (localStorage.getItem('resume-font-size') as 'small' | 'medium' | 'large') || 'medium',
  )
  const [fontMenuOpen, setFontMenuOpen] = useState(false)
  const [page, setPage] = useState<'resume' | 'projects'>(() =>
    window.location.hash === '#projetos' ? 'projects' : 'resume',
  )
  const t = copy[language]

  useEffect(() => {
    const syncPage = () => setPage(window.location.hash === '#projetos' ? 'projects' : 'resume')
    window.addEventListener('hashchange', syncPage)
    return () => window.removeEventListener('hashchange', syncPage)
  }, [])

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

  function openPage(next: 'resume' | 'projects') {
    window.location.hash = next === 'projects' ? 'projetos' : 'curriculo'
    setPage(next)
    setMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function exportPdf() {
    window.print()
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
          <button className={page === 'resume' ? 'nav-active' : ''} onClick={() => openPage('resume')}><ScrambleText text={t.navResume} /></button>
          <button className={page === 'projects' ? 'nav-active' : ''} onClick={() => openPage('projects')}><ScrambleText text={t.navProjects} /></button>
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
          <div className={themeMenuOpen ? 'theme-dropdown theme-dropdown-open' : 'theme-dropdown'}>
            <button className="theme-button" onClick={() => setThemeMenuOpen(!themeMenuOpen)} aria-label="Escolher contraste">
              <span className="theme-icon">◐</span>
              <span><ScrambleText text={t.contrast} /></span>
            </button>
            <div className="theme-menu">
              <button className={theme === 'matrix-dark' ? 'active' : ''} onClick={() => { setTheme('matrix-dark'); setThemeMenuOpen(false) }}>
                <span className="palette-preview palette-dark" /> Matrix escuro
              </button>
              <button className={theme === 'matrix-light' ? 'active' : ''} onClick={() => { setTheme('matrix-light'); setThemeMenuOpen(false) }}>
                <span className="palette-preview palette-light" /> Matrix claro
              </button>
              <button className={theme === 'blue' ? 'active' : ''} onClick={() => { setTheme('blue'); setThemeMenuOpen(false) }}>
                <span className="palette-preview palette-blue" /> Azul executivo
              </button>
              <button className={theme === 'amber' ? 'active' : ''} onClick={() => { setTheme('amber'); setThemeMenuOpen(false) }}>
                <span className="palette-preview palette-amber" /> Âmbar contraste
              </button>
            </div>
          </div>
          <div className="language-toggle" aria-label="Selecionar idioma">
            <button className={language === 'pt' ? 'active' : ''} onClick={() => changeLanguage('pt')}>PT</button>
            <button className={language === 'en' ? 'active' : ''} onClick={() => changeLanguage('en')}>EN</button>
          </div>
          <button
            className="print-button"
            onClick={exportPdf}
            aria-label={language === 'pt' ? 'Exportar currículo em PDF' : 'Export résumé as PDF'}
            title={t.print}
          >
            <span>↓</span><span className="print-label"><ScrambleText text={t.print} /></span>
          </button>
          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen}>☰</button>
        </div>
      </header>

      {page === 'projects' ? (
        <ProjectsPage language={language} onResume={() => openPage('resume')} />
      ) : (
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
            <p className="side-line">{language === 'pt' ? 'Novo Hamburgo — RS' : 'Novo Hamburgo, RS, Brazil'}</p>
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

        </article>
      </main>
      )}

      <footer>
        <span>THALES.ALVES_BOARDMAN</span>
        <span>© 2026</span>
      </footer>
      <PrintDocument language={language} />
    </div>
  )
}

export default App
