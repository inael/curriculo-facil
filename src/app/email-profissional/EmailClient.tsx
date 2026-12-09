'use client'
import { useState } from 'react'

const templates = [
  { nome: 'Envio de Curriculo', assunto: '[Seu Nome] - Candidatura para [Vaga]', corpo: `Prezado(a) [Nome do recrutador],\n\nVenho por meio deste email enviar meu curriculo para a vaga de [cargo] anunciada em [onde viu a vaga].\n\nPossuo [X anos] de experiencia na area de [area] e acredito que minhas competencias se alinham com o perfil buscado. Em anexo, segue meu curriculo para sua apreciacao.\n\nFico a disposicao para uma entrevista.\n\nAtenciosamente,\n[Seu Nome]\n[Telefone]\n[LinkedIn]` },
  { nome: 'Agradecimento pos-entrevista', assunto: 'Agradecimento - Entrevista [Vaga]', corpo: `Prezado(a) [Nome],\n\nAgradeco pela oportunidade de participar da entrevista para a posicao de [cargo] na [empresa] realizada em [data].\n\nFoi muito produtivo conhecer mais sobre o time e os desafios da posicao. A conversa reafirmou meu interesse em contribuir com a equipe.\n\nColoco-me a disposicao para qualquer informacao adicional.\n\nAtenciosamente,\n[Seu Nome]` },
  { nome: 'Follow-up apos entrevista', assunto: 'Follow-up - Processo seletivo [Vaga]', corpo: `Prezado(a) [Nome],\n\nEspero que esteja bem. Gostaria de fazer um acompanhamento sobre o processo seletivo para a vaga de [cargo], do qual participei em [data].\n\nContinuo muito interessado(a) na posicao e gostaria de saber se ha alguma atualizacao sobre as proximas etapas.\n\nAgradeco desde ja pela atencao.\n\nAtenciosamente,\n[Seu Nome]` },
]

export default function EmailClient() {
  const [selected, setSelected] = useState(0)
  const [editado, setEditado] = useState(templates[0].corpo)
  const [assunto, setAssunto] = useState(templates[0].assunto)

  const selecionar = (i: number) => {
    setSelected(i)
    setEditado(templates[i].corpo)
    setAssunto(templates[i].assunto)
  }

  const copiar = (texto: string) => navigator.clipboard.writeText(texto)

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {templates.map((t, i) => (
          <button key={i} onClick={() => selecionar(i)} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${selected === i ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>{t.nome}</button>
        ))}
      </div>
      <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm space-y-4">
        <div>
          <label className="text-sm font-medium text-gray-700">Assunto</label>
          <div className="flex gap-2 mt-1">
            <input type="text" value={assunto} onChange={e => setAssunto(e.target.value)} className="flex-1 border rounded-lg px-3 py-2 text-sm" />
            <button onClick={() => copiar(assunto)} className="text-xs bg-primary-100 text-primary-700 px-3 py-1 rounded hover:bg-primary-200">Copiar</button>
          </div>
        </div>
        <div>
          <label className="text-sm font-medium text-gray-700">Corpo do email</label>
          <textarea value={editado} onChange={e => setEditado(e.target.value)} rows={10} className="w-full mt-1 border rounded-lg px-3 py-2 text-sm resize-y" />
          <button onClick={() => copiar(editado)} className="mt-2 w-full bg-primary-600 text-white py-2 rounded-lg font-semibold hover:bg-primary-700 transition-colors">Copiar Email</button>
        </div>
      </div>
    </div>
  )
}
