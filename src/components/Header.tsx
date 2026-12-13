'use client'
import { useState } from 'react'
import Link from 'next/link'

const tools = [
  { name: 'Curriculo', href: '/gerador-curriculo' },
  { name: 'Carta', href: '/carta-apresentacao' },
  { name: 'Analisar', href: '/analisador' },
  { name: 'Objetivo', href: '/gerador-objetivo' },
  { name: 'Foto', href: '/foto-curriculo' },
  { name: 'Email', href: '/email-profissional' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 glass-header border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-blue-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <span className="text-lg font-bold text-gray-900">CurriculoFacil</span>
        </Link>
        <nav className="hidden md:flex items-center gap-1">
          {tools.map(t => (
            <Link key={t.href} href={t.href} className="rounded-lg px-3 py-2 text-sm font-medium text-gray-500 hover:text-gray-900 hover:bg-gray-50 transition-colors">
              {t.name}
            </Link>
          ))}
          <Link href="/blog" className="rounded-lg px-3 py-2 text-sm font-medium text-gray-500 hover:text-gray-900 hover:bg-gray-50 transition-colors">Blog</Link>
          <Link href="/gerador-curriculo" className="ml-3 inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-blue-600 text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-lg shadow-indigo-500/25 hover:shadow-xl hover:-translate-y-0.5 transition-all">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
            Criar curriculo
          </Link>
        </nav>
        <button onClick={() => setOpen(!open)} className="md:hidden p-2 rounded-lg hover:bg-gray-50" aria-label="Menu">
          <svg className="w-6 h-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} /></svg>
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-gray-100 bg-white/95 backdrop-blur-lg px-4 py-3 space-y-1">
          {tools.map(t => <Link key={t.href} href={t.href} onClick={() => setOpen(false)} className="block py-2.5 px-3 text-sm text-gray-600 rounded-lg hover:bg-gray-50">{t.name}</Link>)}
          <Link href="/blog" onClick={() => setOpen(false)} className="block py-2.5 px-3 text-sm text-gray-600 rounded-lg hover:bg-gray-50">Blog</Link>
          <Link href="/gerador-curriculo" onClick={() => setOpen(false)} className="block mt-2 text-center bg-gradient-to-r from-indigo-600 to-blue-600 text-white text-sm font-semibold px-4 py-2.5 rounded-xl">Criar curriculo</Link>
        </div>
      )}
    </header>
  )
}
