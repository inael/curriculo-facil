import type { Metadata } from 'next'
import Breadcrumbs from '@/components/Breadcrumbs'
import FotoClient from './FotoClient'
import MultiAd from '@/components/MultiAd'

export const metadata: Metadata = {
  title: 'Foto para Curriculo - Recorte e Ajuste Online Gratis',
  description: 'Recorte sua foto no formato ideal para curriculo. Formato 3x4 ou circular. Ajuste brilho e contraste. Gratis e sem cadastro.',
  keywords: ['foto curriculo', 'foto 3x4 online', 'recortar foto curriculo', 'foto profissional'],
}

export default function Page() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: 'Foto para Curriculo' }]} />
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Foto para Curriculo</h1>
      <p className="text-gray-500 mb-6">Faca upload da sua foto, recorte no formato 3x4 e ajuste brilho e contraste.</p>
      <FotoClient />
      <MultiAd className="my-8" />
      <section className="prose prose-sm text-gray-600 max-w-none mt-8">
        <h2>Dicas para foto de curriculo</h2>
        <p>Uma boa foto de curriculo deve ter fundo claro e neutro, iluminacao adequada e enquadramento do rosto e ombros. Use roupas profissionais adequadas a sua area. Evite selfies, fotos de festas ou com outras pessoas.</p>
        <p>O formato 3x4 e o mais usado em curriculos brasileiros. Nossa ferramenta permite recortar no formato correto e ajustar brilho e contraste para melhorar a aparencia da foto.</p>
      </section>
      <div className="mt-6 p-4 bg-primary-50 rounded-lg">
        <p className="text-sm text-gray-600"><strong>Veja tambem:</strong> <a href="/gerador-curriculo" className="text-primary-600 hover:underline">Gerador de Curriculo</a> · <a href="/carta-apresentacao" className="text-primary-600 hover:underline">Carta de Apresentacao</a></p>
      </div>
    </div>
  )
}
