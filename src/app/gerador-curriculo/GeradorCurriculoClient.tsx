'use client'
import { useState } from 'react'

interface FormData {
  nome: string; email: string; telefone: string; cidade: string; objetivo: string;
  experiencias: { empresa: string; cargo: string; periodo: string; descricao: string }[];
  formacoes: { instituicao: string; curso: string; periodo: string }[];
  habilidades: string; idiomas: string;
}

const initialData: FormData = {
  nome: '', email: '', telefone: '', cidade: '', objetivo: '',
  experiencias: [{ empresa: '', cargo: '', periodo: '', descricao: '' }],
  formacoes: [{ instituicao: '', curso: '', periodo: '' }],
  habilidades: '', idiomas: '',
}

type Template = 'classico' | 'moderno' | 'minimalista'

export default function GeradorCurriculoClient() {
  const [data, setData] = useState<FormData>(initialData)
  const [template, setTemplate] = useState<Template>('classico')
  const [showPreview, setShowPreview] = useState(false)

  const updateField = (field: keyof FormData, value: string) => setData(d => ({ ...d, [field]: value }))

  const addExperiencia = () => setData(d => ({ ...d, experiencias: [...d.experiencias, { empresa: '', cargo: '', periodo: '', descricao: '' }] }))
  const addFormacao = () => setData(d => ({ ...d, formacoes: [...d.formacoes, { instituicao: '', curso: '', periodo: '' }] }))

  const updateExp = (i: number, field: string, value: string) => {
    const exps = [...data.experiencias]
    ;(exps[i] as any)[field] = value
    setData(d => ({ ...d, experiencias: exps }))
  }

  const updateForm = (i: number, field: string, value: string) => {
    const forms = [...data.formacoes]
    ;(forms[i] as any)[field] = value
    setData(d => ({ ...d, formacoes: forms }))
  }

  const handlePrint = () => {
    setShowPreview(true)
    setTimeout(() => window.print(), 300)
  }

  const templateColors = {
    classico: { header: 'bg-gray-800 text-white', accent: 'border-gray-800' },
    moderno: { header: 'bg-primary-600 text-white', accent: 'border-primary-600' },
    minimalista: { header: 'bg-white text-gray-800 border-b-2 border-gray-200', accent: 'border-gray-400' },
  }

  const tc = templateColors[template]

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="space-y-6 print:hidden">
        <div className="flex gap-2">
          {(['classico', 'moderno', 'minimalista'] as Template[]).map(t => (
            <button key={t} onClick={() => setTemplate(t)} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${template === t ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm space-y-4">
          <h3 className="font-semibold text-gray-800">Dados Pessoais</h3>
          <input type="text" placeholder="Nome completo" value={data.nome} onChange={e => updateField('nome', e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm" />
          <div className="grid grid-cols-2 gap-3">
            <input type="email" placeholder="Email" value={data.email} onChange={e => updateField('email', e.target.value)} className="border rounded-lg px-3 py-2 text-sm" />
            <input type="tel" placeholder="Telefone" value={data.telefone} onChange={e => updateField('telefone', e.target.value)} className="border rounded-lg px-3 py-2 text-sm" />
          </div>
          <input type="text" placeholder="Cidade/Estado" value={data.cidade} onChange={e => updateField('cidade', e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm" />
          <textarea placeholder="Objetivo profissional" value={data.objetivo} onChange={e => updateField('objetivo', e.target.value)} rows={2} className="w-full border rounded-lg px-3 py-2 text-sm" />
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm space-y-4">
          <h3 className="font-semibold text-gray-800">Experiencia Profissional</h3>
          {data.experiencias.map((exp, i) => (
            <div key={i} className="space-y-2 pb-3 border-b border-gray-100 last:border-0">
              <div className="grid grid-cols-2 gap-3">
                <input type="text" placeholder="Empresa" value={exp.empresa} onChange={e => updateExp(i, 'empresa', e.target.value)} className="border rounded-lg px-3 py-2 text-sm" />
                <input type="text" placeholder="Cargo" value={exp.cargo} onChange={e => updateExp(i, 'cargo', e.target.value)} className="border rounded-lg px-3 py-2 text-sm" />
              </div>
              <input type="text" placeholder="Periodo (ex: 2020 - Atual)" value={exp.periodo} onChange={e => updateExp(i, 'periodo', e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm" />
              <textarea placeholder="Descricao das atividades" value={exp.descricao} onChange={e => updateExp(i, 'descricao', e.target.value)} rows={2} className="w-full border rounded-lg px-3 py-2 text-sm" />
            </div>
          ))}
          <button onClick={addExperiencia} className="text-sm text-primary-600 hover:underline">+ Adicionar experiencia</button>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm space-y-4">
          <h3 className="font-semibold text-gray-800">Formacao Academica</h3>
          {data.formacoes.map((form, i) => (
            <div key={i} className="space-y-2 pb-3 border-b border-gray-100 last:border-0">
              <input type="text" placeholder="Instituicao" value={form.instituicao} onChange={e => updateForm(i, 'instituicao', e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm" />
              <div className="grid grid-cols-2 gap-3">
                <input type="text" placeholder="Curso" value={form.curso} onChange={e => updateForm(i, 'curso', e.target.value)} className="border rounded-lg px-3 py-2 text-sm" />
                <input type="text" placeholder="Periodo" value={form.periodo} onChange={e => updateForm(i, 'periodo', e.target.value)} className="border rounded-lg px-3 py-2 text-sm" />
              </div>
            </div>
          ))}
          <button onClick={addFormacao} className="text-sm text-primary-600 hover:underline">+ Adicionar formacao</button>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm space-y-4">
          <h3 className="font-semibold text-gray-800">Habilidades e Idiomas</h3>
          <input type="text" placeholder="Habilidades (separadas por virgula)" value={data.habilidades} onChange={e => updateField('habilidades', e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm" />
          <input type="text" placeholder="Idiomas (ex: Ingles - Avancado, Espanhol - Basico)" value={data.idiomas} onChange={e => updateField('idiomas', e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm" />
        </div>

        <button onClick={handlePrint} className="w-full bg-primary-600 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors">Exportar PDF</button>
      </div>

      <div className={`bg-white rounded-xl shadow-lg border p-0 overflow-hidden print:shadow-none print:border-0 print:rounded-none ${!showPreview ? 'hidden lg:block' : ''}`}>
        <div className={`${tc.header} p-6`}>
          <h2 className="text-2xl font-bold">{data.nome || 'Seu Nome'}</h2>
          <div className="text-sm mt-1 opacity-90 flex flex-wrap gap-3">
            {data.email && <span>{data.email}</span>}
            {data.telefone && <span>{data.telefone}</span>}
            {data.cidade && <span>{data.cidade}</span>}
          </div>
        </div>
        <div className="p-6 space-y-5 text-sm">
          {data.objetivo && (
            <div>
              <h3 className={`font-bold text-gray-800 border-b-2 ${tc.accent} pb-1 mb-2`}>Objetivo</h3>
              <p className="text-gray-600">{data.objetivo}</p>
            </div>
          )}
          {data.experiencias.some(e => e.empresa) && (
            <div>
              <h3 className={`font-bold text-gray-800 border-b-2 ${tc.accent} pb-1 mb-2`}>Experiencia Profissional</h3>
              {data.experiencias.filter(e => e.empresa).map((exp, i) => (
                <div key={i} className="mb-3">
                  <div className="flex justify-between"><strong>{exp.cargo}</strong><span className="text-gray-400 text-xs">{exp.periodo}</span></div>
                  <div className="text-gray-500 text-xs">{exp.empresa}</div>
                  {exp.descricao && <p className="text-gray-600 mt-1">{exp.descricao}</p>}
                </div>
              ))}
            </div>
          )}
          {data.formacoes.some(f => f.instituicao) && (
            <div>
              <h3 className={`font-bold text-gray-800 border-b-2 ${tc.accent} pb-1 mb-2`}>Formacao Academica</h3>
              {data.formacoes.filter(f => f.instituicao).map((form, i) => (
                <div key={i} className="mb-2">
                  <strong>{form.curso}</strong> <span className="text-gray-400 text-xs">{form.periodo}</span>
                  <div className="text-gray-500 text-xs">{form.instituicao}</div>
                </div>
              ))}
            </div>
          )}
          {data.habilidades && (
            <div>
              <h3 className={`font-bold text-gray-800 border-b-2 ${tc.accent} pb-1 mb-2`}>Habilidades</h3>
              <div className="flex flex-wrap gap-2">
                {data.habilidades.split(',').map((h, i) => <span key={i} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">{h.trim()}</span>)}
              </div>
            </div>
          )}
          {data.idiomas && (
            <div>
              <h3 className={`font-bold text-gray-800 border-b-2 ${tc.accent} pb-1 mb-2`}>Idiomas</h3>
              <p className="text-gray-600">{data.idiomas}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
