import type { Metadata } from 'next'
import Breadcrumbs from '@/components/Breadcrumbs'

export const metadata: Metadata = {
  title: 'Politica de Privacidade - CurriculoFacil',
  description: 'Politica de privacidade do CurriculoFacil. Seus dados ficam no seu dispositivo.',
}

export default function Privacidade() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: 'Privacidade' }]} />
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Politica de Privacidade</h1>
      <div className="prose prose-sm text-gray-600 max-w-none space-y-4">
        <p><strong>Ultima atualizacao:</strong> Dezembro de 2026</p>
        <h2>1. Informacoes que coletamos</h2>
        <p>O CurriculoFacil nao coleta dados pessoais dos curriculos ou documentos que voce cria usando nossas ferramentas. Todo o processamento ocorre localmente no seu navegador (client-side).</p>
        <h2>2. Cookies e analiticos</h2>
        <p>Utilizamos cookies de terceiros para exibicao de anuncios (Google AdSense) e para analytics anonimos do site. Esses cookies nao identificam voce pessoalmente e nao tem acesso aos dados dos seus curriculos.</p>
        <h2>3. Armazenamento local</h2>
        <p>Algumas ferramentas podem usar o armazenamento local do navegador (localStorage) para salvar rascunhos temporarios. Esses dados ficam apenas no seu dispositivo e podem ser apagados limpando os dados do navegador.</p>
        <h2>4. Compartilhamento de dados</h2>
        <p>Nao compartilhamos, vendemos ou transferimos suas informacoes para terceiros. Os unicos servicos de terceiros presentes no site sao o Google AdSense (publicidade) e Google Analytics (metricas anonimas).</p>
        <h2>5. Seguranca</h2>
        <p>Como seus dados nao sao enviados para nossos servidores, o risco de vazamento e minimizado. Recomendamos manter seu navegador atualizado para melhor seguranca.</p>
        <h2>6. Seus direitos (LGPD)</h2>
        <p>Em conformidade com a Lei Geral de Protecao de Dados (LGPD), voce tem direito a acessar, corrigir e excluir seus dados. Como nao armazenamos dados pessoais em servidores, basta limpar o cache do navegador.</p>
        <h2>7. Contato</h2>
        <p>Para duvidas sobre privacidade: <strong>contato@curriculo.itbooster.com.br</strong></p>
      </div>
    </div>
  )
}
