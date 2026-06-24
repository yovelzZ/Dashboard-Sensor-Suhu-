# 🚀 Panduan Koneksi Dashboard dengan Arduino

## ✅ Status: SIAP PAKAI

Dashboard sudah dikonfigurasi untuk membaca data **langsung dari struktur Firebase Anda**:
- Path: `/Ruangan/Suhu` (Temperature)
- Path: `/Ruangan/Kelembapan` (Humidity)

## 📌 Langkah-Langkah Setup

### 1. **Verifikasi Arduino Code** ✓
Kode Arduino Anda sudah benar dan mengirim data ke path yang tepat:
```cpp
Firebase.setFloat(fbdo, "/Ruangan/Suhu", t);
Firebase.setFloat(fbdo, "/Ruangan/Kelembapan", h);
```

### 2. **Buka Dashboard**
```
Langsung buka file: index.html di browser
```

### 3. **Tunggu Koneksi**
- Dashboard akan otomatis connect ke Firebase
- Tunggu status berubah dari 🔴 "Terputus" menjadi 🟢 "Terhubung"
- Data akan langsung muncul saat Arduino mengirim data

## 📊 Apa Yang Ditampilkan Dashboard

### Real-Time Display
- ✅ **Suhu Saat Ini** - Update setiap 5 detik dari Arduino
- ✅ **Kelembapan** - Ditampilkan di status panel
- ✅ **Grafik 24 Jam** - Trend suhu terakumulasi
- ✅ **Min/Max/Avg** - Statistik otomatis

### Status & Alerts
- ✅ Peringatan saat suhu abnormal
- ✅ Live indicator connection
- ✅ Timestamp setiap pengukuran

### Data Table
- ✅ 10 data terakhir dengan status
- ✅ Warna badge berbeda per kondisi

## 🔧 Konfigurasi yang Sudah Dilakukan

Dashboard sudah di-setup dengan:
```javascript
API_KEY: "AIzaSyDD6502hYZKGYadoklXzfHQd--ZMZJ9p_s"
DATABASE_URL: "https://sensor-suhu-36e9b-default-rtdb.firebaseio.com/"
```

Tidak perlu setup tambahan! Cukup buka dashboard dan data akan langsung muncul.

## 📱 Testing

### Cara 1: Arduino Real
```
1. Upload kode Arduino ke ESP32/ESP8266
2. Cek Serial Monitor (Baud 115200)
3. Pastikan "Berhasil mengirim Suhu ke Firebase" muncul
4. Buka dashboard
5. Data akan muncul otomatis
```

### Cara 2: Test Mode (Tanpa Arduino)
Jika ingin test dashboard tanpa Arduino terlebih dahulu:

Edit `app.js`, scroll ke bawah, uncomment baris ini:
```javascript
startDemoMode();
```

Data dummy akan otomatis generate dan dashboard akan update setiap 2 detik.

## ⚠️ Troubleshooting

### Dashboard tidak update/data tidak muncul?

1. **Buka Browser Console** (F12)
   - Cek apakah ada error message
   - Lihat di tab Console

2. **Verifikasi Data di Firebase**
   - Buka Firebase Console
   - Realtime Database -> Data tab
   - Pastikan ada `/Ruangan/Suhu` dan `/Ruangan/Kelembapan`

3. **Check Arduino Serial Monitor**
   ```
   Seharusnya tampil:
   - "Terhubung ke WiFi!"
   - "Firebase Auth Berhasil!"
   - "Berhasil mengirim Suhu ke Firebase"
   - "Berhasil mengirim Kelembapan ke Firebase"
   ```

4. **Cek WiFi Connection di Arduino**
   - Pastikan WiFi SSID dan password benar
   - Cek signal strength
   - Reset ESP32/ESP8266 (tekan tombol RST)

### Masih error setelah semua di-check?

```
1. Refresh page (Ctrl+F5 untuk hard refresh)
2. Clear browser cache (Ctrl+Shift+Del)
3. Buka dashboard lagi
4. Restart Arduino
```

## 🎯 Status Suhu Dashboard

| Suhu | Status | Indikator |
|------|--------|-----------|
| < 10°C | 🧊 Sangat Dingin | Merah |
| 10-20°C | ❄️ Dingin | Orange |
| 20-30°C | ✓ Normal | Hijau |
| 30-40°C | 🔥 Panas | Orange |
| > 40°C | 🌡️ Sangat Panas | Merah |

## 💾 Data Persistence

Dashboard otomatis menyimpan history di browser localStorage. Jadi bahkan jika refresh page, data 24 jam terakhir akan tetap tersimpan.

## 🌐 Akses Dashboard di Lain Waktu

Untuk akses dashboard dari perangkat lain atau online:

### Option 1: Local Network
```
1. Cari IP Address PC/server Anda
2. Share folder C:\Suhu via network
3. Akses dari device lain: \\IP_ADDRESS\Suhu\index.html
```

### Option 2: Online (Firebase Hosting)
```
1. npm install -g firebase-tools
2. cd C:\Suhu
3. firebase login
4. firebase init hosting
5. firebase deploy
6. Akses lewat URL yang disediakan
```

### Option 3: Netlify Drop
```
1. Buka https://app.netlify.com/drop
2. Drag folder C:\Suhu ke area drop
3. Dashboard langsung online!
```

## 📝 File-File Penting

| File | Kegunaan |
|------|----------|
| `index.html` | Struktur dashboard |
| `styles.css` | Design & styling |
| `app.js` | **Logic untuk baca Firebase** |
| `firebase-config.js` | Konfigurasi Firebase |

## 🎓 Customization

### Ubah Threshold Alert
Edit di `app.js`, cari fungsi `checkAlerts()`:
```javascript
if (currentTemp > 45) { // Ubah ke suhu yang Anda mau
    alerts.push({...});
}
```

### Ubah Warna Gradient
Edit di `styles.css`, cari `:root`:
```css
--primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Ubah Update Interval Arduino
Edit di `arduino-sketch.ino`:
```cpp
const unsigned long SEND_INTERVAL = 5000; // Ubah ke millisecond yang Anda mau
```

## ✨ Summary

✅ **Dashboard siap digunakan sekarang!**

- Tidak perlu setup Firebase tambahan
- Tidak perlu setup konfigurasi
- Cukup buka `index.html`
- Data akan langsung muncul saat Arduino mengirim

**Nikmati monitoring suhu real-time Anda! 🌡️**

---

## 📞 Quick Reference

**Untuk Monitor Sekarang:**
1. Upload Arduino code ke ESP32/ESP8266
2. Buka `index.html` di browser
3. Tunggu 5-10 detik
4. Data akan muncul! 🎉

**Untuk Test Tanpa Arduino:**
1. Edit `app.js` → uncomment `startDemoMode()`
2. Buka `index.html`
3. Lihat demo data real-time

---

**Created with ❤️ untuk IoT Temperature Monitoring**
