# WETAN GANG — Multi-page Website

Versi ini sudah dipecah jadi **10 halaman HTML sungguhan** (bukan satu file dengan div
yang disembunyikan/dimunculkan via JS lagi). Setiap menu sekarang punya URL-nya sendiri,
jadi bisa langsung dibuka, di-refresh, atau dibagikan linknya satu-satu.

## Struktur folder

```
├── index.html       → Dashboard
├── contacts.html     → Contacts
├── campaign.html      → Buat Campaign
├── sender.html        → Sender Accounts (Gmail terhubung)
├── monitor.html        → Monitor Campaign (real-time)
├── templates.html       → Templates
├── logs.html             → Logs Pengiriman
├── billing.html           → Billing & Paket
├── profile.html            → Profil
├── settings.html            → Settings
├── css/
│   ├── style.css              → layout & komponen
│   └── icons.css               → icon (SVG inline, tanpa CDN)
└── js/
    └── app.js                   → chip filter, toggle, stepper batch, estimasi,
                                    test/reauth, pause/play monitor
```

## Navigasi

Semua tombol back, bottom nav, dan menu di halaman Profil sekarang berpindah
halaman sungguhan (`location.href`), bukan toggle div seperti versi prototype
sebelumnya. Highlight tab aktif di bottom nav sudah disesuaikan per halaman.

## Deploy ke Vercel

Karena ini sudah berupa halaman statis biasa, tinggal:
1. Extract zip ini
2. Drag folder hasil extract (isinya langsung `index.html`, bukan folder pembungkus)
   ke dashboard Vercel, **atau** jalankan `vercel --prod` dari dalam folder ini
3. `index.html` otomatis jadi halaman utama di root domain

## Catatan

Masih prototype visual — belum ada backend/database/OAuth Google sungguhan.
Interaksi (toggle, chip, simulasi test koneksi, dll) berjalan di sisi browser
lewat `app.js` agar terasa hidup saat didemokan ke klien/tim.
