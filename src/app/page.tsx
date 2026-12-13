import Link from 'next/link'
import MultiAd from '@/components/MultiAd'

const tools = [
  {
    name: 'Gerador de Curriculo',
    desc: 'Crie seu curriculo profissional com 3 templates visuais. Preview em tempo real e exportacao PDF.',
    href: '/gerador-curriculo',
    color: 'from-indigo-500 to-indigo-600',
    bg: 'bg-indigo-50',
    text: 'text-indigo-600',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
      </svg>
    ),
  },
  {
    name: 'Carta de Apresentacao',
    desc: 'Gere uma carta de apresentacao profissional guiada para acompanhar seu curriculo.',
    href: '/carta-apresentacao',
    color: 'from-violet-500 to-violet-600',
    bg: 'bg-violet-50',
    text: 'text-violet-600',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
      </svg>
    ),
  },
  {
    name: 'Analisador de Curriculo',
    desc: 'Analise seu curriculo e receba dicas de melhoria com pontuacao detalhada.',
    href: '/analisador',
    color: 'from-blue-500 to-blue-600',
    bg: 'bg-blue-50',
    text: 'text-blue-600',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
      </svg>
    ),
  },
  {
    name: 'Objetivo Profissional',
    desc: 'Gere textos de objetivo profissional personalizados para sua area de atuacao.',
    href: '/gerador-objetivo',
    color: 'from-purple-500 to-purple-600',
    bg: 'bg-purple-50',
    text: 'text-purple-600',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>
    ),
  },
  {
    name: 'Foto para Curriculo',
    desc: 'Recorte e ajuste sua foto no formato ideal para curriculo. 3x4 ou circular.',
    href: '/foto-curriculo',
    color: 'from-fuchsia-500 to-fuchsia-600',
    bg: 'bg-fuchsia-50',
    text: 'text-fuchsia-600',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z" />
      </svg>
    ),
  },
  {
    name: 'Email Profissional',
    desc: 'Templates prontos de email para enviar curriculo, agradecer entrevista e follow-up.',
    href: '/email-profissional',
    color: 'from-sky-500 to-sky-600',
    bg: 'bg-sky-50',
    text: 'text-sky-600',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 9v.906a2.25 2.25 0 01-1.183 1.981l-6.478 3.488M2.25 9v.906a2.25 2.25 0 001.183 1.981l6.478 3.488m8.839 2.51l-4.66-2.51m0 0l-1.023-.55a2.25 2.25 0 00-2.134 0l-1.022.55m0 0l-4.661 2.51m16.5 1.615a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V8.844a2.25 2.25 0 011.183-1.98l7.5-4.04a2.25 2.25 0 012.134 0l7.5 4.04a2.25 2.25 0 011.183 1.98V19.5z" />
      </svg>
    ),
  },
]

const features = [
  { title: 'Templates Profissionais', desc: '3 modelos visuais para diferentes areas: Classico, Moderno e Minimalista.', icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" /></svg> },
  { title: 'Exportacao em PDF', desc: 'Baixe seu curriculo pronto em PDF de alta qualidade, formatado para impressao.', icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" /></svg> },
  { title: 'Privacidade Total', desc: 'Tudo roda no seu navegador. Nenhum dado pessoal e enviado ou armazenado.', icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" /></svg> },
]

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'Como fazer um curriculo profissional gratis?', acceptedAnswer: { '@type': 'Answer', text: 'Use o CurriculoFacil para criar seu curriculo online. Escolha um template, preencha seus dados e exporte em PDF. Tudo gratis e sem cadastro.' } },
    { '@type': 'Question', name: 'Qual o melhor modelo de curriculo para 2025?', acceptedAnswer: { '@type': 'Answer', text: 'O modelo ideal depende da sua area. Para areas corporativas, use o template Classico. Para design e marketing, o Moderno. Para TI, o Minimalista.' } },
    { '@type': 'Question', name: 'O que colocar no objetivo do curriculo?', acceptedAnswer: { '@type': 'Answer', text: 'O objetivo deve ser curto (2-3 linhas), mencionar sua area, nivel de experiencia e o que busca. Use nosso Gerador de Objetivo para criar automaticamente.' } },
    { '@type': 'Question', name: 'Preciso de foto no curriculo?', acceptedAnswer: { '@type': 'Answer', text: 'No Brasil e comum incluir foto, mas nao e obrigatorio. Se incluir, use uma foto profissional com fundo claro. Nossa ferramenta Foto para Curriculo ajuda a recortar no formato ideal.' } },
    { '@type': 'Question', name: 'Como enviar curriculo por email?', acceptedAnswer: { '@type': 'Answer', text: 'Use nossos templates de Email Profissional. O assunto deve conter seu nome e a vaga. Anexe o PDF do curriculo e escreva uma mensagem breve e profissional.' } },
  ],
}

