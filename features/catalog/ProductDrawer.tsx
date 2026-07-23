'use client'

import { useEffect, useState } from 'react'
import { LuX, LuShoppingCart } from 'react-icons/lu'
import { Button, Sheet } from '@tokoqu/ui'
import { formatIDR } from '@tokoqu/shared/utils'
import type { Product } from '@tokoqu/shared/types'
import { useCart } from '@/lib/cart-store'
import { QtyStepper } from '@/components/QtyStepper'
import { ProductImage } from '@/components/ProductImage'

interface ProductDrawerProps {
  product: Product | null
  open: boolean
  onClose: () => void
}

/**
 * Bottom drawer with the full product detail: large photo, complete
 * description, an optional catatan (e.g. ukuran/warna), a quantity stepper, and
 * an add button that shows the running total. Quantity/note live in local state
 * so typing doesn't touch the cart until the shopper confirms.
 */
export function ProductDrawer({ product, open, onClose }: ProductDrawerProps) {
  const { add } = useCart()
  const [qty, setQty] = useState(1)
  const [note, setNote] = useState('')

  // Reset the form whenever a different product is opened.
  useEffect(() => {
    setQty(1)
    setNote('')
  }, [product?.id])

  if (!product) return null

  const total = product.price * qty

  function handleAdd() {
    if (!product) return
    add(product, qty, note)
    onClose()
  }

  return (
    <Sheet open={open} onClose={onClose} side="bottom">
      <div className="flex max-h-[85dvh] flex-col">
        {/* Header */}
        <div className="flex items-center justify-between gap-2 px-4 pb-2 pt-4">
          <h2 className="min-w-0 truncate text-lg font-bold">{product.name}</h2>
          <Button size="icon" variant="ghost" onClick={onClose} aria-label="Tutup">
            <LuX className="h-5 w-5" />
          </Button>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto px-4 pb-4">
          <ProductImage
            src={product.image}
            alt={product.name}
            category={product.category}
            aspect="landscape"
            priority
            sizes="100vw"
            className="w-full"
          />

          <p className="mt-3 text-xl font-bold text-[var(--color-brand)]">
            {formatIDR(product.price)}
          </p>

          {product.description && (
            <p className="mt-2 text-base leading-relaxed text-[var(--color-foreground-muted)]">
              {product.description}
            </p>
          )}

          <div className="mt-4">
            <label htmlFor="item-note" className="mb-1.5 block text-sm font-medium">
              Catatan (opsional)
            </label>
            <textarea
              id="item-note"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Contoh: ukuran L, warna hitam"
              className="min-h-20 w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-base outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand)]"
            />
          </div>

          <div className="mt-4 flex items-center justify-between">
            <span className="text-base font-medium">Jumlah</span>
            <QtyStepper
              qty={qty}
              label={product.name}
              onDec={() => setQty((q) => Math.max(1, q - 1))}
              onInc={() => setQty((q) => q + 1)}
            />
          </div>
        </div>

        {/* Footer CTA */}
        <div className="border-t border-[var(--color-border)] px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3">
          <Button fullWidth size="lg" className="justify-between" onClick={handleAdd}>
            <span className="flex items-center gap-2">
              <LuShoppingCart className="h-5 w-5" />
              Tambah ke keranjang
            </span>
            <span>{formatIDR(total)}</span>
          </Button>
        </div>
      </div>
    </Sheet>
  )
}
