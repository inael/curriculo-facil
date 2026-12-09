'use client'
import { useState } from 'react'

const areas = ['Tecnologia da Informacao', 'Administracao', 'Marketing', 'Vendas', 'Recursos Humanos', 'Financeiro', 'Engenharia', 'Saude', 'Educacao', 'Direito', 'Design', 'Logistica']
const niveis = ['Estagiario', 'Junior', 'Pleno', 'Senior', 'Gerente', 'Diretor']

const templates = [
  (a: string, n: string, h: string) => `Profissional de ${a} em nivel ${n}, busco contribuir com ${h || 'minhas habilidades'} para o crescimento da organizacao, aplicando conhecimentos tecnicos e visao estrategica.`,
  (a: string, n: string, h: string) => `Atuar como ${n} na area de ${a}, utilizando ${h || 'competencias adquiridas'} para gerar resultados expressivos e contribuir para a excelencia operacional da empresa.`,
  (a: string, n: string, h: string) => `Integrar uma equipe de ${a} como ${n}, onde possa aplicar ${h || 'minha experiencia'} em projetos desafiadores que promovam inovacao e resultados sustentaveis.`,
  (a: string, n: string, h: string) => `Desenvolver minha carreira em ${a} no nivel ${n}, contribuindo com ${h || 'expertise tecnica'} para solucoes criativas que impulsionem o sucesso da organizacao.`,
]

export default function ObjetivoClient() {
  const [area, setArea] = useState('')
  const [nivel, setNivel] = useState('')
  const [habilidades, setHabilidades] = useState('')
  const [objetivos, setObjetivos] = useState<string[]>([])

  const gerar = () => setObjetivos(templates.map(t => t(area || 'minha area', nivel || 'profissional', habilidades)))
  const copiar = (t: string) => navigator.clipboard.writeText(t)

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm space-y-4">
        <select value={area} onChange={e => setArea(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm">
          <option value="">Selecione sua area</option>
          {areas.map(a => <option key={a} value={a}>{a}</option>)}
        </select>
        <select value={nivel} onChange={e => setNivel(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm">
          <option value="">Selecione seu nivel</option>
          {niveis.map(n => <option key={n} value={n}>{n}</option>)}
        </select>
        <input type="text" placeholder="Habilidades principais (ex: lideranca, Excel, Python)" value={habilidades} onChange={e => setHabilidades(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm" />
        <button onClick={gerar} className="w-full bg-primary-600 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors">Gerar Objetivos</button>
      </div>
      {objetivos.length > 0 && (
        <div className="space-y-3">
          {objetivos.map((obj, i) => (
            <div key={i} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-start gap-3">
              <span className="bg-primary-100 text-primary-700 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0">{i + 1}</span>
              <p className="text-sm text-gray-700 flex-1">{obj}</p>
              <button onClick={() => copiar(obj)} className="text-xs bg-primary-100 text-primary-700 px-2 py-1 rounded hover:bg-primary-200 shrink-0">Copiar</button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
