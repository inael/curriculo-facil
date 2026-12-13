import Link from 'next/link'

const sisterSites = [
  { name: 'SenhaSegura', href: 'https://senha.itbooster.com.br' },
  { name: 'AudioFacil', href: 'https://audio.itbooster.com.br' },
  { name: 'CalculaFacil', href: 'https://calcula.itbooster.com.br' },
  { name: 'ConverteFacil', href: 'https://converte.itbooster.com.br' },
  { name: 'CoresFacil', href: 'https://cores.itbooster.com.br' },
  { name: 'DataFacil', href: 'https://data.itbooster.com.br' },
  { name: 'DescontoFacil', href: 'https://desconto.itbooster.com.br' },
  { name: 'GeradorFacil', href: 'https://gerador.itbooster.com.br' },
  { name: 'ImagemFacil', href: 'https://imagem.itbooster.com.br' },
  { name: 'JogosFacil', href: 'https://jogos.itbooster.com.br' },
  { name: 'LegendaFacil', href: 'https://legenda.itbooster.com.br' },
  { name: 'MapaFacil', href: 'https://mapa.itbooster.com.br' },
  { name: 'NotaFacil', href: 'https://nota.itbooster.com.br' },
  { name: 'PDFRapido', href: 'https://pdf.itbooster.com.br' },
  { name: 'QRFacil', href: 'https://qr.itbooster.com.br' },
  { name: 'SaudeFacil', href: 'https://saude.itbooster.com.br' },
  { name: 'SorteioFacil', href: 'https://sorteio.itbooster.com.br' },
  { name: 'TextoFacil', href: 'https://texto.itbooster.com.br' },
  { name: 'TimerFacil', href: 'https://timer.itbooster.com.br' },
  { name: 'ValidaFacil', href: 'https://valida.itbooster.com.br' },
]

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-100 mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-600 to-blue-600 flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <span className="font-bold text-gray-900">CurriculoFacil</span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">Ferramentas gratuitas para criar seu curriculo profissional online. Sem cadastro, sem complicacao.</p>
          </div>

          {/* Ferramentas */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Ferramentas</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/gerador-curriculo" className="text-gray-500 hover:text-indigo-600 transition-colors">Gerador de Curriculo</Link></li>
              <li><Link href="/carta-apresentacao" className="text-gray-500 hover:text-indigo-600 transition-colors">Carta de Apresentacao</Link></li>
              <li><Link href="/analisador" className="text-gray-500 hover:text-indigo-600 transition-colors">Analisador de Curriculo</Link></li>
              <li><Link href="/gerador-objetivo" className="text-gray-500 hover:text-indigo-600 transition-colors">Objetivo Profissional</Link></li>
              <li><Link href="/foto-curriculo" className="text-gray-500 hover:text-indigo-600 transition-colors">Foto para Curriculo</Link></li>
              <li><Link href="/email-profissional" className="text-gray-500 hover:text-indigo-600 transition-colors">Email Profissional</Link></li>
            </ul>
          </div>

          {/* Institucional */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Institucional</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/blog" className="text-gray-500 hover:text-indigo-600 transition-colors">Blog</Link></li>
              <li><Link href="/sobre" className="text-gray-500 hover:text-indigo-600 transition-colors">Sobre</Link></li>
              <li><Link href="/privacidade" className="text-gray-500 hover:text-indigo-600 transition-colors">Privacidade</Link></li>
              <li><Link href="/termos" className="text-gray-500 hover:text-indigo-600 transition-colors">Termos de Uso</Link></li>
            </ul>
          </div>

          {/* Mais ferramentas */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Mais ferramentas</h3>
            <div className="flex flex-wrap gap-1.5">
              {sisterSites.map(s => (
                <a key={s.href} href={s.href} target="_blank" rel="noopener" className="inline-block bg-gray-100 text-gray-600 rounded-full px-3 py-1 text-xs font-medium hover:bg-indigo-50 hover:text-indigo-600 transition-colors">
                  {s.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-400">&copy; {new Date().getFullYear()} CurriculoFacil. Todos os direitos reservados.</p>
          <p className="text-xs text-gray-400">Feito com cuidado por <a href="https://itbooster.com.br" target="_blank" rel="noopener" className="text-indigo-500 hover:text-indigo-600 transition-colors">IT Booster</a></p>
        </div>
      </div>
    </footer>
  )
}
