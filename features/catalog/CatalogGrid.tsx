'use client'

import { useMemo, useState } from 'react'
import { LuSearch } from 'react-icons/lu'
import { Input, LoadingState, ErrorState } from '@tokoqu/ui'
import { cn } from '@tokoqu/shared/utils'
import { useDisclosure, useAsync } from '@tokoqu/shared/hooks'
import type { Product } from '@tokoqu/shared/types'
import { storefront } from '@/lib/storefront'
import { ProductCard } from './ProductCard'
import { ProductDrawer } from './ProductDrawer'

const ALL = 'Semua'

/** Distinct categories in first-seen order, prefixed with "Semua". */
function categoriesOf(items: Product[]): string[] {
  const seen: string[] = []
  for (const p of items) {
    const c = p.category || 'Lainnya'
    if (!seen.includes(c)) seen.push(c)
  }
  return [ALL, ...seen]
}

/**
 * Browsing shell: search box + scrollable category filter + responsive product
 * grid. Owns the detail-drawer open state and passes `onOpenDetail` down to each
 * card.
 */
export function CatalogGrid() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<string>(ALL)
  const detail = useDisclosure()
  const [active, setActive] = useState<Product | null>(null)

  const { data, loading, error, reload } = useAsync(() => storefront.listProducts())
  const products = useMemo(() => data ?? [], [data])

  const categories = useMemo(() => categoriesOf(products), [products])

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return products.filter((p) => {
      const inCategory = category === ALL || (p.category || 'Lainnya') === category
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        (p.description?.toLowerCase().includes(q) ?? false)
      return inCategory && matchesQuery
    })
  }, [products, query, category])

  function openDetail(product: Product) {
    setActive(product)
    detail.open()
  }

  if (loading) return <LoadingState label="Memuat produk…" />
  if (error) return <ErrorState description={error} onRetry={reload} />

  return (
    <div>
      {/* Search — bordered field with a leading search icon */}
      <div className="relative mb-4">
        <LuSearch
          aria-hidden
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-foreground-muted)]"
        />
        <Input
          type="search"
          inputMode="search"
          aria-label="Cari produk"
          placeholder="Cari produk…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="border-[var(--color-foreground)] pl-10"
        />
      </div>

      {/* Sticky category filter — uppercase tabs with an accent underline */}
      <nav
        aria-label="Kategori produk"
        className="no-scrollbar sticky top-14 z-20 -mx-4 mb-5 flex gap-5 overflow-x-auto border-b border-[var(--color-border)] bg-[var(--color-surface)]/95 px-4 py-2.5 backdrop-blur"
      >
        {categories.map((c) => {
          const selected = c === category
          return (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              aria-pressed={selected}
              className={cn(
                'shrink-0 whitespace-nowrap border-b-2 pb-1 text-xs font-semibold uppercase tracking-[0.12em] transition-colors',
                selected
                  ? 'border-[var(--color-brand)] text-[var(--color-foreground)]'
                  : 'border-transparent text-[var(--color-foreground-muted)] hover:text-[var(--color-foreground)]',
              )}
            >
              {c}
            </button>
          )
        })}
      </nav>

      {/* Grid */}
      {visible.length === 0 ? (
        <p className="py-10 text-center text-[var(--color-foreground-muted)]">
          Produk tidak ditemukan.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3">
          {visible.map((p) => (
            <ProductCard key={p.id} product={p} onOpenDetail={openDetail} />
          ))}
        </div>
      )}

      <ProductDrawer product={active} open={detail.isOpen} onClose={detail.close} />
    </div>
  )
}
