import type { Metadata } from 'next'
import Breadcrumbs from '@/components/Breadcrumbs'
import MultiAd from '@/components/MultiAd'

export const metadata: Metadata = {
  title: 'Como Fazer um Curriculo Perfeito em 2026 - Guia Completo',
  description: 'Aprenda passo a passo como criar um curriculo profissional que chama atencao dos recrutadores. Dicas atualizadas para 2026.',
  keywords: ['como fazer curriculo', 'curriculo perfeito', 'modelo de curriculo', 'curriculo profissional'],
}

export default function Post() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: 'Blog', href: '/blog' }, { label: 'Curriculo Perfeito' }]} />
      <article className="prose prose-sm max-w-none">
        <h1>Como Fazer um Curriculo Perfeito em 2026</h1>
        <p className="text-gray-500 text-sm">Atualizado em dezembro de 2026 | 8 min de leitura</p>

        <p>Criar um curriculo profissional e o primeiro passo para conquistar a vaga dos seus sonhos. Em um mercado de trabalho cada vez mais competitivo, ter um documento bem estruturado pode ser a diferenca entre ser chamado para uma entrevista ou ser eliminado na triagem inicial. Neste guia completo, voce vai aprender exatamente como montar um curriculo que destaca suas qualificacoes e impressiona os recrutadores.</p>

        <MultiAd className="my-6" />

        <h2>1. Dados pessoais: o basico bem feito</h2>
        <p>Comece com seus dados de contato essenciais: nome completo, telefone com DDD, email profissional e cidade/estado. Inclua seu perfil do LinkedIn se estiver atualizado. Evite informacoes desnecessarias como numero de documentos, estado civil ou endereco completo. Recrutadores nao precisam dessas informacoes na triagem inicial e elas ocupam espaco valioso.</p>
        <p>Use um email profissional, preferencialmente no formato nome.sobrenome@gmail.com. Emails como gatinho123@ ou jogador_fut@ passam uma impressao pouco profissional e podem eliminar seu curriculo antes mesmo de ser lido.</p>

        <h2>2. Objetivo profissional: direto e especifico</h2>
        <p>O objetivo profissional deve ter no maximo 2-3 linhas e ser especifico para a vaga. Evite frases genericas como "busco crescimento profissional". Em vez disso, mencione a area, seu nivel e como pretende contribuir. Por exemplo: "Atuar como analista de marketing digital pleno, aplicando experiencia em SEO e gestao de trafego para aumentar a presenca online da empresa".</p>
        <p>Se voce esta se candidatando a vagas diferentes, adapte o objetivo para cada uma. Um objetivo generico mostra falta de foco e pode prejudicar sua candidatura. Use nosso <a href="/gerador-objetivo">Gerador de Objetivo Profissional</a> para criar opcoes personalizadas.</p>

        <h2>3. Experiencia profissional: resultados, nao tarefas</h2>
        <p>Liste suas experiencias da mais recente para a mais antiga (ordem cronologica inversa). Para cada posicao, inclua: nome da empresa, cargo, periodo e 3-5 realizacoes principais. O segredo e focar em resultados, nao em tarefas. Compare: "Responsavel pelo atendimento ao cliente" versus "Reduzi o tempo medio de atendimento em 30%, aumentando a satisfacao do cliente de 7.2 para 9.1".</p>
        <p>Use verbos de acao no inicio de cada item: implementei, gerenciei, desenvolvi, aumentei, reduzi, otimizei. Sempre que possivel, inclua numeros e metricas que comprovem seus resultados. Recrutadores adoram dados concretos porque mostram o impacto real do seu trabalho.</p>

        <h2>4. Formacao academica</h2>
        <p>Inclua seu nivel mais alto de formacao, nome da instituicao, curso e ano de conclusao (ou previsao). Se voce e recem-formado, pode detalhar mais: TCC relevante, intercambio, premiacoes academicas. Para profissionais experientes, a formacao pode ser mais resumida, ja que a experiencia profissional tem mais peso.</p>
        <p>Cursos complementares, certificacoes e especializacoes podem ir em uma secao separada. Priorize aqueles que sao relevantes para a vaga. Um curso de Excel avancado faz diferenca para uma vaga administrativa, mas nao para uma vaga de programador.</p>

        <MultiAd className="my-6" />

        <h2>5. Habilidades: tecnicas e comportamentais</h2>
        <p>Divida suas habilidades em duas categorias: tecnicas (hard skills) e comportamentais (soft skills). Habilidades tecnicas incluem ferramentas, softwares, idiomas e metodologias. Habilidades comportamentais incluem lideranca, comunicacao, resolucao de problemas e trabalho em equipe.</p>
        <p>Nao liste mais de 8-10 habilidades. Priorize aquelas que aparecem na descricao da vaga. Muitos sistemas de triagem automatica (ATS) buscam palavras-chave especificas, entao usar os mesmos termos da vaga aumenta suas chances de passar pela triagem.</p>

        <h2>6. Formatacao: limpo e escaneavel</h2>
        <p>Recrutadores gastam em media 7 segundos na primeira leitura de um curriculo. Por isso, a formatacao e crucial. Use uma fonte profissional (Arial, Calibri ou similar), tamanho 10-12pt, margens de 2cm e espacamento adequado. Evite cores excessivas, graficos desnecessarios e fontes decorativas.</p>
        <p>O curriculo ideal tem 1-2 paginas. Para profissionais com menos de 10 anos de experiencia, 1 pagina e suficiente. Use nosso <a href="/gerador-curriculo">Gerador de Curriculo</a> para criar um documento com formatacao profissional em minutos.</p>

        <h2>7. Revisao final</h2>
        <p>Antes de enviar, revise cuidadosamente. Erros de portugues sao o motivo numero 1 de eliminacao na triagem. Peca para alguem revisar tambem. Salve sempre em PDF para manter a formatacao. Use nosso <a href="/analisador">Analisador de Curriculo</a> para verificar se seu curriculo esta completo e bem estruturado.</p>

        <h2>Dicas extras para 2026</h2>
        <p>O mercado de trabalho em 2026 valoriza cada vez mais habilidades digitais e adaptabilidade. Mencione experiencia com ferramentas de inteligencia artificial, trabalho remoto e metodologias ageis se aplicavel. Inclua seu LinkedIn sempre atualizado e considere adicionar um portfolio online se sua area permitir.</p>
        <p>Lembre-se: o curriculo e sua primeira impressao. Invista tempo para criar um documento que realmente represente suas qualificacoes e diferenciais. Com as dicas deste guia e as ferramentas gratuitas do CurriculoFacil, voce esta pronto para dar o proximo passo na sua carreira.</p>
      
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
        <p className="text-sm text-gray-600"><strong>Ferramentas gratuitas:</strong> <a href="/gerador-curriculo" className="text-primary-600 hover:underline">Criar Curriculo</a> · <a href="/analisador" className="text-primary-600 hover:underline">Analisar Curriculo</a> · <a href="/gerador-objetivo" className="text-primary-600 hover:underline">Gerar Objetivo</a></p>
      </div>
    </div>
  )
}
