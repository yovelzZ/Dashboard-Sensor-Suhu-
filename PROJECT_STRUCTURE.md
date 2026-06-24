# 📦 Project Structure & File Guide

## 📁 Complete Directory Structure

```
C:\Suhu\
│
├── 🌐 WEB FILES (untuk browser)
│   ├── index.html              - Dashboard UI/HTML
│   ├── styles.css              - Styling & animations
│   ├── app.js                  - Main logic & Firebase
│   └── firebase-config.js      - Firebase setup
│
├── 🤖 ARDUINO FILES (untuk upload ke board)
│   └── arduino-sketch.ino       - Arduino source code
│
├── 📚 DOCUMENTATION (panduan & referensi)
│   ├── README.md               - Overview & features
│   ├── QUICK_START.md          - Quick setup guide
│   ├── SETUP_GUIDE.md          - Detailed setup
│   ├── CHECKLIST.md            - Verification checklist
│   ├── TROUBLESHOOTING.md      - Common issues & solutions
│   └── PROJECT_STRUCTURE.md    - File reference (ini)
│
└── 🎯 SUMMARY
    └── START HERE → QUICK_START.md
```

## 📄 File Details & Purposes

### 🌐 WEB FILES

#### `index.html` (2.4 KB)
**Purpose**: Struktur HTML dashboard

**Contains**:
- Header dengan logo & live indicator
- Stats cards (Suhu, Max, Min, Avg)
- Charts section
- Status & alerts panel
- Data table
- Footer dengan connection status

**Don't edit**: Jangan ubah ID atau class selector (used by CSS/JS)

**When to edit**: Jika ingin ubah layout atau layout text

---

#### `styles.css` (15.2 KB)
**Purpose**: Styling profesional dengan animasi

**Contains**:
- CSS variables untuk warna & shadow
- Gradient backgrounds
- Responsive grid layouts
- Animation keyframes
- Dark/light theme support
- Mobile responsive breakpoints

**Don't edit**: Jangan ubah ID/class names

**When to edit**: 
- Ubah warna: cari `:root` dan edit `--primary-gradient`, `--danger-gradient`, dll
- Ubah size: edit `font-size`, `width`, `padding`
- Ubah animasi: edit animation keyframes

---

#### `app.js` (12.8 KB)
**Purpose**: CORE FILE - Logic aplikasi & Firebase real-time

**Contains**:
- Global variables (temperatureData, chartInstance)
- Firebase listeners untuk `/Ruangan/Suhu` dan `/Ruangan/Kelembapan` ✅
- Data management functions
- Display update functions
- Chart initialization & update
- Alert checking
- LocalStorage for persistence
- Demo mode untuk testing

**IMPORTANT**: 
- Firebase listener di-setup untuk membaca dari `/Ruangan/Suhu` (temperature)
- Juga membaca `/Ruangan/Kelembapan` (humidity)
- Update chart real-time
- Save data ke localStorage setiap 5 detik

**When to edit**:
- Ubah Firebase path: cari `database.ref('Ruangan/Suhu')`
- Ubah alert threshold: cari `checkAlerts()` function
- Ubah update interval: cari `SEND_INTERVAL`
- Enable demo mode: uncomment `startDemoMode()`

---

#### `firebase-config.js` (0.3 KB)
**Purpose**: Firebase configuration

**Contains**:
```javascript
firebaseConfig = {
    apiKey: "AIzaSyDD6502hYZKGYadoklXzfHQd--ZMZJ9p_s",
    databaseURL: "https://sensor-suhu-36e9b-default-rtdb.firebaseio.com/"
}
```

**IMPORTANT**: API Key & Database URL sudah terisi dengan credentials yang benar

**When to edit**:
- HANYA jika ganti ke Firebase project lain
- Copy API Key & Database URL dari Firebase Console
- Format harus exact sesuai contoh

---

### 🤖 ARDUINO FILES

#### `arduino-sketch.ino` (3.2 KB)
**Purpose**: Arduino/ESP32/ESP8266 source code

