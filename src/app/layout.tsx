import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  metadataBase: new URL('https://curriculo.itbooster.com.br'),
  title: {
    default: 'CurriculoFacil - Gerador de Curriculo Online Gratis',
    template: '%s | CurriculoFacil',
  },
  description: 'Crie seu curriculo profissional online gratis. Gerador de curriculo, carta de apresentacao, analisador e mais. Sem cadastro, sem complicacao.',
  keywords: ['gerador de curriculo', 'curriculo online gratis', 'fazer curriculo', 'modelo curriculo 2025', 'carta de apresentacao', 'curriculo profissional'],
  robots: 'index, follow, max-image-preview:large, max-snippet:-1',
  alternates: { canonical: '/', languages: { 'pt-BR': '/' } },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: 'CurriculoFacil',
    title: 'CurriculoFacil - Gerador de Curriculo Online Gratis',
    description: 'Crie seu curriculo profissional online gratis. Sem cadastro.',
  },
  twitter: { card: 'summary_large_image' },
  other: {
    'apple-mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-status-bar-style': 'default',
    'apple-mobile-web-app-title': 'CurriculoFacil',
  },
  icons: { icon: '/favicon.svg' },
}

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'CurriculoFacil',
  url: 'https://curriculo.itbooster.com.br',
  description: 'Ferramentas gratuitas para criar curriculo profissional online.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6549371812887411" crossOrigin="anonymous" />
        <meta name="google-site-verification" content="g2j9tWloBrGZ-oCb6MY8FrrmECMt99GC-n6wikiCKHE" />
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-PWWWYZNG3G" />
        <script dangerouslySetInnerHTML={{ __html: 'window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","G-PWWWYZNG3G");' }} />
        <meta name="theme-color" content="#4f46e5" />
        <link rel="dns-prefetch" href="//pagead2.googlesyndication.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" crossOrigin="anonymous" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      </head>
      <body className="min-h-screen flex flex-col bg-gray-50 font-sans antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
