import type { Metadata } from 'next'
import Breadcrumbs from '@/components/Breadcrumbs'
import CartaClient from './CartaClient'
import MultiAd from '@/components/MultiAd'

export const metadata: Metadata = {
  title: 'Gerador de Carta de Apresentacao Online Gratis',
  description: 'Crie sua carta de apresentacao profissional online. Preencha os campos e gere um texto pronto para enviar com seu curriculo.',
  keywords: ['carta de apresentacao', 'carta de apresentacao para curriculo', 'modelo carta profissional'],
}

export default function Page() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: 'Carta de Apresentacao' }]} />
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Gerador de Carta de Apresentacao</h1>
      <p className="text-gray-500 mb-6">Preencha os campos abaixo para gerar uma carta de apresentacao profissional.</p>
      <CartaClient />
      <MultiAd className="my-8" />
      <section className="prose prose-sm text-gray-600 max-w-none mt-8">
        <h2>O que e uma carta de apresentacao?</h2>
        <p>A carta de apresentacao e um documento que acompanha o curriculo e serve para apresentar voce ao recrutador de forma mais pessoal. Ela complementa as informacoes do CV, destacando suas motivacoes e como voce pode contribuir para a empresa.</p>
        <p>Uma boa carta deve ser objetiva (3-4 paragrafos), personalizada para cada vaga, e demonstrar conhecimento sobre a empresa. Mencione suas principais qualificacoes e como elas se alinham com os requisitos da posicao.</p>
        <p>Nosso gerador cria automaticamente uma carta profissional a partir das informacoes que voce fornece. Basta preencher o nome da empresa, a vaga desejada e suas qualificacoes mais relevantes.</p>
      </section>
      <div className="mt-6 p-4 bg-primary-50 rounded-lg">
        <p className="text-sm text-gray-600"><strong>Veja tambem:</strong> <a href="/gerador-curriculo" className="text-primary-600 hover:underline">Gerador de Curriculo</a> · <a href="/email-profissional" className="text-primary-600 hover:underline">Email Profissional</a></p>
      </div>
    </div>
  )
}
