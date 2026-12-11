import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-bold text-white mb-3">CurriculoFacil</h3>
            <p className="text-sm text-gray-400">Ferramentas gratuitas para criar seu curriculo profissional online. Sem cadastro, sem complicacao.</p>
          </div>
          <div>
            <h3 className="font-bold text-white mb-3">Ferramentas</h3>
            <ul className="space-y-1 text-sm">
              <li><Link href="/gerador-curriculo" className="hover:text-white transition-colors">Gerador de Curriculo</Link></li>
              <li><Link href="/carta-apresentacao" className="hover:text-white transition-colors">Carta de Apresentacao</Link></li>
              <li><Link href="/analisador" className="hover:text-white transition-colors">Analisador de Curriculo</Link></li>
              <li><Link href="/gerador-objetivo" className="hover:text-white transition-colors">Objetivo Profissional</Link></li>
              <li><Link href="/foto-curriculo" className="hover:text-white transition-colors">Foto para Curriculo</Link></li>
              <li><Link href="/email-profissional" className="hover:text-white transition-colors">Email Profissional</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-white mb-3">Institucional</h3>
            <ul className="space-y-1 text-sm">
              <li><Link href="/blog" className="hover:text-white transition-colors">Blog</Link></li>
              <li><Link href="/sobre" className="hover:text-white transition-colors">Sobre</Link></li>
              <li><Link href="/privacidade" className="hover:text-white transition-colors">Privacidade</Link></li>
              <li><Link href="/termos" className="hover:text-white transition-colors">Termos</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-6">
          <p className="text-sm text-gray-400 mb-3">Nossos Sites</p>
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            <a href="https://calcula.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">CalculaFacil</a>
            <a href="https://pdf.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">PDFRapido</a>
            <a href="https://saude.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">SaudeFacil</a>
            <a href="https://qr.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">QRFacil</a>
            <a href="https://senha.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">SenhaSegura</a>
            <a href="https://converte.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">ConverteFacil</a>
            <a href="https://texto.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">TextoFacil</a>
            <a href="https://data.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">DataFacil</a>
            <a href="https://valida.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">ValidaFacil</a>
            <a href="https://cores.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">CoresFacil</a>
            <a href="https://jogos.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">JogosFacil</a>
            <a href="https://desconto.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">DescontoFacil</a>
            <a href="https://mapa.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">MapaFacil</a>
            <a href="https://timer.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">TimerFacil</a>
            <a href="https://audio.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">AudioFacil</a>
            <a href="https://sorteio.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">SorteioFacil</a>
            <a href="https://gerador.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">GeradorFacil</a>
            <a href="https://nota.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">NotaFacil</a>
            <a href="https://imagem.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">ImagemFacil</a>
            <a href="https://legenda-facil-kp2vwf7lg-inaels-projects-f2dcb9b7.vercel.app" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">LegendaFacil</a>
          
          </div>
        </div>
        <div className="border-t border-gray-800 mt-6 pt-4 text-center text-xs text-gray-500">
          &copy; {new Date().getFullYear()} CurriculoFacil. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  )
}
