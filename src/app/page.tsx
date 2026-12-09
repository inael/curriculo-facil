import Link from 'next/link'
import MultiAd from '@/components/MultiAd'

const tools = [
  {
    "name": "Gerador de Curriculo",
    "desc": "Crie seu curriculo profissional com 3 templates visuais. Preview em tempo real e exportacao PDF.",
    "href": "/gerador-curriculo",
    "icon": "📄"
  },
  {
    "name": "Carta de Apresentacao",
    "desc": "Gere uma carta de apresentacao profissional guiada para acompanhar seu curriculo.",
    "href": "/carta-apresentacao",
    "icon": "✉️"
  },
  {
    "name": "Analisador de Curriculo",
    "desc": "Analise seu curriculo e receba dicas de melhoria com pontuacao detalhada.",
    "href": "/analisador",
    "icon": "🔍"
  },
  {
    "name": "Objetivo Profissional",
    "desc": "Gere textos de objetivo profissional personalizados para sua area de atuacao.",
    "href": "/gerador-objetivo",
    "icon": "🎯"
  },
  {
    "name": "Foto para Curriculo",
    "desc": "Recorte e ajuste sua foto no formato ideal para curriculo. 3x4 ou circular.",
    "href": "/foto-curriculo",
    "icon": "📷"
  },
  {
    "name": "Email Profissional",
    "desc": "Templates prontos de email para enviar curriculo, agradecer entrevista e follow-up.",
    "href": "/email-profissional",
    "icon": "📧"
  }
]

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Como fazer um curriculo profissional gratis?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Use o CurriculoFacil para criar seu curriculo online. Escolha um template, preencha seus dados e exporte em PDF. Tudo gratis e sem cadastro."
      }
    },
    {
      "@type": "Question",
      "name": "Qual o melhor modelo de curriculo para 2025?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "O modelo ideal depende da sua area. Para areas corporativas, use o template Classico. Para design e marketing, o Moderno. Para TI, o Minimalista."
      }
    },
    {
      "@type": "Question",
      "name": "O que colocar no objetivo do curriculo?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "O objetivo deve ser curto (2-3 linhas), mencionar sua area, nivel de experiencia e o que busca. Use nosso Gerador de Objetivo para criar automaticamente."
      }
    },
    {
      "@type": "Question",
      "name": "Preciso de foto no curriculo?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No Brasil e comum incluir foto, mas nao e obrigatorio. Se incluir, use uma foto profissional com fundo claro. Nossa ferramenta Foto para Curriculo ajuda a recortar no formato ideal."
      }
    },
    {
      "@type": "Question",
      "name": "Como enviar curriculo por email?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Use nossos templates de Email Profissional. O assunto deve conter seu nome e a vaga. Anexe o PDF do curriculo e escreva uma mensagem breve e profissional."
      }
    }
  ]
}

const faqItems = [
  {
    "q": "Como fazer um curriculo profissional gratis?",
    "a": "Use o CurriculoFacil para criar seu curriculo online. Escolha um template, preencha seus dados e exporte em PDF. Tudo gratis e sem cadastro."
  },
  {
    "q": "Qual o melhor modelo de curriculo para 2025?",
    "a": "O modelo ideal depende da sua area. Para areas corporativas, use o template Classico. Para design e marketing, o Moderno. Para TI, o Minimalista."
  },
  {
    "q": "O que colocar no objetivo do curriculo?",
    "a": "O objetivo deve ser curto (2-3 linhas), mencionar sua area, nivel de experiencia e o que busca. Use nosso Gerador de Objetivo para criar automaticamente."
  },
  {
    "q": "Preciso de foto no curriculo?",
    "a": "No Brasil e comum incluir foto, mas nao e obrigatorio. Se incluir, use uma foto profissional com fundo claro. Nossa ferramenta Foto para Curriculo ajuda a recortar no formato ideal."
  },
  {
    "q": "Como enviar curriculo por email?",
    "a": "Use nossos templates de Email Profissional. O assunto deve conter seu nome e a vaga. Anexe o PDF do curriculo e escreva uma mensagem breve e profissional."
  }
]

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-16 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">Gerador de Curriculo Online e Gratuito</h1>
          <p className="text-lg opacity-90 mb-6">Crie seu curriculo profissional em minutos. Sem cadastro, sem complicacao. 100% gratis.</p>
          <Link href="/gerador-curriculo" className="inline-block bg-white text-primary-700 font-semibold px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors">Criar Curriculo Agora</Link>
        </div>
      </section>

      <MultiAd className="max-w-4xl mx-auto my-6" />

      <section className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-center mb-8">Escolha uma ferramenta</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map(tool => (
            <Link key={tool.href} href={tool.href} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:border-primary-200 transition-all group">
              <span className="text-3xl mb-3 block">{tool.icon}</span>
              <h3 className="font-semibold text-lg text-gray-800 group-hover:text-primary-600 transition-colors">{tool.name}</h3>
              <p className="text-sm text-gray-500 mt-2">{tool.desc}</p>
              <span className="text-primary-600 text-sm mt-3 inline-block">Usar ferramenta &rarr;</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold mb-6">Perguntas Frequentes</h2>
        <div className="space-y-4">
          {faqItems.map((faq, i) => (
            <details key={i} className="bg-white rounded-lg p-4 border border-gray-100">
              <summary className="font-medium cursor-pointer text-gray-800">{faq.q}</summary>
              <p className="text-gray-600 mt-2 text-sm">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 py-8">
        <h2 className="text-xl font-bold mb-4">Sobre o CurriculoFacil</h2>
        <div className="prose prose-sm text-gray-600 max-w-none">
          <p>O CurriculoFacil e uma plataforma gratuita de criacao de curriculos profissionais online. Oferecemos ferramentas completas para voce montar seu curriculo do zero, com templates modernos e profissionais que se adaptam a qualquer area de atuacao.</p>
          <p>Todas as ferramentas funcionam diretamente no seu navegador, sem necessidade de cadastro ou envio de dados. Sua privacidade e garantida: nenhuma informacao pessoal e armazenada em nossos servidores.</p>
          <p>Alem do gerador de curriculo, oferecemos carta de apresentacao, analisador com dicas de melhoria, gerador de objetivo profissional, recorte de foto e templates de email para envio do curriculo. Tudo pensado para maximizar suas chances no mercado de trabalho.</p>
        </div>
      </section>

      <MultiAd slot="7043148278" className="max-w-4xl mx-auto my-6" />
    </>
  )
}
