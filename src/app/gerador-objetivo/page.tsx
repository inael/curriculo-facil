import type { Metadata } from 'next'
import Breadcrumbs from '@/components/Breadcrumbs'
import ObjetivoClient from './ObjetivoClient'
import MultiAd from '@/components/MultiAd'

export const metadata: Metadata = {
  title: 'Gerador de Objetivo Profissional para Curriculo Gratis',
  description: 'Gere textos de objetivo profissional personalizados para seu curriculo. Escolha area, nivel e habilidades.',
  keywords: ['objetivo profissional', 'objetivo curriculo', 'o que colocar no objetivo do curriculo'],
}

export default function Page() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: 'Objetivo Profissional' }]} />
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Gerador de Objetivo Profissional</h1>
      <p className="text-gray-500 mb-6">Selecione sua area e nivel para gerar opcoes de objetivo profissional.</p>
      <ObjetivoClient />
      <MultiAd className="my-8" />
      <section className="prose prose-sm text-gray-600 max-w-none mt-8">
        <h2>Como escrever um bom objetivo profissional</h2>
        <p>O objetivo profissional e uma das primeiras informacoes que o recrutador le no curriculo. Deve ser conciso (2-3 linhas), especifico para a vaga e demonstrar o que voce pode oferecer a empresa.</p>
        <p>Evite objetivos genericos como "busco crescimento profissional". Em vez disso, mencione a area, seu nivel de experiencia e como pretende contribuir. Nosso gerador cria multiplas opcoes para voce escolher a que melhor se encaixa no seu perfil.</p>
      </section>
      <div className="mt-6 p-4 bg-primary-50 rounded-lg">
        <p className="text-sm text-gray-600"><strong>Veja tambem:</strong> <a href="/gerador-curriculo" className="text-primary-600 hover:underline">Gerador de Curriculo</a> · <a href="/analisador" className="text-primary-600 hover:underline">Analisador</a></p>
      </div>
    </div>
  )
}
