'use client'

import { useState } from 'react'
import Link from 'next/link'
import type { IconType } from 'react-icons'
import { LuCopy, LuCheck, LuLandmark, LuStore, LuCircleCheck } from 'react-icons/lu'
import { Button, Card, Input, Label, EmptyState } from '@tokoqu/ui'
import { cn, formatIDR, buildWhatsAppLink, formatWhatsAppMessage } from '@tokoqu/shared/utils'
import { siteConfig } from '@/config/site.config'
import { useCart } from '@/lib/cart-store'
import { storefront } from '@/lib/storefront'

type PaymentMethod = 'transfer' | 'cashier'

const PAYMENT_METHODS: { value: PaymentMethod; label: string; icon: IconType }[] = [
  { value: 'transfer', label: 'Transfer Bank', icon: LuLandmark },
  { value: 'cashier', label: 'Bayar di Kasir', icon: LuStore },
]

interface PlacedOrder {
  name: string
  total: number
}

export function CheckoutView() {
  const { lines, totalItems, totalPrice, clear } = useCart()
  const [name, setName] = useState('')
  const [payment, setPayment] = useState<PaymentMethod>('transfer')
  const [copied, setCopied] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [placed, setPlaced] = useState<PlacedOrder | null>(null)

  // --- Confirmation screen (pay-at-cashier order placed) ---
  if (placed) {
    return (
      <Card className="p-6 text-center">
        <LuCircleCheck className="mx-auto h-14 w-14 text-[var(--color-success)]" />
        <h2 className="mt-3 font-display text-xl font-semibold">Pesanan dicatat!</h2>
        {placed.name && (
          <p className="mt-1 text-sm text-[var(--color-foreground-muted)]">a.n. {placed.name}</p>
        )}
        <div className="mt-4 border border-[var(--color-border)] bg-[var(--color-surface-muted)] p-4">
          <p className="text-sm text-[var(--color-foreground-muted)]">
            Total yang dibayar di kasir
          </p>
          <p className="mt-1 text-3xl font-bold tabular-nums">{formatIDR(placed.total)}</p>
        </div>
        <p className="mt-3 text-sm text-[var(--color-foreground-muted)]">
          Tunjukkan pesanan ini saat membayar di kasir.
        </p>
        <Link href="/" className="mt-6 block">
          <Button fullWidth variant="outline">
            Kembali ke katalog
          </Button>
        </Link>
      </Card>
    )
  }

  if (totalItems === 0) {
    return (
      <EmptyState
        title="Belum ada pesanan"
        description="Tambahkan produk sebelum checkout."
        action={
          <Link href="/">
            <Button>Lihat katalog</Button>
          </Link>
        }
      />
    )
  }

  const { bank, accountNumber, accountName } = siteConfig.bankAccount

  async function copyAccount() {
    try {
      await navigator.clipboard.writeText(accountNumber)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard unavailable — ignore */
    }
  }

  // Per-line notes are folded into the item name since the shared formatters are
  // per-line and the API has no per-item note field.
  const orderItems = lines.map((l) => ({
    productId: l.product.id,
    name: l.note ? `${l.product.name} (${l.note})` : l.product.name,
    price: l.product.price,
    qty: l.qty,
  }))

  // WhatsApp confirmation deep-link (transfer flow only).
  const waMessage = formatWhatsAppMessage({
    businessName: siteConfig.businessName,
    items: lines.map((l) => ({
      name: l.note ? `${l.product.name} (${l.note})` : l.product.name,
      qty: l.qty,
      price: l.product.price,
    })),
    total: totalPrice,
    customerName: name || undefined,
  })
  const waLink = buildWhatsAppLink(siteConfig.whatsappNumber, waMessage)

  // Transfer: record the order (status pending), then hand off to WhatsApp to
  // confirm the transfer.
  async function confirmViaWhatsApp() {
    if (submitting) return
    setSubmitting(true)
    setError(null)
    try {
      await storefront.createOrder({
        customerName: name.trim() || undefined,
        items: orderItems,
        note: 'Pembayaran: Transfer Bank',
        total: totalPrice,
      })
      // Open WhatsApp in a new tab. We can't rely on window.open's return value
      // here: with `noopener` it returns null even on success, which would make
      // a truthiness check fall through and also navigate the current tab.
      const link = document.createElement('a')
      link.href = waLink
      link.target = '_blank'
      link.rel = 'noopener noreferrer'
      link.click()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Gagal mengirim pesanan. Coba lagi.')
    } finally {
      setSubmitting(false)
    }
  }

  // Cashier: record the order and show the confirmation screen — the customer
  // pays at the counter on pickup.
  async function placeCashierOrder() {
    if (submitting) return
    setSubmitting(true)
    setError(null)
    const orderTotal = totalPrice
    const trimmedName = name.trim()
    try {
      await storefront.createOrder({
        customerName: trimmedName || undefined,
        items: orderItems,
        note: 'Pembayaran: Bayar di Kasir',
        total: orderTotal,
      })
      setPlaced({ name: trimmedName, total: orderTotal })
      clear()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Gagal mengirim pesanan. Coba lagi.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Payment method */}
      <div>
        <p className="mb-2 font-semibold">Metode pembayaran</p>
        <div className="grid grid-cols-2 gap-3" role="radiogroup" aria-label="Metode pembayaran">
          {PAYMENT_METHODS.map((m) => {
            const selected = payment === m.value
            const Icon = m.icon
            return (
              <button
                key={m.value}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => setPayment(m.value)}
                className={cn(
                  'flex min-h-20 cursor-pointer flex-col items-center justify-center gap-1.5 border p-3 text-center transition-colors active:scale-[0.98]',
                  selected
                    ? 'border-[var(--color-foreground)] bg-[var(--color-surface-muted)] ring-1 ring-[var(--color-foreground)]'
                    : 'border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-foreground-muted)]',
                )}
              >
                <Icon className="h-6 w-6" aria-hidden />
                <span className="text-sm font-medium text-[var(--color-foreground)]">
                  {m.label}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Order summary */}
      <Card className="p-4">
        <h2 className="mb-2 font-semibold">Ringkasan pesanan</h2>
        <ul className="flex flex-col gap-2 text-sm">
          {lines.map((l) => (
            <li key={l.id} className="flex justify-between gap-3">
              <span className="min-w-0">
                {l.product.name} × {l.qty}
                {l.note && (
                  <span className="block text-xs text-[var(--color-foreground-muted)]">
                    Catatan: {l.note}
                  </span>
                )}
              </span>
              <span className="shrink-0 tabular-nums">{formatIDR(l.product.price * l.qty)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex justify-between border-t border-[var(--color-border)] pt-3 text-sm">
          <span className="text-[var(--color-foreground-muted)]">Total {totalItems} item</span>
          <span className="text-base font-bold tabular-nums">{formatIDR(totalPrice)}</span>
        </div>
      </Card>

      {/* Bank transfer info — transfer only */}
      {payment === 'transfer' && (
        <Card className="p-4">
          <h2 className="mb-2 font-semibold">Transfer ke rekening</h2>
          <dl className="flex flex-col gap-1.5 text-sm">
            <div className="flex justify-between">
              <dt className="text-[var(--color-foreground-muted)]">Bank</dt>
              <dd className="font-medium">{bank}</dd>
            </div>
            <div className="flex items-center justify-between gap-2">
              <dt className="text-[var(--color-foreground-muted)]">No. Rekening</dt>
              <dd className="flex items-center gap-2">
                <span className="font-semibold tabular-nums">{accountNumber}</span>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={copyAccount}
                  aria-label="Salin nomor rekening"
                  className="gap-1.5"
                >
                  {copied ? (
                    <>
                      <LuCheck className="h-4 w-4" /> Tersalin
                    </>
                  ) : (
                    <>
                      <LuCopy className="h-4 w-4" /> Salin
                    </>
                  )}
                </Button>
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[var(--color-foreground-muted)]">Atas Nama</dt>
              <dd className="font-medium">{accountName}</dd>
            </div>
            <div className="mt-2 flex justify-between border-t border-[var(--color-border)] pt-2">
              <dt className="text-[var(--color-foreground-muted)]">Jumlah transfer</dt>
              <dd className="font-bold tabular-nums text-[var(--color-brand)]">
                {formatIDR(totalPrice)}
              </dd>
            </div>
          </dl>
        </Card>
      )}

      {/* Pay-at-cashier note — cashier only */}
      {payment === 'cashier' && (
        <Card className="p-4">
          <h2 className="mb-1 font-semibold">Bayar di kasir</h2>
          <p className="text-sm text-[var(--color-foreground-muted)]">
            Pesananmu dicatat sekarang. Pembayaran dilakukan langsung di kasir saat pengambilan
            barang.
          </p>
        </Card>
      )}

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="name">Nama pemesan (opsional)</Label>
        <Input
          id="name"
          placeholder="Nama kamu"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      {error && <p className="text-center text-sm text-[var(--color-danger)]">{error}</p>}

      {payment === 'transfer' ? (
        <>
          <Button fullWidth size="lg" disabled={submitting} onClick={confirmViaWhatsApp}>
            {submitting ? 'Mengirim…' : 'Konfirmasi via WhatsApp'}
          </Button>
          <p className="text-center text-xs text-[var(--color-foreground-muted)]">
            Setelah transfer, klik tombol di atas untuk mengirim konfirmasi pesanan.
          </p>
        </>
      ) : (
        <>
          <Button fullWidth size="lg" disabled={submitting} onClick={placeCashierOrder}>
            {submitting ? 'Mengirim…' : 'Pesan sekarang'}
          </Button>
          <p className="text-center text-xs text-[var(--color-foreground-muted)]">
            Bayar langsung di kasir saat pengambilan barang.
          </p>
        </>
      )}
    </div>
  )
}
