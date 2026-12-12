import type { Metadata } from 'next'
import Breadcrumbs from '@/components/Breadcrumbs'

export const metadata: Metadata = {
  title: 'Termos de Uso - CurriculoFacil',
  description: 'Termos de uso do CurriculoFacil. Leia antes de utilizar nossas ferramentas.',
}

export default function Termos() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: 'Termos de Uso' }]} />
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Termos de Uso</h1>
      <div className="prose prose-sm text-gray-600 max-w-none space-y-4">
        <p><strong>Ultima atualizacao:</strong> Dezembro de 2026</p>
        <h2>1. Aceitacao dos termos</h2>
        <p>Ao utilizar o CurriculoFacil, voce concorda com estes termos de uso. Se nao concordar, nao utilize o site.</p>
        <h2>2. Descricao do servico</h2>
        <p>O CurriculoFacil oferece ferramentas gratuitas para criacao de curriculos, cartas de apresentacao e documentos profissionais. As ferramentas funcionam no navegador e nao requerem cadastro.</p>
        <h2>3. Uso adequado</h2>
        <p>Voce concorda em utilizar o site apenas para fins legais e de acordo com estes termos. E proibido usar as ferramentas para criar documentos falsos ou fraudulentos.</p>
        <h2>4. Propriedade intelectual</h2>
        <p>O layout, codigo-fonte e design do CurriculoFacil sao protegidos por direitos autorais. Os curriculos e documentos que voce cria sao de sua propriedade.</p>
        <h2>5. Isencao de responsabilidade</h2>
        <p>O CurriculoFacil e oferecido "como esta". Nao garantimos que as ferramentas resultem em contratacao. Os modelos e sugestoes sao referencias e devem ser adaptados por voce.</p>
        <h2>6. Disponibilidade</h2>
        <p>Nos esforamos para manter o site disponivel 24/7, mas nao garantimos disponibilidade ininterrupta. Podemos modificar ou descontinuar funcionalidades sem aviso previo.</p>
        <h2>7. Publicidade</h2>
        <p>O site exibe anuncios do Google AdSense para financiar a operacao. Os anuncios sao gerenciados pelo Google e seguem suas politicas.</p>
        <h2>8. Alteracoes nos termos</h2>
        <p>Podemos atualizar estes termos a qualquer momento. A data de atualizacao sera indicada no topo da pagina.</p>
        <h2>9. Contato</h2>
        <p>Duvidas sobre os termos: <strong>contato@curriculo.itbooster.com.br</strong></p>
      </div>
    </div>
  )
}
