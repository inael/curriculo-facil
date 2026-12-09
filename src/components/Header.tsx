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
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl text-primary-700">
          <span className="text-2xl">📄</span> CurriculoFacil
        </Link>
        <nav className="hidden md:flex items-center gap-4">
          {tools.map(t => <Link key={t.href} href={t.href} className="text-sm text-gray-600 hover:text-primary-600 transition-colors">{t.name}</Link>)}
          <Link href="/blog" className="text-sm text-gray-600 hover:text-primary-600 transition-colors">Blog</Link>
        </nav>
        <button onClick={() => setOpen(!open)} className="md:hidden p-2" aria-label="Menu">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} /></svg>
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t bg-white px-4 py-2">
          {tools.map(t => <Link key={t.href} href={t.href} className="block py-2 text-sm text-gray-600">{t.name}</Link>)}
          <Link href="/blog" className="block py-2 text-sm text-gray-600">Blog</Link>
        </div>
      )}
    </header>
  )
}
