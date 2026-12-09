import type { Metadata } from 'next'
import Breadcrumbs from '@/components/Breadcrumbs'
import GeradorCurriculoClient from './GeradorCurriculoClient'
import MultiAd from '@/components/MultiAd'

export const metadata: Metadata = {
  title: 'Gerador de Curriculo Online Gratis - Crie seu CV Profissional',
  description: 'Crie seu curriculo profissional online gratis com 3 templates. Preview em tempo real, exportacao PDF. Sem cadastro, sem complicacao.',
  keywords: ['gerador de curriculo', 'criar curriculo online', 'curriculo profissional gratis', 'modelo curriculo'],
}

const webAppJsonLd = {
  '@context': 'https://schema.org', '@type': 'WebApplication',
  name: 'Gerador de Curriculo Online', applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web', offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' },
  description: 'Crie seu curriculo profissional online com templates modernos. Gratis e sem cadastro.',
}

export default function Page() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppJsonLd) }} />
      <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: 'Gerador de Curriculo' }]} />
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Gerador de Curriculo Online Gratis</h1>
      <p className="text-gray-500 mb-6">Preencha seus dados, escolha um template e exporte seu curriculo em PDF.</p>
      <GeradorCurriculoClient />
      <MultiAd className="my-8" />
      <section className="prose prose-sm text-gray-600 max-w-none mt-8">
        <h2>Como criar um curriculo profissional</h2>
        <p>Um curriculo bem estruturado e o primeiro passo para conquistar uma vaga de emprego. Com o CurriculoFacil, voce preenche seus dados pessoais, experiencias profissionais, formacao academica e habilidades em um formulario intuitivo.</p>
        <p>Oferecemos tres templates profissionais: o Classico, ideal para areas tradicionais como administracao e direito; o Moderno, perfeito para marketing e design; e o Minimalista, preferido na area de tecnologia.</p>
        <p>O preview em tempo real permite visualizar como ficara o documento final enquanto voce preenche. Quando estiver satisfeito, exporte diretamente em PDF clicando no botao de impressao. Todo o processamento ocorre no seu navegador, garantindo total privacidade dos seus dados.</p>
        <p>Dicas importantes: mantenha o curriculo em no maximo 2 paginas, use verbos de acao ao descrever experiencias, e adapte o conteudo para cada vaga especifica. Inclua apenas informacoes relevantes e atualizadas.</p>
      </section>
      <div className="mt-6 p-4 bg-primary-50 rounded-lg">
        <p className="text-sm text-gray-600"><strong>Veja tambem:</strong> <a href="/carta-apresentacao" className="text-primary-600 hover:underline">Carta de Apresentacao</a> · <a href="/analisador" className="text-primary-600 hover:underline">Analisador de Curriculo</a> · <a href="/gerador-objetivo" className="text-primary-600 hover:underline">Objetivo Profissional</a></p>
      </div>
    </div>
  )
}
