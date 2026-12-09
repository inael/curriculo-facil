import type { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumbs from '@/components/Breadcrumbs'
import MultiAd from '@/components/MultiAd'

export const metadata: Metadata = {
  title: 'Blog - Dicas de Curriculo e Carreira | CurriculoFacil',
  description: 'Artigos e dicas para criar curriculos profissionais, se preparar para entrevistas e conseguir seu proximo emprego.',
}

const posts = [
  { slug: 'como-fazer-curriculo-perfeito', title: 'Como Fazer um Curriculo Perfeito em 2026', desc: 'Guia completo com passo a passo para criar um curriculo que chama atencao dos recrutadores.' },
  { slug: 'objetivo-profissional-exemplos', title: '30 Exemplos de Objetivo Profissional para Curriculo', desc: 'Modelos prontos de objetivo profissional para diferentes areas e niveis de experiencia.' },
  { slug: 'erros-comuns-curriculo', title: '15 Erros que Eliminam seu Curriculo na Triagem', desc: 'Descubra os erros mais comuns que fazem recrutadores descartarem curriculos em segundos.' },
  { slug: 'primeiro-emprego-curriculo', title: 'Curriculo para Primeiro Emprego: Guia Completo', desc: 'Como criar um curriculo atrativo mesmo sem experiencia profissional.' },
  { slug: 'curriculo-para-ti', title: 'Curriculo para TI: O Que Recrutadores Buscam', desc: 'Dicas especificas para profissionais de tecnologia destacarem suas habilidades.' },
]

export default function Blog() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: 'Blog' }]} />
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Blog - Dicas de Curriculo e Carreira</h1>
      <div className="space-y-6">
        {posts.map(p => (
          <Link key={p.slug} href={`/blog/${p.slug}`} className="block bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <h2 className="text-xl font-bold text-gray-800 mb-2">{p.title}</h2>
            <p className="text-gray-500 text-sm">{p.desc}</p>
            <span className="text-primary-600 text-sm font-medium mt-2 inline-block">Ler artigo &rarr;</span>
          </Link>
        ))}
      </div>
      <MultiAd className="my-8" />
    </div>
  )
}
