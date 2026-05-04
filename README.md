# Pokemon Automation - Playwright (UPDATED)

Automation script untuk Quality Engineer Test Case (rey.id)

## 📋 Acceptance Criteria yang Dicover

| Step | Aksi | Status |
|------|------|--------|
| 1 | Buka `https://www.pokemon.com/us/` | ✅ |
| 2 | Click CTA **"PokeDex"** | ✅ |
| 3 | Search Pokemon **"Pikachu"** | ✅ |
| 4 | Select **"Pikachu"** | ✅ |
| 5 | Scroll down untuk menampilkan semua detail Pikachu | ✅ |
| 6 | Click CTA **"Explore More Pokemon"** | ✅ |
| 7 | Scroll down untuk menampilkan semua Pokemon | ✅ |
| 🎬 | **Video recording** (extra point) | ✅ |

## 🚀 Cara Menjalankan

### 1. Install dependencies

```bash
npm install
npx playwright install chromium
```

### 2. Jalankan test

```bash
# Headless mode (default)
npm test

# Headed mode (bisa lihat browser)
npm run test:headed
```

### 3. Lihat laporan

```bash
npm run test:report
```

## 📁 Struktur Folder

```
pokemon-automation/
├── tests/
│   └── pokemon.spec.js       # Test script utama
├── test-results/             # Screenshot & video hasil test
│   └── *.webm                # 🎬 Video rekaman otomasi
├── playwright-report/        # HTML report
├── playwright.config.js      # Konfigurasi Playwright
├── package.json
└── README.md
```

## 🎬 Video Recording

Video otomatis tersimpan di folder `test-results/` dalam format `.webm` setelah test selesai. Ini memenuhi **Extra Point** dari requirement.

## 🛠️ Stack

- **Framework**: [Playwright](https://playwright.dev/) v1.44+
- **Language**: JavaScript (Node.js)
- **Browser**: Chromium