const faqItems = [
  { q: 'Como fazer um curriculo profissional gratis?', a: 'Use o CurriculoFacil para criar seu curriculo online. Escolha um template, preencha seus dados e exporte em PDF. Tudo gratis e sem cadastro.' },
  { q: 'Qual o melhor modelo de curriculo para 2025?', a: 'O modelo ideal depende da sua area. Para areas corporativas, use o template Classico. Para design e marketing, o Moderno. Para TI, o Minimalista.' },
  { q: 'O que colocar no objetivo do curriculo?', a: 'O objetivo deve ser curto (2-3 linhas), mencionar sua area, nivel de experiencia e o que busca. Use nosso Gerador de Objetivo para criar automaticamente.' },
  { q: 'Preciso de foto no curriculo?', a: 'No Brasil e comum incluir foto, mas nao e obrigatorio. Se incluir, use uma foto profissional com fundo claro. Nossa ferramenta Foto para Curriculo ajuda a recortar no formato ideal.' },
  { q: 'Como enviar curriculo por email?', a: 'Use nossos templates de Email Profissional. O assunto deve conter seu nome e a vaga. Anexe o PDF do curriculo e escreva uma mensagem breve e profissional.' },
]

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-50/80 via-white to-white" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-gradient-to-br from-indigo-100/40 to-blue-100/40 rounded-full blur-3xl -translate-y-1/2" />
        <div className="relative max-w-4xl mx-auto px-4 pt-20 pb-24 md:pt-28 md:pb-32 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 border border-indigo-100 px-4 py-1.5 text-xs font-semibold text-indigo-700 mb-6 animate-fade-in">
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" /></svg>
            100% Gratuito &middot; Sem Cadastro
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight leading-tight animate-slide-up">
            Crie seu Curriculo<br />
            <span className="text-gradient">Profissional em Minutos</span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Templates modernos, exportacao PDF e ferramentas completas para o mercado de trabalho. Tudo no seu navegador.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link href="/gerador-curriculo" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-semibold px-8 py-3.5 rounded-xl shadow-lg shadow-indigo-500/25 hover:shadow-xl hover:-translate-y-0.5 transition-all">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
              Criar Curriculo Agora
            </Link>
            <Link href="#ferramentas" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white border border-gray-200 text-gray-700 font-semibold px-8 py-3.5 rounded-xl hover:border-gray-300 hover:shadow-sm transition-all">
              Ver Ferramentas
            </Link>
          </div>
          <div className="mt-10 flex items-center justify-center gap-6 text-sm text-gray-500">
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-indigo-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" /></svg>
              Exporta PDF
            </span>
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-indigo-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" /></svg>
              3 Templates
            </span>
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-indigo-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" /></svg>
              Privacidade Total
            </span>
          </div>
        </div>
      </section>

      <MultiAd className="max-w-4xl mx-auto my-6" />

      {/* Features */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-extrabold text-gray-900">Por que usar o CurriculoFacil?</h2>
          <p className="mt-3 text-gray-500 max-w-xl mx-auto">Simplicidade, qualidade e privacidade em cada detalhe.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map(f => (
            <div key={f.title} className="text-center">
              <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto mb-4">
                {f.icon}
              </div>
              <h3 className="font-semibold text-gray-900 text-lg">{f.title}</h3>
              <p className="text-sm text-gray-500 mt-2 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tools */}
      <section id="ferramentas" className="bg-gradient-to-b from-white to-gray-50/80 py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-extrabold text-gray-900">Ferramentas para sua Carreira</h2>
            <p className="mt-3 text-gray-500 max-w-xl mx-auto">Tudo que voce precisa para criar, analisar e enviar seu curriculo profissional.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tools.map(tool => (
              <Link key={tool.href} href={tool.href} className="bg-white rounded-2xl p-6 border border-gray-100 card-hover group">
                <div className={`w-12 h-12 rounded-xl ${tool.bg} ${tool.text} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  {tool.icon}
                </div>
                <h3 className="font-semibold text-lg text-gray-900 group-hover:text-indigo-600 transition-colors">{tool.name}</h3>
                <p className="text-sm text-gray-500 mt-2 leading-relaxed">{tool.desc}</p>
                <span className="text-indigo-600 text-sm font-medium mt-4 inline-flex items-center gap-1">
                  Usar ferramenta
                  <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-12">Como Funciona</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: '1', title: 'Escolha a Ferramenta', desc: 'Selecione entre gerador de curriculo, carta, analisador e mais.' },
              { step: '2', title: 'Preencha seus Dados', desc: 'Adicione suas informacoes com nosso editor intuitivo.' },
              { step: '3', title: 'Exporte e Envie', desc: 'Baixe em PDF ou use nossos templates de email para enviar.' },
            ].map(item => (
              <div key={item.step} className="text-center">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-600 text-white text-xl font-bold flex items-center justify-center mx-auto mb-4 shadow-lg shadow-indigo-500/25">
                  {item.step}
                </div>
                <h3 className="font-semibold text-gray-900 text-lg">{item.title}</h3>
                <p className="text-sm text-gray-500 mt-2">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-gray-50/80 py-20">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-10">Perguntas Frequentes</h2>
          <div className="space-y-3">
            {faqItems.map((faq, i) => (
              <details key={i} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm group open:shadow-md transition-shadow">
                <summary className="font-medium cursor-pointer text-gray-900 flex items-center justify-between">
                  {faq.q}
                  <svg className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform flex-shrink-0 ml-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" /></svg>
                </summary>
                <p className="text-gray-600 mt-3 text-sm leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Sobre o CurriculoFacil</h2>
          <div className="text-sm text-gray-600 space-y-3 leading-relaxed">
            <p>O CurriculoFacil e uma plataforma gratuita de criacao de curriculos profissionais online. Oferecemos ferramentas completas para voce montar seu curriculo do zero, com templates modernos e profissionais que se adaptam a qualquer area de atuacao.</p>
            <p>Todas as ferramentas funcionam diretamente no seu navegador, sem necessidade de cadastro ou envio de dados. Sua privacidade e garantida: nenhuma informacao pessoal e armazenada em nossos servidores.</p>
            <p>Alem do gerador de curriculo, oferecemos carta de apresentacao, analisador com dicas de melhoria, gerador de objetivo profissional, recorte de foto e templates de email para envio do curriculo. Tudo pensado para maximizar suas chances no mercado de trabalho.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto text-center bg-gradient-to-br from-indigo-600 to-blue-600 rounded-3xl px-8 py-14 shadow-xl shadow-indigo-500/20">
          <h2 className="text-3xl font-extrabold text-white">Pronto para criar seu curriculo?</h2>
          <p className="mt-3 text-indigo-100 text-lg">Comece agora, gratis e sem cadastro.</p>
          <Link href="/gerador-curriculo" className="mt-8 inline-flex items-center gap-2 bg-white text-indigo-700 font-semibold px-8 py-3.5 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all">
            Criar Curriculo Agora
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
          </Link>
        </div>
      </section>

      <MultiAd slot="7043148278" className="max-w-4xl mx-auto my-6" />
    </>
  )
}
