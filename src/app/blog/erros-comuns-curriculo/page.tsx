import type { Metadata } from 'next'
import Breadcrumbs from '@/components/Breadcrumbs'
import MultiAd from '@/components/MultiAd'

export const metadata: Metadata = {
  title: '15 Erros que Eliminam seu Curriculo na Triagem',
  description: 'Descubra os erros mais comuns que fazem recrutadores descartarem curriculos em segundos e como evita-los.',
  keywords: ['erros curriculo', 'curriculo reprovado', 'erros comuns curriculo'],
}

export default function Post() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: 'Blog', href: '/blog' }, { label: 'Erros Comuns' }]} />
      <article className="prose prose-sm max-w-none">
        <h1>15 Erros que Eliminam seu Curriculo na Triagem</h1>
        <p className="text-gray-500 text-sm">Atualizado em dezembro de 2026 | 7 min de leitura</p>

        <p>Voce sabia que recrutadores gastam em media apenas 7 segundos na primeira analise de um curriculo? Em processos seletivos concorridos, qualquer erro pode ser motivo de eliminacao imediata. Compilamos os 15 erros mais comuns que fazem curriculos irem direto para a lixeira e como voce pode evitar cada um deles.</p>

        <MultiAd className="my-6" />

        <h2>Erros de conteudo</h2>

        <h3>1. Objetivo profissional generico</h3>
        <p>"Busco uma oportunidade de crescimento profissional" nao diz nada ao recrutador. Seja especifico: mencione a area, o cargo e como voce pode contribuir. Um objetivo personalizado mostra que voce pesquisou a vaga e tem clareza sobre sua carreira.</p>

        <h3>2. Listar tarefas em vez de resultados</h3>
        <p>"Responsavel pelo atendimento ao cliente" e uma descricao de cargo, nao uma realizacao. Transforme em resultado: "Atendi 150+ clientes/mes com indice de satisfacao de 95%". Numeros e metricas comprovam seu impacto real.</p>

        <h3>3. Incluir informacoes irrelevantes</h3>
        <p>Numero de CPF, titulo de eleitor, referencias pessoais e hobbies sem relacao com a vaga ocupam espaco precioso. Inclua apenas informacoes que agreguem valor para o recrutador tomar a decisao de te chamar.</p>

        <h3>4. Mentir ou exagerar qualificacoes</h3>
        <p>Colocar "ingles fluente" quando voce tem nivel intermediario e arriscado. Muitas empresas testam idiomas na entrevista. Seja honesto: e melhor impressionar positivamente na entrevista do que decepcionar.</p>

        <h3>5. Curriculo sem foco</h3>
        <p>Listar experiencias em areas completamente diferentes sem um fio condutor confunde o recrutador. Se voce tem experiencias diversas, destaque apenas as relevantes para a vaga ou agrupe por competencias transferiveis.</p>

        <MultiAd className="my-6" />

        <h2>Erros de formatacao</h2>

        <h3>6. Mais de 2 paginas</h3>
        <p>Para a maioria dos profissionais, 1 pagina e suficiente. Duas paginas so se justificam com mais de 10 anos de experiencia relevante. Tres paginas ou mais? O recrutador provavelmente nem vai ler tudo.</p>

        <h3>7. Fonte ilegivel ou tamanho inadequado</h3>
        <p>Fontes decorativas, tamanho menor que 10pt ou texto muito condensado dificultam a leitura. Use fontes classicas (Arial, Calibri, Helvetica) em tamanho 10-12pt com espacamento confortavel.</p>

        <h3>8. Excesso de cores e graficos</h3>
        <p>Curriculos com cores vibrantes, barras de habilidades e infograficos podem parecer modernos, mas atrapalham a leitura rapida e confundem sistemas ATS. Mantenha a sobriedade: no maximo uma cor de destaque alem do preto.</p>

        <h3>9. Enviar em formato Word editavel</h3>
        <p>Arquivos .doc ou .docx podem perder a formatacao no computador do recrutador. Sempre envie em PDF. Se a empresa pedir outro formato, envie ambos.</p>

        <h3>10. Nome do arquivo generico</h3>
        <p>"curriculo.pdf" ou "documento-1.pdf" nao ajuda. Use "Nome-Sobrenome-Curriculo.pdf". Se o recrutador baixar varios curriculos, conseguira encontrar o seu facilmente.</p>

        <h2>Erros de comunicacao</h2>

        <h3>11. Erros de portugues</h3>
        <p>Erros gramaticais e de ortografia sao o motivo numero 1 de eliminacao imediata. Revisem cuidadosamente. Use ferramentas de correcao. Peca para alguem ler antes de enviar. Um erro de acento pode custar a vaga.</p>

        <h3>12. Email nao profissional</h3>
        <p>gatinha_linda@, futeboleiro10@ ou xXxDarKxXx@ passam uma impressao pessima. Crie um email no formato nome.sobrenome@ se ainda nao tem. E gratuito e faz toda diferenca.</p>

        <h3>13. Foto inadequada</h3>
        <p>Selfie, foto de festa, foto cortada ou foto com outras pessoas. Se a vaga pede foto, use uma profissional com fundo neutro. Use nosso <a href="/foto-curriculo">Editor de Foto para Curriculo</a> para ajustar sua foto no formato correto.</p>

        <h3>14. Nao adaptar para cada vaga</h3>
        <p>Enviar o mesmo curriculo para todas as vagas reduz drasticamente suas chances. Adapte o objetivo, destaque experiencias relevantes e use palavras-chave da descricao da vaga.</p>

        <h3>15. Nao incluir dados de contato atualizados</h3>
        <p>Pode parecer basico, mas muitos candidatos esquecem de atualizar o telefone ou email. Confira se todos os dados estao corretos antes de cada envio. Um telefone desatualizado e uma vaga perdida.</p>

        <h2>Como evitar esses erros</h2>
        <p>Use nosso <a href="/analisador">Analisador de Curriculo</a> para verificar automaticamente se seu curriculo tem os elementos essenciais. A ferramenta avalia 10 criterios e indica o que pode ser melhorado. E gratuito e funciona direto no navegador.</p>
      </article>
      <div className="mt-8 p-4 bg-primary-50 rounded-lg">
        <p className="text-sm text-gray-600"><strong>Ferramentas gratuitas:</strong> <a href="/analisador" className="text-primary-600 hover:underline">Analisar Curriculo</a> · <a href="/gerador-curriculo" className="text-primary-600 hover:underline">Criar Curriculo</a></p>
      </div>
    </div>
  )
}
