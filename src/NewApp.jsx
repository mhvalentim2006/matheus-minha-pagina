const navLinks = [
  { label: 'Sobre', href: '#about' },
  { label: 'Experiência', href: '#experience' },
  { label: 'Habilidades', href: '#skills' },
  { label: 'Contato', href: '#contact' },
];

const profileBackground = 'https://media.licdn.com/dms/image/v2/D4D16AQGBkGGgJRk0zg/profile-displaybackgroundimage-shrink_200_800/B4DZx.HCFtGQAU-/0/1771642302671?e=1781740800&v=beta&t=BPGz6cT_-2fVE0IMShvEp3WjO26zL8XFQGfwcPLLpwU';

const App = () => (
  <div className="min-h-screen bg-[#071013] text-white font-montserrat">
    <header className="sticky top-0 z-20 bg-[#071013]/90 border-b border-white/10 backdrop-blur-sm">
      <div className="max-container mx-auto flex items-center justify-between px-8 py-5">
        <a href="#home" className="text-xl font-bold tracking-tight">Matheus Valentim</a>
        <nav className="hidden gap-8 md:flex">
          {navLinks.map((item) => (
            <a key={item.label} href={item.href} className="text-sm text-slate-gray hover:text-white transition">
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>

    <main className="max-container mx-auto px-8 py-16 sm:py-24">
      <section id="home" className="grid gap-14 lg:grid-cols-[1.2fr_0.8fr] items-center">
        <div>
          <span className="inline-block rounded-full border border-coral-red px-4 py-2 text-sm uppercase tracking-[0.35em] text-coral-red">
            Estudante de Administração</span>
          <h1 className="mt-8 text-5xl font-bold leading-tight sm:text-6xl">
            Oi, eu sou <span className="text-coral-red">Matheus Valentim</span>,
            estagiário na CNP Seguros Holding Brasil.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-gray">
            Estudante de Administração no IBMEC, focado em gestão, seguro e tecnologia. Trabalho com estratégias práticas e comunicação clara para entregar valor em projetos corporativos.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#contact" className="inline-flex items-center justify-center rounded-full bg-coral-red px-7 py-3 text-sm font-semibold transition hover:bg-white hover:text-[#071013]">
              Entrar em contato
            </a>
            <a href="https://www.linkedin.com/in/matheus-valentim-8548302bb/?skipRedirect=true" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-7 py-3 text-sm text-white transition hover:border-coral-red hover:text-coral-red">
              Ver LinkedIn
            </a>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-3xl" style={{ backgroundImage: `linear-gradient(180deg, rgba(7,16,19,0.85), rgba(7,16,19,0.85)), url(${profileBackground})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
          <div className="relative flex h-full flex-col justify-between gap-8">
                <div className="flex items-center gap-5">
                  <img src="https://media.licdn.com/dms/image/v2/D5603AQFg0UuGGEx_wQ/profile-displayphoto-scale_100_100/B56ZiucUSUG4Ag-/0/1755273317787?e=1781740800&v=beta&t=SFzFB2V1TZsWqVB7T5a0h_nRRvhJx66lFf4dMiO35_Q" alt="Matheus Valentim" className="h-24 w-24 rounded-full object-cover border border-white/10" />
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-slate-gray">Perfil</p>
                    <p className="mt-2 text-2xl font-semibold">Matheus Valentim</p>
                    <p className="text-sm text-slate-gray">Brasília, Distrito Federal</p>
                  </div>
                </div>

            <div className="space-y-5 rounded-[1.5rem] border border-white/10 bg-[#0f1720]/90 p-6">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-gray">Destaque</p>
                <p className="mt-4 text-base leading-7 text-slate-gray">
                  Iniciei uma nova etapa como estagiário na CNP Seguros Holding Brasil, aplicando conhecimentos da graduação em administração para apoiar processos e operações.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-slate-950/90 p-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-gray">Conexões</p>
                  <p className="mt-3 text-xl font-semibold">174</p>
                </div>
                <div className="rounded-3xl bg-slate-950/90 p-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-gray">Seguidores</p>
                  <p className="mt-3 text-xl font-semibold">175</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="mt-24 rounded-[2rem] border border-white/10 bg-slate-950/80 p-10 shadow-3xl">
        <h2 className="text-3xl font-bold">Sobre mim</h2>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-gray">
          Estudante de Administração no IBMEC e estagiário na CNP Seguros Holding Brasil. Busco combinar gestão, análise e comunicação para transformar projetos em resultados reais.
        </p>
      </section>

      <section id="work" className="mt-24 grid gap-8 lg:grid-cols-2">
        <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-3xl">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-gray">Experiência atual</p>
          <h3 className="mt-5 text-2xl font-semibold">Estagiário</h3>
          <p className="mt-2 text-lg font-medium">CNP Seguros Holding Brasil</p>
          <p className="mt-4 text-slate-gray leading-7">
            Apoio processos e análises no setor de seguros, contribuindo para operações mais eficientes e decisões de negócios mais seguras.
          </p>
        </div>
        <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-3xl">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-gray">Formação</p>
          <h3 className="mt-5 text-2xl font-semibold">IBMEC</h3>
          <p className="mt-2 text-lg font-medium">Administração</p>
          <p className="mt-4 text-slate-gray leading-7">
            Graduação em Administração com interesse em inovação, gestão de pessoas e processos aplicados ao setor financeiro e de seguros.
          </p>
        </div>
      </section>

      <section id="skills" className="mt-24 rounded-[2rem] border border-white/10 bg-slate-950/80 p-10 shadow-3xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="text-3xl font-bold">Habilidades</h2>
          <p className="max-w-xl text-slate-gray">
            Competências e interesses que se conectam com liderar processos, análise e gestão de equipes.
          </p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {['Gestão', 'Análise de dados', 'Comunicação', 'Inovação', 'Processos', 'Seguro'].map((skill) => (
            <div key={skill} className="rounded-3xl bg-[#0d1620] p-6 text-center">
              <p className="font-semibold">{skill}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="mt-24 rounded-[2rem] border border-white/10 bg-[#0d1620]/90 p-10 shadow-3xl">
        <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr] items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-gray">Contato</p>
            <h2 className="mt-5 text-3xl font-bold">Vamos conversar</h2>
            <p className="mt-5 max-w-xl text-slate-gray leading-7">
              Estou disponível para novas experiências e projetos ligados a gestão, seguros e tecnologia corporativa.
            </p>
            <a href="https://www.linkedin.com/in/matheus-valentim-8548302bb/?skipRedirect=true" target="_blank" rel="noreferrer" className="mt-8 inline-flex rounded-full bg-coral-red px-7 py-3 text-sm font-semibold transition hover:bg-white hover:text-[#071013]">
              Ver LinkedIn
            </a>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-slate-950/90 p-8">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-gray">Perfil</p>
            <div className="mt-8 space-y-5">
              <div>
                <p className="text-sm text-slate-gray">LinkedIn</p>
                <a href="https://www.linkedin.com/in/matheus-valentim-8548302bb/" target="_blank" rel="noreferrer" className="mt-2 text-base font-semibold text-white block">linkedin.com/in/matheus-valentim-8548302bb</a>
              </div>
              <div>
                <p className="text-sm text-slate-gray">Email</p>
                <a href="mailto:mhvalentim2006@gmail.com" className="mt-2 text-base font-semibold text-white block">mhvalentim2006@gmail.com</a>
              </div>
              <div>
                <p className="text-sm text-slate-gray">Localização</p>
                <p className="mt-2 text-base font-semibold text-white">Brasília, Distrito Federal, Brasil</p>
              </div>
              <div>
                <p className="text-sm text-slate-gray">Atuação</p>
                <p className="mt-2 text-base font-semibold text-white">CNP Seguros Holding Brasil · IBMEC</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  </div>
);

export default App;
