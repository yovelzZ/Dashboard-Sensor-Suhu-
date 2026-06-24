# ✅ Checklist Verifikasi Dashboard & Arduino

## 🔍 Pre-Flight Check

### Arduino Setup
- [ ] ESP32/ESP8266 tersambung ke USB
- [ ] Arduino IDE terbuka
- [ ] Board manager sudah install ESP8266/ESP32
- [ ] Libraries terinstall:
  - [ ] FirebaseESP32
  - [ ] DHT sensor library (Adafruit)
  - [ ] ArduinoJson
- [ ] WiFi SSID & Password sudah benar di sketch
- [ ] API Key & Database URL sudah terisi
- [ ] Pin sensor DHT sudah sesuai (GPIO 4)

### Firebase Setup
- [ ] Project Firebase sudah dibuat
- [ ] Realtime Database sudah enable
- [ ] Database URL sesuai dengan di config
- [ ] Security Rules sudah di-set (read & write: true)
- [ ] Struktur data ada di `/Ruangan/Suhu` dan `/Ruangan/Kelembapan`

### Dashboard Files
- [ ] `index.html` ada di `c:\Suhu\`
- [ ] `styles.css` ada di `c:\Suhu\`
- [ ] `app.js` ada di `c:\Suhu\`
- [ ] `firebase-config.js` ada di `c:\Suhu\`

---

## 🚀 Upload & Test Arduino

### Step 1: Upload Sketch
```
1. Tools -> Board -> NodeMCU 1.0 (ESP8266)
   atau
   Board -> ESP32 Dev Module (ESP32)
2. Tools -> Port -> COM3 (atau port yang terdeteksi)
3. Sketch -> Upload
4. Tunggu sampai "Done uploading"
```
- [ ] Upload berhasil tanpa error

### Step 2: Monitor Serial
```
1. Tools -> Serial Monitor
2. Baud Rate: 115200
3. Tunggu output...
```

Seharusnya tampil:
```
Menghubungkan ke WiFi...
...........
Terhubung ke WiFi!
IP: 192.168.x.x
Menghubungkan ke Firebase...
Firebase Auth Berhasil!
Suhu: 25.5 °C | Kelembapan: 60.2 %
Berhasil mengirim Suhu ke Firebase
Berhasil mengirim Kelembapan ke Firebase
```

- [ ] WiFi connect berhasil
- [ ] Firebase auth berhasil
- [ ] Data terkirim ke Firebase

### Step 3: Verifikasi Firebase
1. Buka https://console.firebase.google.com
2. Pilih project "sensor-suhu"
3. Realtime Database -> Data tab
4. Lihat struktur:
```
sensor-suhu-36e9b/
└── Ruangan/
    ├── Suhu: 25.5
    └── Kelembapan: 60.2
```
- [ ] Data Suhu ada di Firebase
- [ ] Data Kelembapan ada di Firebase
- [ ] Nilai update setiap 5 detik

---

## 💻 Buka Dashboard

### Step 1: Buka File
```
1. Buka folder: C:\Suhu
2. Double-click: index.html
3. Pilih browser (Chrome recommended)
```

- [ ] Dashboard terbuka di browser

### Step 2: Tunggu Koneksi
```
Footer seharusnya berubah dari:
🔴 "Terputus" -> 🟢 "Terhubung"
```

- [ ] Status berubah ke Terhubung

### Step 3: Cek Data Muncul
Seharusnya muncul di dashboard:
```
- Suhu Saat Ini: 25.5°C (besar)
- Grafik mulai terisi
- Status item menampilkan kondisi
- Table data mulai terisi
```

- [ ] Suhu muncul di dashboard
- [ ] Grafik ada
- [ ] Status item ada
- [ ] Data table terisi

---

## 🧪 Test Update Real-Time

### Method 1: Ubah Suhu Fisik
```
1. Pegang sensor DHT dengan tangan
2. Lihat suhu meningkat di Serial Monitor
3. Check dashboard - seharusnya update otomatis dalam 5 detik
```

- [ ] Data update saat suhu berubah

### Method 2: Firebase Console
```
1. Buka Firebase Console
2. Realtime Database -> Data tab
3. Klik edit di Suhu value
4. Ubah ke suhu baru (misal 35.0)
5. Lihat dashboard - seharusnya update otomatis
```

- [ ] Dashboard update saat data berubah di Firebase

### Method 3: Browser Console
```
1. Buka dashboard
2. Tekan F12 -> Console tab
3. Seharusnya tampil log:
   - "Temperature updated: 25.5"
   - "Humidity updated: 60.2"
   - "Chart updated"
