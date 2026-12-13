import Link from 'next/link'

const sisterSites = [
  { name: 'CalculaFacil', href: 'https://calcula.itbooster.com.br' },
  { name: 'PDFRapido', href: 'https://pdf.itbooster.com.br' },
  { name: 'SaudeFacil', href: 'https://saude.itbooster.com.br' },
  { name: 'QRFacil', href: 'https://qr.itbooster.com.br' },
  { name: 'SenhaSegura', href: 'https://senha.itbooster.com.br' },
  { name: 'ConverteFacil', href: 'https://converte.itbooster.com.br' },
  { name: 'TextoFacil', href: 'https://texto.itbooster.com.br' },
  { name: 'DataFacil', href: 'https://data.itbooster.com.br' },
  { name: 'ValidaFacil', href: 'https://valida.itbooster.com.br' },
  { name: 'CoresFacil', href: 'https://cores.itbooster.com.br' },
  { name: 'JogosFacil', href: 'https://jogos.itbooster.com.br' },
  { name: 'DescontoFacil', href: 'https://desconto.itbooster.com.br' },
  { name: 'MapaFacil', href: 'https://mapa.itbooster.com.br' },
  { name: 'TimerFacil', href: 'https://timer.itbooster.com.br' },
  { name: 'AudioFacil', href: 'https://audio.itbooster.com.br' },
  { name: 'SorteioFacil', href: 'https://sorteio.itbooster.com.br' },
  { name: 'GeradorFacil', href: 'https://gerador.itbooster.com.br' },
  { name: 'NotaFacil', href: 'https://nota.itbooster.com.br' },
  { name: 'ImagemFacil', href: 'https://imagem.itbooster.com.br' },
  { name: 'LegendaFacil', href: 'https://legenda.itbooster.com.br' },
]

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-100 mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <h3 className="font-bold text-gray-900 mb-3 text-lg">CurriculoFacil</h3>
            <p className="text-sm text-gray-500 leading-relaxed">Ferramentas gratuitas para criar seu curriculo profissional online. Sem cadastro, sem complicacao.</p>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Ferramentas</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/gerador-curriculo" className="text-gray-500 hover:text-gray-700 transition-colors">Gerador de Curriculo</Link></li>
              <li><Link href="/carta-apresentacao" className="text-gray-500 hover:text-gray-700 transition-colors">Carta de Apresentacao</Link></li>
              <li><Link href="/analisador" className="text-gray-500 hover:text-gray-700 transition-colors">Analisador de Curriculo</Link></li>
              <li><Link href="/gerador-objetivo" className="text-gray-500 hover:text-gray-700 transition-colors">Objetivo Profissional</Link></li>
              <li><Link href="/foto-curriculo" className="text-gray-500 hover:text-gray-700 transition-colors">Foto para Curriculo</Link></li>
              <li><Link href="/email-profissional" className="text-gray-500 hover:text-gray-700 transition-colors">Email Profissional</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Institucional</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/blog" className="text-gray-500 hover:text-gray-700 transition-colors">Blog</Link></li>
              <li><Link href="/sobre" className="text-gray-500 hover:text-gray-700 transition-colors">Sobre</Link></li>
              <li><Link href="/privacidade" className="text-gray-500 hover:text-gray-700 transition-colors">Privacidade</Link></li>
              <li><Link href="/termos" className="text-gray-500 hover:text-gray-700 transition-colors">Termos</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-10 pt-8">
          <p className="text-sm font-medium text-gray-700 mb-3">Nossos Sites</p>
          <div className="flex flex-wrap gap-x-3 gap-y-1.5">
            {sisterSites.map(s => (
              <a key={s.href} href={s.href} target="_blank" rel="noopener" className="text-xs text-gray-400 hover:text-blue-600 transition-colors">{s.name}</a>
            ))}
          </div>
        </div>

        <div className="border-t border-gray-200 mt-6 pt-5 text-center">
          <p className="text-xs text-gray-400">&copy; {new Date().getFullYear()} CurriculoFacil. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
