import type { Metadata } from 'next'
import Breadcrumbs from '@/components/Breadcrumbs'
import MultiAd from '@/components/MultiAd'

export const metadata: Metadata = {
  title: 'Curriculo para TI: O Que Recrutadores Buscam em 2026',
  description: 'Dicas especificas para profissionais de tecnologia criarem curriculos que passam pela triagem. Stack, projetos, GitHub e mais.',
  keywords: ['curriculo ti', 'curriculo programador', 'curriculo desenvolvedor', 'curriculo tecnologia'],
}

export default function Post() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: 'Blog', href: '/blog' }, { label: 'Curriculo para TI' }]} />
      <article className="prose prose-sm max-w-none">
        <h1>Curriculo para TI: O Que Recrutadores Buscam</h1>
        <p className="text-gray-500 text-sm">Atualizado em dezembro de 2026 | 8 min de leitura</p>

        <p>O mercado de tecnologia em 2026 continua aquecido, mas a concorrencia por vagas em boas empresas e alta. Um curriculo de TI precisa ser diferente de um curriculo tradicional: recrutadores da area buscam sinais especificos que muitos candidatos ignoram. Neste artigo, vamos desvendar o que tech recruiters realmente olham e como estruturar seu curriculo para se destacar.</p>

        <MultiAd className="my-6" />

        <h2>Estrutura recomendada para TI</h2>
        <p>O curriculo de TI segue uma logica diferente de areas tradicionais. A ordem ideal e: dados pessoais (com LinkedIn e GitHub), resumo tecnico (3 linhas), stack de tecnologias, experiencia profissional (com resultados tecnicos), projetos pessoais, formacao e certificacoes. Note que projetos pessoais vem antes de formacao. Em TI, o que voce construiu importa mais do que onde voce estudou.</p>

        <h2>Resumo tecnico no lugar do objetivo</h2>
        <p>Em vez de um objetivo generico, use um resumo tecnico de 2-3 linhas que funcione como um "elevator pitch". Exemplo: "Desenvolvedor full-stack com 3 anos de experiencia em React, Node.js e PostgreSQL. Especializado em APIs REST de alta performance e microsservicos. Ultimo projeto: sistema de pagamentos processando 50k transacoes/dia."</p>

        <h2>Stack de tecnologias: seja especifico</h2>
        <p>Nao basta listar "Python" e "JavaScript". Detalhe frameworks, ferramentas e versoes quando relevante. Organize por categorias: linguagens, frameworks front-end, frameworks back-end, banco de dados, DevOps/cloud, ferramentas. Nao liste tecnologias que voce usou uma vez em um tutorial. Se nao consegue passar em uma entrevista tecnica sobre a tecnologia, nao coloque no curriculo.</p>
        <p>Exemplo eficiente: "Front-end: React 18, Next.js 14, TypeScript, Tailwind CSS | Back-end: Node.js, Express, NestJS, Python/FastAPI | Banco: PostgreSQL, Redis, MongoDB | Cloud: AWS (EC2, S3, Lambda, RDS), Docker, GitHub Actions".</p>

        <h2>Experiencia: fale de impacto tecnico</h2>
        <p>Recrutadores de TI querem ver impacto mensuravel. Nao diga apenas "desenvolvi APIs". Diga "desenvolvi 15 endpoints REST que reduziram o tempo de resposta de 800ms para 120ms, suportando 10k requisicoes/minuto". Metricas relevantes em TI incluem: performance (latencia, throughput), escala (usuarios, transacoes), disponibilidade (uptime), produtividade (reducao de deploy time) e qualidade (reducao de bugs em producao).</p>

        <MultiAd className="my-6" />

        <h2>GitHub e portfolio: seus melhores aliados</h2>
        <p>Um perfil ativo no GitHub vale mais que muitas linhas no curriculo. Mantenha seus melhores projetos com README bem escrito, codigo limpo e commits organizados. Se nao pode mostrar codigo do trabalho (NDA), crie projetos pessoais que demonstrem as mesmas habilidades. Um CRUD nao impressiona ninguem, mas um sistema completo com autenticacao, testes e deploy automatizado mostra maturidade.</p>
        <p>Para front-end, tenha um portfolio online. Pode ser simples: Next.js com SSG hospedado no Vercel ou Cloudflare Pages. Mostre 3-5 projetos com descricao, tecnologias usadas, prints e link para acessar ao vivo.</p>

        <h2>Certificacoes que fazem diferenca</h2>
        <p>Nem toda certificacao importa. As que realmente pesam em 2026: AWS Solutions Architect, AWS Developer Associate, Google Cloud Professional, Kubernetes (CKA/CKAD), Terraform Associate e certificacoes de seguranca (CompTIA Security+, OSCP). Para desenvolvimento, certificacoes importam menos que projetos concretos. Para infra, cloud e seguranca, certificacoes sao praticamente obrigatorias.</p>

        <h2>Palavras-chave e ATS</h2>
        <p>Muitas empresas de tecnologia usam sistemas ATS para filtrar curriculos. Certifique-se de que as palavras-chave da descricao da vaga aparecem no seu curriculo. Se a vaga pede "React", "TypeScript" e "AWS", essas palavras precisam estar la. Mas nao faca keyword stuffing. Integre naturalmente no texto.</p>

        <h2>O que NAO colocar</h2>
        <ul>
          <li>Barras de habilidade (5 estrelas em Python? O que isso significa?)</li>
          <li>Foto (incomum em TI e pode causar vies inconsciente)</li>
          <li>Idade ou data de nascimento (desnecessario)</li>
          <li>Tecnologias obsoletas (jQuery, PHP 5, Flash)</li>
          <li>"Informatica avancada" (todos em TI tem isso)</li>
        </ul>

        <h2>Formato e envio</h2>
        <p>Uma pagina. PDF. Fonte legivel. Sem cores extravagantes. Muitos devs erram tentando fazer um curriculo "criativo" em HTML/CSS. Para vagas via plataforma, o PDF simples funciona melhor. Se a empresa pede candidatura por email, use nossos <a href="/email-profissional">Modelos de Email Profissional</a> para causar uma boa primeira impressao.</p>

        <p>Crie seu curriculo de TI agora com nosso <a href="/gerador-curriculo">Gerador de Curriculo</a>. E gratuito, sem cadastro e gera o PDF em segundos.</p>
      
        {/* Ferramentas relacionadas */}
        <div className="mt-8 p-6 bg-primary-50 rounded-xl border border-primary-200">
          <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-3">Explore outras ferramentas gratuitas</h3>
          <div className="flex flex-wrap gap-2">
            <a href="https://texto-facil-9h3.pages.dev" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-sm text-primary-600 hover:underline transition-colors">
              TextoFacil <span className="text-gray-400">- Ferramentas de texto</span>
            </a>
            <a href="https://pdf-rapido.pages.dev" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-sm text-primary-600 hover:underline transition-colors">
              PDFRapido <span className="text-gray-400">- Converta para PDF</span>
            </a>
            <a href="https://imagem-facil.pages.dev" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-sm text-primary-600 hover:underline transition-colors">
              ImagemFacil <span className="text-gray-400">- Editor de imagens</span>
            </a>
          </div>
        </div>
      </article>
      <div className="mt-8 p-4 bg-primary-50 rounded-lg">
        <p className="text-sm text-gray-600"><strong>Ferramentas gratuitas:</strong> <a href="/gerador-curriculo" className="text-primary-600 hover:underline">Criar Curriculo</a> · <a href="/analisador" className="text-primary-600 hover:underline">Analisar Curriculo</a></p>
      </div>
    </div>
  )
}