```

- [ ] Console log menunjukkan data update

---

## 🎨 Verify Dashboard Features

### Cards Section
- [ ] Suhu Saat Ini card terlihat dengan nilai besar
- [ ] Max Temperature card terlihat
- [ ] Min Temperature card terlihat
- [ ] Average Temperature card terlihat

### Indicator
- [ ] Temperature indicator bar ada dan bergerak
- [ ] Warna berubah sesuai suhu (biru/kuning/merah)

### Chart
- [ ] Grafik tampil dengan line chart
- [ ] Chart buttons ada (24J, 7H, 30H)
- [ ] Line muncul dan berkembang seiring data baru

### Status Section
- [ ] Live Update badge berkedip
- [ ] Status item menunjukkan kondisi suhu
- [ ] Humidity item menampilkan nilai kelembapan

### Data Table
- [ ] Tabel ada dengan header
- [ ] Data entries muncul di table
- [ ] Status badge warna benar sesuai kondisi

### Connection Status
- [ ] Footer menunjukkan status 🟢 Terhubung (hijau)
- [ ] Tidak ada error message di console

---

## ⚠️ Troubleshooting Checklist

Jika ada masalah, check:

### Arduino tidak connect WiFi
- [ ] WiFi SSID benar (case-sensitive)
- [ ] WiFi password benar
- [ ] WiFi signal kuat di lokasi Arduino
- [ ] Reset Arduino dengan tekan tombol RST

### Arduino tidak connect Firebase
- [ ] API Key benar di sketch
- [ ] Database URL benar di sketch
- [ ] Internet connection aktif
- [ ] Firebase project aktif

### Dashboard tidak update
- [ ] Browser sudah refresh (F5)
- [ ] Cache cleared (Ctrl+Shift+Del)
- [ ] Console F12 tidak ada error merah
- [ ] Connection status 🟢 Terhubung

### Data tidak muncul di table
- [ ] Wait 5-10 detik untuk first read
- [ ] Check Serial Monitor Arduino - ada output?
- [ ] Check Firebase Console - ada data?
- [ ] Refresh dashboard

---

## 📊 Expected Results

Setelah semua selesai, Anda seharusnya melihat:

### Real-Time Display
✅ Suhu update setiap 5 detik
✅ Grafik berkembang seiring waktu
✅ Min/Max/Avg calculate otomatis
✅ Status berubah sesuai suhu

### Alerts
✅ Peringatan muncul untuk suhu abnormal
✅ Status indicator berubah warna
✅ Alert item menampilkan pesan

### Data Persistence
✅ Data tetap ada saat refresh page
✅ History terakumulasi hingga 100 entry
✅ Table selalu menampilkan 10 data terbaru

### Responsive
✅ Dashboard bagus di desktop
✅ Dashboard responsive di tablet
✅ Dashboard mobile-friendly

---

## 🎉 Sukses!

Jika semua checklist tercentang ✅, maka:

✅ Arduino siap pakai
✅ Firebase siap pakai
✅ Dashboard siap pakai
✅ Monitoring real-time active

**Selamat! Sistem monitoring suhu Anda siap digunakan!** 🎊

---

## 📞 Quick Debug Reference

```bash
# Arduino Serial Output
Baud: 115200
Timeout: 115200

# Firebase Path Monitor
/Ruangan/Suhu
/Ruangan/Kelembapan

# Dashboard Files Location
C:\Suhu\index.html

# Browser Console (F12)
Check for: "Connected to Firebase"
Check for: "Temperature updated"
```

---

**Last Updated: 2026-06-12**
**Status: Ready to Deploy ✅**
