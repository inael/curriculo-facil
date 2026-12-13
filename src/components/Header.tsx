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
    <header className="bg-white/80 backdrop-blur-lg border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl text-gray-900">
          <svg className="w-7 h-7 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
          CurriculoFacil
        </Link>
        <nav className="hidden md:flex items-center gap-1">
          {tools.map(t => (
            <Link key={t.href} href={t.href} className="rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors">
              {t.name}
            </Link>
          ))}
          <Link href="/blog" className="rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors">Blog</Link>
          <Link href="/gerador-curriculo" className="ml-2 bg-gradient-to-r from-blue-600 to-sky-600 text-white text-sm font-semibold px-4 py-2 rounded-lg shadow-sm hover:shadow-md transition-all">
            Criar Curriculo
          </Link>
        </nav>
        <button onClick={() => setOpen(!open)} className="md:hidden p-2 rounded-lg hover:bg-gray-50" aria-label="Menu">
          <svg className="w-6 h-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} /></svg>
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-gray-100 bg-white/95 backdrop-blur-lg px-4 py-3 space-y-1">
          {tools.map(t => <Link key={t.href} href={t.href} className="block py-2.5 px-3 text-sm text-gray-600 rounded-lg hover:bg-gray-50">{t.name}</Link>)}
          <Link href="/blog" className="block py-2.5 px-3 text-sm text-gray-600 rounded-lg hover:bg-gray-50">Blog</Link>
          <Link href="/gerador-curriculo" className="block mt-2 text-center bg-gradient-to-r from-blue-600 to-sky-600 text-white text-sm font-semibold px-4 py-2.5 rounded-lg">Criar Curriculo</Link>
        </div>
      )}
    </header>
  )
}
