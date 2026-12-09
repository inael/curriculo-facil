'use client'
import { useState } from 'react'

interface Resultado { item: string; ok: boolean; dica: string }

export default function AnalisadorClient() {
  const [texto, setTexto] = useState('')
  const [resultados, setResultados] = useState<Resultado[]>([])
  const [pontuacao, setPontuacao] = useState(0)

  const analisar = () => {
    const t = texto.toLowerCase()
    const checks: Resultado[] = [
      { item: 'Email de contato', ok: /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/.test(t), dica: 'Inclua seu email de contato para que recrutadores possam entrar em contato.' },
      { item: 'Telefone', ok: /\(\d{2}\)\s?\d{4,5}[-.\s]?\d{4}/.test(t) || /\d{10,11}/.test(t), dica: 'Adicione um numero de telefone com DDD.' },
      { item: 'Objetivo profissional', ok: /objetivo/.test(t), dica: 'Adicione um objetivo profissional claro e conciso no inicio do curriculo.' },
      { item: 'Experiencia profissional', ok: /experi[eê]ncia/.test(t) || /empresa/.test(t) || /cargo/.test(t), dica: 'Detalhe suas experiencias profissionais com empresa, cargo e periodo.' },
      { item: 'Formacao academica', ok: /forma[cç][aã]o/.test(t) || /universidade/.test(t) || /faculdade/.test(t) || /gradua/.test(t), dica: 'Inclua sua formacao academica com instituicao e curso.' },
      { item: 'Habilidades', ok: /habilidade/.test(t) || /compet[eê]ncia/.test(t) || /skill/.test(t), dica: 'Liste suas habilidades tecnicas e comportamentais.' },
      { item: 'Verbos de acao', ok: /desenvolv/.test(t) || /gerenci/.test(t) || /implement/.test(t) || /lider/.test(t) || /criei/.test(t), dica: 'Use verbos de acao ao descrever experiencias: desenvolveu, implementou, liderou, etc.' },
      { item: 'Tamanho adequado', ok: texto.length > 500 && texto.length < 5000, dica: texto.length < 500 ? 'Curriculo muito curto. Adicione mais detalhes.' : texto.length > 5000 ? 'Curriculo muito longo. Resuma para no maximo 2 paginas.' : '' },
      { item: 'Idiomas', ok: /idioma/.test(t) || /ingl[eê]s/.test(t) || /espanhol/.test(t) || /franc[eê]s/.test(t), dica: 'Mencione idiomas que domina com nivel de proficiencia.' },
      { item: 'LinkedIn ou portfolio', ok: /linkedin/.test(t) || /github/.test(t) || /portfolio/.test(t) || /behance/.test(t), dica: 'Inclua link do LinkedIn ou portfolio para complementar seu curriculo.' },
    ]
    setResultados(checks)
    setPontuacao(Math.round((checks.filter(c => c.ok).length / checks.length) * 100))
  }

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
        <textarea value={texto} onChange={e => setTexto(e.target.value)} rows={10} placeholder="Cole o texto do seu curriculo aqui..." className="w-full border rounded-lg px-3 py-2 text-sm resize-y" />
        <button onClick={analisar} disabled={texto.length < 50} className="mt-4 w-full bg-primary-600 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 disabled:opacity-50 transition-colors">Analisar Curriculo</button>
      </div>
      {resultados.length > 0 && (
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <div className="flex items-center gap-4 mb-6">
            <div className={`w-20 h-20 rounded-full flex items-center justify-center text-2xl font-bold text-white ${pontuacao >= 70 ? 'bg-green-500' : pontuacao >= 40 ? 'bg-yellow-500' : 'bg-red-500'}`}>{pontuacao}%</div>
            <div>
              <h3 className="font-bold text-lg">{pontuacao >= 70 ? 'Bom curriculo!' : pontuacao >= 40 ? 'Pode melhorar' : 'Precisa de atencao'}</h3>
              <p className="text-sm text-gray-500">{resultados.filter(r => r.ok).length} de {resultados.length} itens OK</p>
            </div>
          </div>
          <div className="space-y-3">
            {resultados.map((r, i) => (
              <div key={i} className={`flex items-start gap-3 p-3 rounded-lg ${r.ok ? 'bg-green-50' : 'bg-red-50'}`}>
                <span className="text-lg">{r.ok ? '✅' : '❌'}</span>
                <div>
                  <p className="font-medium text-sm text-gray-800">{r.item}</p>
                  {!r.ok && <p className="text-xs text-gray-500 mt-1">{r.dica}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
