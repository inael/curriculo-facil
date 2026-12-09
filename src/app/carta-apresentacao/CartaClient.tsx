'use client'
import { useState } from 'react'

export default function CartaClient() {
  const [nome, setNome] = useState('')
  const [empresa, setEmpresa] = useState('')
  const [vaga, setVaga] = useState('')
  const [qualificacoes, setQualificacoes] = useState('')
  const [experiencia, setExperiencia] = useState('')
  const [carta, setCarta] = useState('')

  const gerar = () => {
    const texto = `Prezado(a) Responsavel pelo Recrutamento,

Venho por meio desta manifestar meu interesse na vaga de ${vaga || '[cargo]'} na ${empresa || '[empresa]'}.

${qualificacoes ? `Possuo as seguintes qualificacoes que acredito serem relevantes para esta posicao: ${qualificacoes}.` : 'Possuo qualificacoes relevantes para esta posicao.'}

${experiencia ? `Ao longo da minha trajetoria profissional, ${experiencia}.` : 'Ao longo da minha trajetoria profissional, desenvolvi habilidades que me capacitam para contribuir significativamente com a equipe.'}

Estou entusiasmado(a) com a possibilidade de fazer parte da ${empresa || '[empresa]'} e contribuir para o sucesso da organizacao. Coloco-me a disposicao para uma entrevista onde poderei apresentar mais detalhes sobre minha experiencia.

Atenciosamente,
${nome || '[Seu nome]'}`
    setCarta(texto)
  }

  const copiar = () => { navigator.clipboard.writeText(carta) }

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm space-y-4">
        <input type="text" placeholder="Seu nome completo" value={nome} onChange={e => setNome(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm" />
        <div className="grid grid-cols-2 gap-3">
          <input type="text" placeholder="Nome da empresa" value={empresa} onChange={e => setEmpresa(e.target.value)} className="border rounded-lg px-3 py-2 text-sm" />
          <input type="text" placeholder="Vaga desejada" value={vaga} onChange={e => setVaga(e.target.value)} className="border rounded-lg px-3 py-2 text-sm" />
        </div>
        <textarea placeholder="Suas principais qualificacoes" value={qualificacoes} onChange={e => setQualificacoes(e.target.value)} rows={2} className="w-full border rounded-lg px-3 py-2 text-sm" />
        <textarea placeholder="Breve descricao da sua experiencia" value={experiencia} onChange={e => setExperiencia(e.target.value)} rows={2} className="w-full border rounded-lg px-3 py-2 text-sm" />
        <button onClick={gerar} className="w-full bg-primary-600 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors">Gerar Carta</button>
      </div>
      {carta && (
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-semibold text-gray-800">Sua Carta de Apresentacao</h3>
            <button onClick={copiar} className="text-sm bg-primary-100 text-primary-700 px-3 py-1 rounded hover:bg-primary-200 transition-colors">Copiar</button>
          </div>
          <pre className="whitespace-pre-wrap text-sm text-gray-700 font-sans leading-relaxed">{carta}</pre>
        </div>
      )}
    </div>
  )
}
