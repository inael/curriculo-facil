import type { Metadata } from 'next'
import Breadcrumbs from '@/components/Breadcrumbs'

export const metadata: Metadata = {
  title: 'Sobre o CurriculoFacil - Ferramentas Gratuitas para Curriculo',
  description: 'Conheca o CurriculoFacil: ferramentas gratuitas e sem cadastro para criar curriculos profissionais.',
}

export default function Sobre() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: 'Sobre' }]} />
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Sobre o CurriculoFacil</h1>
      <div className="prose prose-sm text-gray-600 max-w-none space-y-4">
        <p>O CurriculoFacil e uma plataforma 100% gratuita e sem cadastro criada para ajudar profissionais brasileiros a construir curriculos de qualidade. Sabemos que muitas pessoas perdem oportunidades de emprego por nao ter um curriculo bem estruturado e visualmente profissional.</p>
        <p>Nossas ferramentas foram desenvolvidas para serem simples, rapidas e acessiveis. Tudo funciona diretamente no seu navegador, sem necessidade de instalar programas ou criar contas. Seus dados ficam apenas no seu dispositivo.</p>
        <h2>Nossas ferramentas</h2>
        <ul>
          <li><strong>Gerador de Curriculo</strong> - Crie curriculos profissionais com 3 modelos diferentes</li>
          <li><strong>Carta de Apresentacao</strong> - Gere cartas personalizadas para cada vaga</li>
          <li><strong>Analisador de Curriculo</strong> - Avalie a qualidade do seu curriculo com 10 criterios</li>
          <li><strong>Objetivo Profissional</strong> - Textos prontos e personalizaveis</li>
          <li><strong>Foto para Curriculo</strong> - Recorte e ajuste sua foto no formato correto</li>
          <li><strong>Email Profissional</strong> - Templates de email para enviar curriculo</li>
        </ul>
        <h2>Privacidade</h2>
        <p>Nenhum dado e enviado para servidores. Todo o processamento acontece no seu navegador. Nao coletamos informacoes pessoais dos curriculos criados.</p>
        <h2>Contato</h2>
        <p>Duvidas ou sugestoes? Entre em contato pelo email <strong>contato@curriculo.itbooster.com.br</strong>.</p>
      </div>
    </div>
  )
}
