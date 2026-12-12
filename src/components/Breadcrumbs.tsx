interface BreadcrumbItem { label: string; href?: string }
interface BreadcrumbsProps { items: BreadcrumbItem[] }

export default function Breadcrumbs({ items }: BreadcrumbsProps) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.label,
      ...(item.href ? { item: `https://curriculo.itbooster.com.br${item.href}` } : {}),
    })),
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav aria-label="Breadcrumb" className="text-sm text-gray-500 mb-4">
        {items.map((item, i) => (
          <span key={i}>
            {i > 0 && <span className="mx-1">/</span>}
            {item.href ? <a href={item.href} className="hover:text-primary-600">{item.label}</a> : <span>{item.label}</span>}
          </span>
        ))}
      </nav>
    </>
  )
}