**Contains**:
- WiFi configuration (SSID, Password)
- Firebase configuration (API Key, Database URL)
- DHT sensor setup
- Setup function: inisialisasi WiFi & Firebase
- Loop function: baca sensor & kirim ke Firebase
- Helper functions: getTemperatureStatus()

**Data Flow**:
```
DHT Sensor (GPIO4)
    ↓
Arduino Read Temperature & Humidity
    ↓
Firebase.setFloat("/Ruangan/Suhu", temp)
Firebase.setFloat("/Ruangan/Kelembapan", humidity)
    ↓
Firebase Updates
    ↓
Dashboard Detects Update Real-Time
    ↓
Display Updates (Chart, Cards, Table)
```

**When to edit**:
1. WiFi credentials:
```cpp
#define WIFI_SSID "zaaa"
#define WIFI_PASSWORD "mirza121"
```

2. Sensor pin (jika tidak pakai GPIO4):
```cpp
#define DHTPIN 4
```

3. Sensor type (jika pakai DHT11 atau lain):
```cpp
#define DHTTYPE DHT22
```

4. Update interval (default 5000ms = 5 detik):
```cpp
delay(5000);
```

**Upload Steps**:
1. Connect Arduino via USB
2. Tools → Board → NodeMCU 1.0 (ESP8266)
3. Tools → Port → COM3
4. Sketch → Upload
5. Monitor Serial (115200 baud) untuk verify

---

### 📚 DOCUMENTATION FILES

#### `README.md`
**Purpose**: Project overview & fitur lengkap

**Contains**:
- Feature list
- Technology stack
- Status tracking
- Customization guide
- License info

**Read when**: First time, untuk understand overall project

---

#### `QUICK_START.md` ⭐ START HERE
**Purpose**: Fastest way to get running

**Contains**:
- 3-step quick start
- What dashboard displays
- Testing methods
- Troubleshooting quick reference

**Read when**: Want to start immediately

---

#### `SETUP_GUIDE.md`
**Purpose**: Detailed step-by-step setup

**Contains**:
- Hardware setup with wiring
- Arduino IDE configuration
- Library installation
- Firebase setup
- Sketch upload process
- Data verification

**Read when**: Setting up Arduino for first time

---

#### `CHECKLIST.md`
**Purpose**: Verification checklist untuk ensure everything OK

**Contains**:
- Pre-flight checks
- Upload & test procedure
- Feature verification
- Expected results

**Read when**: Want to verify setup is correct

---

#### `TROUBLESHOOTING.md`
**Purpose**: Common issues & solutions

**Contains**:
- Dashboard connection issues
- Arduino upload problems
- Data not appearing
- Sensor not reading
- Permission errors
- Debug steps

**Read when**: Something not working

---

#### `PROJECT_STRUCTURE.md` (ini)
**Purpose**: File reference guide

**Contains**: Detail setiap file & kapan edit

---

## 🚀 QUICK REFERENCE

### Untuk Mulai
1. Read: `QUICK_START.md`
2. Open: `index.html` di browser
3. Upload: `arduino-sketch.ino` ke board

### Jika Ada Error
1. Check: `TROUBLESHOOTING.md`
2. Verify: `CHECKLIST.md`
3. Read: Relevant section di guide

### Untuk Customize
1. Edit: File sesuai kebutuhan (see table below)
2. Save
3. Test (refresh browser untuk CSS/HTML, re-upload untuk Arduino)

---

## 📝 WHEN TO EDIT WHICH FILE

| Kebutuhan | Edit File | Section |
|-----------|-----------|---------|
| Ubah WiFi SSID/Password | `arduino-sketch.ino` | Line 7-8 |
| Ubah sensor pin | `arduino-sketch.ino` | Line 11-12 |
| Ubah sensor type | `arduino-sketch.ino` | Line 12 |
| Ubah update interval | `arduino-sketch.ino` | Line 33 |
| Ubah warna dashboard | `styles.css` | `:root` section |
| Ubah alert threshold | `app.js` | `checkAlerts()` function |
| Ubah Firebase path | `app.js` | `database.ref(...)` |
| Enable demo mode | `app.js` | Bottom of file |
| Ubah layout dashboard | `index.html` | Main content |
| Ganti Firebase project | `firebase-config.js` | Entire file |

