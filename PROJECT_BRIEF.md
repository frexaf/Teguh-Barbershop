# PROJECT BRIEF — UI/Design Redesign

## Barber Teguh — Barbershop & Grooming Pria

---

## Tujuan & Scope

Mengubah tampilan storefront **Barber Teguh** dari template default "Editorial Mono" menjadi tampilan **classic masculine barbershop** — nuansa gelap charcoal dengan aksen emas vintage, tegas, berkarakter, dan berkelas. Fokus murni pada UI/styling; tidak ada perubahan fitur.

---

## Urutan Pengerjaan

1. Update `config/site.config.ts` — warna charcoal-emas, tagline grooming, data nyata
2. Redesign `app/globals.css` — dark vintage palette, font Oswald + Inter, sudut tegas
3. Update `app/layout.tsx` — font loader
4. Isi `data/products.ts` — layanan & produk (potong rambut, cukur, coloring, pomade)
5. Verifikasi dan test semua halaman

---

## Ringkasan Singkat

Barber Teguh adalah barbershop & grooming pria yang menyediakan layanan potong rambut, styling, cukur jenggot, keramas, creambath, hingga produk perawatan rambut, dengan pelayanan ramah, hasil rapi, dan harga terjangkau. Menggunakan tema **classic masculine**, situs tampil dengan warna charcoal gelap, aksen emas/amber vintage, sudut yang tegas (nyaris kotak), dan tipografi Oswald condensed yang gagah — memberi kesan barbershop klasik yang berpengalaman dan terpercaya.

---

## Yang TIDAK Boleh Diubah

- Alur order/booking via WA/transfer
- Struktur komponen dan logic
- Sistem admin

---

## Yang HARUS Diubah

### 1. Warna & Palet

| Token                      | Saat Ini          | Target                         |
| -------------------------- | ----------------- | ------------------------------ |
| `primaryColor`             | `#0F766E` emerald | `#1A1A1A` charcoal hitam       |
| `accentColor`              | `#D4A24E` gold    | `#B8860B` emas vintage (amber) |
| `--color-surface`          | `#faf9f6`         | `#F5F3EF` krem tulang          |
| `--color-surface-muted`    | `#efede6`         | `#E7E2D9` abu hangat muda      |
| `--color-foreground`       | `#1c1b19`         | `#141414` hitam pekat          |
| `--color-foreground-muted` | `#6e6b63`         | `#57534E` abu batu             |
| `--color-border`           | `#e1ded5`         | `#D6CFC2` border krem gelap    |

### 2. Typography

- **Display**: **Oswald** (condensed, tegas, maskulin)
- **Body**: **Inter** (mudah dibaca)
- Heading: Oswald Medium/Bold — sering uppercase
- Body: Inter Regular/Medium

### 3. Border Radius

- Tegas/sharp: `--radius-sm: 2px`, `--radius-md: 4px`, `--radius-lg: 6px`

### 4. Konten site.config.ts

```ts
businessName: 'Barber Teguh'
tagline: 'Potongan rapi, gaya maskulin — booking jadwal cukurmu lewat WhatsApp.'
primaryColor: '#1A1A1A'
accentColor: '#B8860B'
coverImage: [foto interior barbershop / kursi barber klasik / proses cukur]
whatsappNumber: [nomor WA asli]
bankAccount: { bank: '[bank asli]', accountNumber: '[rekening asli]', accountName: 'Barber Teguh' }
address: [alamat asli Barber Teguh]
```

---

## Design Reference

**Style target:** Classic masculine barbershop

- Palet charcoal gelap + emas/amber vintage + latar krem tulang
- Sudut tegas (2-6px) untuk kesan solid & maskulin
- Font Oswald condensed uppercase untuk heading — gagah dan berkarakter
- Foto bernuansa hangat/vintage: kursi barber, alat cukur, hasil potongan rapi

---

## Checklist Pekerjaan

### Priority 1 — WAJIB

- [✅] Isi semua data nyata di `config/site.config.ts`
- [✅] Ganti warna ke charcoal + emas vintage
- [✅] Update `app/globals.css` — dark vintage palette + Oswald/Inter
- [✅] Update `app/layout.tsx` — font loader Oswald & Inter
- [✅] Atur border radius tegas (2-6px)
- [✅] Isi `data/products.ts` dengan layanan & produk nyata sesuai kategori:
  - **Layanan**: Potong Rambut Reguler (Rp15.000), Potong Rambut Premium (Rp25.000), Potong Rambut Anak (Rp12.000), Cukur Jenggot & Kumis (Rp10.000), Keramas (Rp5.000), Hair Styling (Rp10.000), Creambath Rambut (Rp30.000), Paket Grooming Lengkap (Rp40.000)
  - **Produk**: Pomade Water Based (Rp45.000), Hair Tonic (Rp35.000)
- [✅] Ganti cover image ke foto barbershop
- [✅] Ganti `bankAccount.accountName` dari "Faraway Label"

### Priority 2 — PENTING

- [✅] Tagline yang menekankan kerapian & pengalaman grooming
- [✅] Verifikasi checkout/booking WhatsApp

### Priority 3 — ENHANCEMENT (Opsional)

- [] Kategori "Layanan" vs "Produk" (pomade, minyak jenggot)
- [] Paket membership / potong berlangganan
- [] Info jam buka & antrian

### Testing

- [✅] Test mobile responsiveness
- [✅] Test order/booking flow dan chat WA

---

## Q&A

**Q: Layanan jasa ditampilkan seperti produk?**
A: Ya. Manfaatkan `data/products.ts` untuk mendaftar layanan (nama layanan, deskripsi, harga) — konsep katalog tetap sama, hanya isinya berupa jasa grooming.

---

## File Utama yang Akan Diubah

| File                    | Perubahan                            |
| ----------------------- | ------------------------------------ |
| `config/site.config.ts` | Warna, data bisnis, WA nyata         |
| `app/globals.css`       | Dark vintage palette, Oswald & Inter |
| `app/layout.tsx`        | Font loader                          |
| `data/products.ts`      | Layanan & produk grooming            |

---

## Catatan Penting

- `bankAccount.accountName` masih "Faraway Label" — **wajib ganti**
- Jaga kontras teks pada latar krem agar tetap nyaman dibaca; charcoal dipakai untuk tombol/aksen kuat, bukan seluruh latar.
