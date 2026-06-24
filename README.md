# Dashboard Pendeteksi Suhu Real-Time 🌡️

Dashboard profesional dan eye-catching untuk monitoring suhu real-time dari sensor yang terhubung ke Firebase Realtime Database.

## ✨ Fitur Utama

### 📊 Monitoring Real-Time
- **Suhu Saat Ini**: Tampilan besar dengan update real-time
- **Grafik 24 Jam**: Visualisasi trend suhu dengan Chart.js
- **Statistik Lengkap**: Min, Max, dan Rata-rata suhu
- **Indikator Visual**: Bar gradient untuk kemudahan membaca status suhu

### 🎨 Desain Profesional
- **Gradient Warna Premium**: Kombinasi warna modern dan eye-catching
- **Responsive Design**: Sempurna di desktop, tablet, dan mobile
- **Animasi Halus**: Transisi dan animasi yang tidak mengganggu
- **Dark Mode Ready**: CSS yang mendukung tema gelap

### ⚠️ Sistem Alert
- **Alert Otomatis**: Peringatan untuk suhu abnormal
- **Status Indicator**: LED indikator dengan animasi
- **Live Badge**: Menunjukkan update status koneksi

### 📋 Data Management
- **Tabel Data Terbaru**: 10 data terakhir dengan status
- **Timestamp Akurat**: Mencatat waktu setiap pengukuran
- **Action Buttons**: Lihat detail setiap data

## 🚀 Cara Menggunakan

### 1. Setup Firebase
Dashboard sudah dikonfigurasi dengan API Key dan Database URL Firebase. Data diharapkan dalam format:

```json
{
  "sensor_data": {
    "entry_1": {
      "temperature": 25.5,
      "timestamp": 1623456789000
    },
    "entry_2": {
      "temperature": 26.2,
      "timestamp": 1623456799000
    }
  }
}
```

### 2. Buka Dashboard
Buka file `index.html` di browser modern (Chrome, Firefox, Safari, Edge)

### 3. Struktur Data Firebase
Pastikan struktur data di Firebase seperti ini:
```
sensor-suhu-36e9b (database)
└── sensor_data
    ├── entry_1
    │   ├── temperature: 25.5
    │   └── timestamp: 1623456789000
    ├── entry_2
    │   ├── temperature: 26.2
    │   └── timestamp: 1623456799000
    └── ...
```

## 📱 Fitur per Section

### Header
- Logo dengan animasi pulse
- Status indicator live connection
- Branding profesional

### Stats Cards
- **Current Temperature**: Tampilan utama dengan unit besar
- **Max Temperature**: Suhu tertinggi hari ini
- **Min Temperature**: Suhu terendah hari ini
- **Average Temperature**: Rata-rata suhu hari ini

Setiap card memiliki:
- Gradient border warna unik
- Hover animation
- Real-time update

### Temperature Indicator
- Gradient bar dari biru (dingin) hingga merah (panas)
- Label zona (Dingin, Normal, Panas)
- Update otomatis sesuai suhu

### Chart Section
- **Temperature Chart**: Visualisasi trend suhu 24 jam
- **Chart Controls**: Filter by 24 jam, 7 hari, 30 hari
- **Status & Alerts**: Menampilkan status terkini dan alert

### Data Table
- Sortable dan responsive
- Status badge dengan warna berbeda
- Aksi untuk detail setiap entry
- Pagination otomatis (10 data terakhir)

## 🎯 Status Suhu

| Suhu | Status | Badge Color |
|------|--------|------------|
| < 10°C | Sangat Dingin | Merah |
| 10-20°C | Dingin | Orange |
| 20-30°C | Normal | Hijau |
| 30-40°C | Panas | Orange |
| > 40°C | Sangat Panas | Merah |

## 🛠️ Teknologi

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Charts**: Chart.js 3.9.1
- **Firebase**: Realtime Database SDK v10.7.0
- **Fonts**: Poppins (Google Fonts)
- **Icons**: SVG inline

## 📱 Responsive Breakpoints

- **Desktop**: 1400px (optimal view)
- **Tablet**: 768px - 1024px
- **Mobile**: < 480px

## 🔧 Konfigurasi

Semua konfigurasi ada di `firebase-config.js`:

```javascript
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    databaseURL: "YOUR_DATABASE_URL"
};
```

## 💾 Local Storage

Dashboard menggunakan memory untuk menyimpan hingga 100 data point terakhir untuk performa optimal.

## 🎨 Customization

### Warna
Edit variabel CSS di `styles.css`:
```css
--primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
--danger-gradient: linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%);
/* dst... */
```

### Font Size
Ubah di section responsive atau root styles

### Alert Thresholds
Edit di `checkAlerts()` function di `app.js`

## 📊 Demo Mode

Untuk testing tanpa Firebase, uncomment di bawah `app.js`:
```javascript
startDemoMode();
```

Ini akan generate data suhu random dan update setiap 2 detik.

## 🐛 Troubleshooting

### Dashboard tidak update?
1. Check konsol browser (F12)
2. Pastikan API Key dan Database URL benar
3. Cek Firebase security rules

### Data tidak masuk ke table?
1. Pastikan struktur data sesuai format
2. Check "sensor_data" path di Firebase
3. Pastikan browser support JavaScript

### Chart tidak tampil?
1. Refresh page
2. Check internet connection untuk download Chart.js
3. Clear browser cache

## 📝 License

Bebas digunakan dan dimodifikasi sesuai kebutuhan.

## 👨‍💻 Support

Untuk pertanyaan atau issue, silakan hubungi atau modifikasi code sesuai kebutuhan.

---

**Built with ❤️ untuk monitoring suhu yang akurat dan real-time**