---

## 🔄 DATA FLOW

```
┌─────────────────────────────────────────────────┐
│                  Arduino Sketch                 │
│  (Baca DHT Sensor setiap 5 detik)              │
└──────────────────────┬──────────────────────────┘
                       │
                       │ Firebase.setFloat(
                       │   "/Ruangan/Suhu", temp
                       │   "/Ruangan/Kelembapan", humid
                       │ )
                       ▼
┌─────────────────────────────────────────────────┐
│             Firebase Realtime DB                │
│  ┌─ Ruangan/                                   │
│  │  ├─ Suhu: 25.5                             │
│  │  └─ Kelembapan: 60.2                       │
└──────────────────────┬──────────────────────────┘
                       │
                       │ Real-time listeners
                       │ (app.js line 51-67)
                       ▼
┌─────────────────────────────────────────────────┐
│          Browser / Dashboard (app.js)           │
│  - Store data in temperatureData array         │
│  - Update all displays                         │
│  - Save to localStorage                        │
│  - Update chart real-time                      │
└──────────────────────┬──────────────────────────┘
                       │
                       ▼
        ┌──────────────────────────────┐
        │   Display di Dashboard       │
        │  ✓ Cards update real-time    │
        │  ✓ Chart draws               │
        │  ✓ Table populates           │
        │  ✓ Alerts trigger            │
        └──────────────────────────────┘
```

---

## 🎯 FILE SIZE REFERENCE

| File | Size | Type | Purpose |
|------|------|------|---------|
| index.html | 2.4 KB | HTML | UI Structure |
| styles.css | 15.2 KB | CSS | Styling |
| app.js | 12.8 KB | JavaScript | **Core Logic** |
| firebase-config.js | 0.3 KB | JavaScript | Config |
| arduino-sketch.ino | 3.2 KB | Arduino | **Sensor Code** |
| README.md | 5.8 KB | Markdown | Overview |
| QUICK_START.md | 6.2 KB | Markdown | Quick Setup |
| SETUP_GUIDE.md | 12.4 KB | Markdown | Detailed Setup |
| CHECKLIST.md | 8.6 KB | Markdown | Verification |
| TROUBLESHOOTING.md | 15.8 KB | Markdown | Debug Guide |

**Total**: ~82 KB (sangat ringan!)

---

## ✅ STATUS: READY TO USE

Semua file sudah siap:
- ✅ HTML/CSS/JS untuk browser dashboard
- ✅ Arduino sketch untuk sensor
- ✅ Firebase config terisi
- ✅ Dokumentasi lengkap
- ✅ Troubleshooting guide

**Next step**: Read `QUICK_START.md` atau buka `index.html`

---

## 🎓 LEARNING PATH

**Beginner** (just run it):
1. Open `index.html`
2. Upload `arduino-sketch.ino`
3. Watch data flow!

**Intermediate** (customize):
1. Read `QUICK_START.md`
2. Edit Arduino SSID/Password
3. Change CSS colors
4. Adjust alert thresholds

**Advanced** (modify architecture):
1. Study `app.js` Firebase logic
2. Modify data structure
3. Add new features
4. Deploy to cloud

---

## 📞 FILE REFERENCES

**Most Important Files**:
- `app.js` - All dashboard logic
- `arduino-sketch.ino` - All sensor code
- `firebase-config.js` - Connection details
- `index.html` - Dashboard layout

**Support Files**:
- `styles.css` - Visual design
- Documentation files - Guides

**Don't delete any file!** Semuanya dibutuhkan untuk sistem kerja.

---

## 🎉 SUMMARY

Setiap file punya purpose jelas:

- **Web Files**: Menampilkan data di browser
- **Arduino File**: Membaca sensor & kirim ke Firebase
- **Config File**: Connect ke Firebase
- **Docs**: Guide & troubleshooting

**Semuanya sudah siap pakai!** 

👉 **Start with**: `QUICK_START.md`

---

**Project Created: 2026-06-12**
**Status: Production Ready ✅**
**License: Free to use & modify**

---
