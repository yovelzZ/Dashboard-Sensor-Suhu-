# 🔧 Setup Guide - Dashboard Pendeteksi Suhu Real-Time

## 📋 Prerequisites

Pastikan Anda sudah memiliki:
- Browser modern (Chrome, Firefox, Safari, Edge)
- Akun Firebase (https://firebase.google.com)
- Arduino atau ESP8266/ESP32 (opsional, untuk mengirim data)
- Visual Studio Code atau text editor lain

## 🚀 Quick Start (Dashboard Only)

### 1. Buka Dashboard
```bash
# Cukup buka file index.html di browser
# Double-click file index.html atau drag ke browser
```

Dashboard akan mencoba terhubung ke Firebase. Jika Anda sudah punya data di Firebase, data akan langsung ditampilkan real-time.

## 🔥 Setup Lengkap dengan Arduino/ESP8266

### Step 1: Persiapan Hardware

#### Option A: Menggunakan DHT22 (Recommended)
```
DHT22 -> ESP8266
- VCC    -> 3.3V
- GND    -> GND  
- DATA   -> GPIO4 (D2)
- Add 10kΩ pull-up resistor dari VCC ke DATA
```

#### Option B: Menggunakan DS18B20
```
DS18B20 -> ESP8266
- GND    -> GND
- DATA   -> GPIO4 (D2)
- VCC    -> 3.3V
- Add 4.7kΩ pull-up resistor dari VCC ke DATA
```

### Step 2: Arduino IDE Setup

1. **Download Arduino IDE**
   - https://www.arduino.cc/en/software

2. **Tambah ESP8266 Board Manager**
   ```
   File -> Preferences
   Tambahkan URL: http://arduino.esp8266.com/stable/package_esp8266com_index.json
   OK
   ```

3. **Install Board Package**
   ```
   Tools -> Board -> Board Manager
   Cari "esp8266" -> Klik Install
   ```

4. **Install Libraries**
   ```
   Sketch -> Include Library -> Manage Libraries
   Cari dan Install:
   - FirebaseArduino
   - DHT sensor library
   - DallasTemperature (jika pakai DS18B20)
   ```

### Step 3: Update Arduino Sketch

Buka file `arduino-sketch.ino` dan update:

```cpp
// WiFi Credentials
#define WIFI_SSID "YOUR_WIFI_NAME"
#define WIFI_PASSWORD "YOUR_WIFI_PASSWORD"

// Firebase Config (sudah terisi)
#define FIREBASE_HOST "sensor-suhu-36e9b-default-rtdb.firebaseio.com"
#define FIREBASE_AUTH "AIzaSyDD6502hYZKGYadoklXzfHQd--ZMZJ9p_s"
```

### Step 4: Upload ke ESP8266

```
1. Tools -> Board -> ESP8266 Boards -> NodeMCU 1.0
2. Tools -> Port -> COM3 (atau port yang terdeteksi)
3. Tools -> Upload Speed -> 115200
4. Sketch -> Upload
```

### Step 5: Verifikasi Data

```
1. Tools -> Serial Monitor
2. Set Baud Rate: 115200
3. Lihat debug messages
4. Cek apakah data terkirim ke Firebase
```

## 📊 Firebase Setup (Jika Belum Ada)

### 1. Buat Project Firebase
```
1. Buka https://console.firebase.google.com
2. Klik "Add Project"
3. Masukkan nama: "sensor-suhu"
4. Finish
```

### 2. Setup Realtime Database
```
1. Klik "Realtime Database" di menu kiri
2. Klik "Create Database"
3. Pilih region: "asia-southeast1" (Singapore - terdekat)
4. Mulai dalam Locked Mode
5. Klik "Enable"
```

### 3. Setup Security Rules

```json
{
  "rules": {
    "sensor_data": {
      ".read": true,
      ".write": true
    }
  }
}
```

**PENTING**: Ini untuk development saja! Untuk production, gunakan authentication yang lebih ketat.

### 4. Copy Database URL
```
Realtime Database -> Data tab -> Copy URL
Contoh: https://sensor-suhu-36e9b-default-rtdb.firebaseio.com/
```

## 🧪 Testing & Demo

### Mode Demo (Tanpa Hardware)
Edit `app.js`, uncomment baris ini:
```javascript
startDemoMode();
```

Ini akan generate data dummy dan update setiap 2 detik.

### Testing dengan Manual Data
Di Firebase Console, buat structure:
```json
{
  "sensor_data": {
    "entry_1": {
      "temperature": 25.5,
      "timestamp": 1623456789000
    },
    "entry_2": {
      "temperature": 28.3,
      "timestamp": 1623456799000
    }
  }
}
```

Dashboard akan langsung menampilkan data real-time.

## 📱 Deploy Dashboard

### Option 1: GitHub Pages (Free)
```
1. Buat repository di GitHub
2. Push file ke folder root
3. Settings -> Pages -> Source: main branch
4. Link akan aktif dalam 1-2 menit
```

### Option 2: Netlify (Free)
```
1. Push ke GitHub
2. Buka https://app.netlify.com
3. Connect ke GitHub
4. Pilih repository
5. Deploy!
```

### Option 3: Firebase Hosting
```
1. npm install -g firebase-tools
2. firebase login
3. firebase init hosting
4. firebase deploy
```

## 🔐 Security Considerations

1. **API Key**: Jangan expose API key di production
2. **Firebase Rules**: Setup authentication yang proper
3. **HTTPS**: Gunakan HTTPS untuk dashboard
4. **Data Validation**: Validate data dari sensor sebelum kirim

## 🛠️ Troubleshooting

### Dashboard tidak update
```
1. F12 -> Console tab
2. Cek error messages
3. Verifikasi API key di firebase-config.js
4. Cek Firebase security rules
```

### Arduino tidak bisa connect WiFi
```
1. Cek WiFi SSID dan password di sketch
2. Cek baud rate: 115200
3. Restart ESP8266 (press RST button)
```

### Data tidak masuk Firebase
```
1. Cek Serial Monitor untuk error
2. Verifikasi koneksi WiFi
3. Cek Firebase security rules
4. Pastikan data path: /sensor_data/entry_*
```

### Chart tidak render
```
1. Cek internet connection (untuk load Chart.js)
2. Clear browser cache
3. Refresh page
4. Buka browser console untuk error
```

## 📚 Useful Links

- Firebase Console: https://console.firebase.google.com
- Arduino IDE: https://www.arduino.cc/en/software
- Chart.js Docs: https://www.chartjs.org
- DHT Sensor: https://www.adafruit.com/product/385
- ESP8266 Docs: https://arduino-esp8266.readthedocs.io

## 💡 Tips & Tricks

### Optimize Update Rate
Edit di `app.js`:
```javascript
const SEND_INTERVAL = 5000; // 5 detik
```

### Custom Thresholds
Edit di `app.js`:
```javascript
if (currentTemp > 45) { // Alert jika > 45°C
  // trigger warning
}
```

### Pindah ke Database Lain
Edit `firebase-config.js`:
```javascript
const firebaseConfig = {
    apiKey: "YOUR_NEW_API_KEY",
    databaseURL: "YOUR_NEW_DATABASE_URL"
};
```

## 🎉 Selesai!

Dashboard Anda sudah siap digunakan! Akses melalui:
- Local: `file:///path/to/index.html`
- Online: URL GitHub Pages/Netlify/Firebase Hosting

Enjoy monitoring suhu real-time! 🌡️✨

---

**Untuk bantuan lebih lanjut, cek README.md atau modifikasi sesuai kebutuhan Anda.**
