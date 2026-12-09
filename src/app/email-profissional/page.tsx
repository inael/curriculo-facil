import type { Metadata } from 'next'
import Breadcrumbs from '@/components/Breadcrumbs'
import EmailClient from './EmailClient'
import MultiAd from '@/components/MultiAd'

export const metadata: Metadata = {
  title: 'Modelos de Email Profissional para Enviar Curriculo',
  description: 'Templates prontos de email profissional para enviar curriculo, agradecer entrevista e follow-up. Copie e personalize.',
  keywords: ['email profissional', 'email enviar curriculo', 'modelo email entrevista'],
}

export default function Page() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: 'Email Profissional' }]} />
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Modelos de Email Profissional</h1>
      <p className="text-gray-500 mb-6">Escolha um template, personalize e copie. Pronto para enviar com seu curriculo.</p>
      <EmailClient />
      <MultiAd className="my-8" />
      <section className="prose prose-sm text-gray-600 max-w-none mt-8">
        <h2>Dicas para email profissional</h2>
        <p>O assunto do email deve conter seu nome completo e a vaga pretendida. No corpo, seja breve: apresente-se em uma linha, destaque 1-2 qualificacoes relevantes e informe que o curriculo esta em anexo. Finalize com seus dados de contato.</p>
        <p>Evite erros de portugues, emojis e informalidades. Use um endereco de email profissional (nome.sobrenome). Envie o curriculo em PDF, nunca em Word editavel.</p>
      </section>
      <div className="mt-6 p-4 bg-primary-50 rounded-lg">
        <p className="text-sm text-gray-600"><strong>Veja tambem:</strong> <a href="/gerador-curriculo" className="text-primary-600 hover:underline">Gerador de Curriculo</a> · <a href="/carta-apresentacao" className="text-primary-600 hover:underline">Carta de Apresentacao</a></p>
      </div>
    </div>
  )
}
