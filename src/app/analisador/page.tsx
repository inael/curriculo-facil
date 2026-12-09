import type { Metadata } from 'next'
import Breadcrumbs from '@/components/Breadcrumbs'
import AnalisadorClient from './AnalisadorClient'
import MultiAd from '@/components/MultiAd'

export const metadata: Metadata = {
  title: 'Analisador de Curriculo Online Gratis - Dicas de Melhoria',
  description: 'Analise seu curriculo online e receba dicas de melhoria. Pontuacao detalhada com sugestoes para aumentar suas chances.',
  keywords: ['analisar curriculo', 'revisar curriculo online', 'dicas curriculo'],
}

export default function Page() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: 'Analisador de Curriculo' }]} />
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Analisador de Curriculo</h1>
      <p className="text-gray-500 mb-6">Cole o texto do seu curriculo e receba uma analise com pontuacao e dicas de melhoria.</p>
      <AnalisadorClient />
      <MultiAd className="my-8" />
      <section className="prose prose-sm text-gray-600 max-w-none mt-8">
        <h2>Como funciona a analise</h2>
        <p>Nosso analisador verifica diversos aspectos do seu curriculo: presenca de dados de contato, objetivo profissional, experiencia, formacao, habilidades e palavras-chave relevantes. Cada item recebe uma pontuacao e voce obtem sugestoes praticas de melhoria.</p>
        <p>A analise e 100% local no seu navegador. Nenhum dado e enviado para servidores externos, garantindo total privacidade das suas informacoes pessoais e profissionais.</p>
      </section>
      <div className="mt-6 p-4 bg-primary-50 rounded-lg">
        <p className="text-sm text-gray-600"><strong>Veja tambem:</strong> <a href="/gerador-curriculo" className="text-primary-600 hover:underline">Gerador de Curriculo</a> · <a href="/gerador-objetivo" className="text-primary-600 hover:underline">Objetivo Profissional</a></p>
      </div>
    </div>
  )
}
