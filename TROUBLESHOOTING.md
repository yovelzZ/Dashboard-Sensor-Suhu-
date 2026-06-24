# 🔧 Troubleshooting Guide

## 🚨 Dashboard Tidak Connect ke Firebase

### Masalah: Status tetap 🔴 Terputus

**Solusi:**

1. **Check API Key**
   - Buka `firebase-config.js`
   - Pastikan API Key: `AIzaSyDD6502hYZKGYadoklXzfHQd--ZMZJ9p_s`
   - Jika tidak cocok, copy dari Firebase Console -> Settings -> Service Accounts

2. **Check Database URL**
   - Buka `firebase-config.js`
   - Pastikan URL: `https://sensor-suhu-36e9b-default-rtdb.firebaseio.com/`
   - Dari Firebase Console -> Realtime Database -> Data tab, copy URL

3. **Check Browser Console**
   ```
   F12 -> Console tab
   Cari message seperti:
   ✅ "Connected to Firebase" (bagus)
   ❌ "Cannot read property 'database'" (bad)
   ❌ "Permission denied" (security rules issue)
   ```

4. **Check Firebase Security Rules**
   - Buka Firebase Console
   - Realtime Database -> Rules tab
   - Pastikan ada:
   ```json
   {
     "rules": {
       "Ruangan": {
         ".read": true,
         ".write": true
       }
     }
   }
   ```

5. **Check Internet Connection**
   - Open devtools (F12)
   - Tab Network
   - Lihat ada request ke `firebaseio.com` yang sukses?
   - Jika merah = connection error atau CORS issue

---

## 📊 Dashboard Connect tapi Data Tidak Muncul

### Masalah: Status 🟢 Terhubung tapi table kosong

**Solusi:**

1. **Check Arduino Serial Output**
   - Buka Serial Monitor (115200 baud)
   - Tunggu output Arduino
   - Pastikan ada message:
   ```
   "Berhasil mengirim Suhu ke Firebase"
   "Berhasil mengirim Kelembapan ke Firebase"
   ```

2. **Verify Firebase Data**
   - Buka Firebase Console
   - Realtime Database -> Data tab
   - Cek folder `/Ruangan`
   - Pastikan ada:
   ```
   Ruangan/
   ├── Suhu: 25.5
   └── Kelembapan: 60.2
   ```
   - Jika tidak ada = Arduino tidak berhasil send

3. **Check Browser Console**
   ```
   F12 -> Console
   Cari message:
   ✅ "Temperature updated: 25.5"
   ❌ "undefined" atau error merah = parsing problem
   ```

4. **Restart Sequence**
   - Refresh dashboard (F5)
   - Reset Arduino (tekan RST button)
   - Tunggu 10 detik
   - Lihat apakah data update

5. **Check Data Path**
   - Edit `app.js`
   - Cari `database.ref('Ruangan/Suhu')`
   - Pastikan path benar sesuai Firebase structure

---

## 🖥️ Arduino Serial Monitor Tidak Menampilkan Output

### Masalah: Serial Monitor kosong atau character aneh

**Solusi:**

1. **Check Baud Rate**
   ```
   Serial Monitor -> Baud Rate: 115200
   (bukan 9600 atau yang lain)
   ```

2. **Check USB Connection**
   - Cabut USB cable
   - Tunggu 2 detik
   - Plug kembali
   - Board seharusnya reconnect

3. **Check Board Selection**
   ```
   Tools -> Board -> ESP8266 Boards -> NodeMCU 1.0
   atau
   Tools -> Board -> ESP32 Dev Module
   ```

4. **Check COM Port**
   ```
   Tools -> Port -> pilih COM yang aktif
   ```
   Biasanya COM3 atau COM4

5. **Check Driver**
   - Windows: CH340 driver mungkin perlu install
   - Download: https://www.wemos.cc/en/latest/ch340_driver.html
   - Install driver kemudian restart IDE

6. **Last Resort: Hard Reset**
   - Buka Arduino IDE
   - Sketch -> Upload (biarkan error terjadi)
   - Ctrl+Break atau unplug USB saat uploading
   - Plug USB kembali
   - Coba upload lagi

---

## 📡 Arduino Connect WiFi tapi Gagal Firebase

### Masalah: "WiFi Connected!" tapi "Firebase Auth Gagal"

**Solusi:**

1. **Check API Key Format**
   - Edit `arduino-sketch.ino`
   - Pastikan API Key:
   ```cpp
   #define API_KEY "AIzaSyDD6502hYZKGYadoklXzfHQd--ZMZJ9p_s"
   ```
   - No extra spaces atau quote issues

2. **Check Database URL Format**
   ```cpp
   #define DATABASE_URL "https://sensor-suhu-36e9b-default-rtdb.firebaseio.com/"
   ```
   - Must include `https://`
   - Must include trailing `/`

3. **Check Firebase Project**
   - Pastikan project "sensor-suhu" active
   - Jangan mix API key dari project lain

4. **Memory Issue**
   - Jika using ESP8266, memory might be low
   - Try reduce buffer size atau optimize code
   - Or use ESP32 (lebih besar memory)

5. **Auth Error**
   - Try re-upload library FirebaseESP32
   - Uninstall -> restart IDE -> install kembali

---

## 🔄 Data Update Lambat atau Tidak Real-Time

### Masalah: Update hanya sekali atau lambat banget

**Solusi:**

1. **Check Arduino Loop**
   - Edit `arduino-sketch.ino`
   - Cari `delay(5000);`
   - 5000 ms = 5 detik update interval
   - Adjust sesuai kebutuhan (misal: 2000 untuk 2 detik)

2. **Check WiFi Signal**
   ```
   Serial Monitor:
   WiFi status harus WL_CONNECTED (terus-terusan)
   Jika sering drop = WiFi signal lemah
   ```
   - Dekatkan router atau Arduino ke router

3. **Check Firebase Connection**
   - Jika sering disconnect, bisa:
   - Internet terlalu lambat
   - Paket data habis
   - Router unstable

4. **Check Dashboard Update Interval**
   - Edit `app.js`
   - Cari `database.ref('Ruangan/Suhu').on('value'...`
   - Dashboard listen real-time (instant update)
   - Jika tidak update = Firebase connection issue

---

## 💾 Data Tidak Tersimpan atau Reset

### Masalah: Data ilang saat refresh browser

**Solusi:**

1. **Check LocalStorage**
   ```
   F12 -> Application -> Storage -> Local Storage
   Cari: temperatureDashboard
   Jika tidak ada = localStorage disabled
   ```

2. **Enable LocalStorage**
   - Check privacy settings browser
   - Pastikan allow sites to save local data
   - Refresh dashboard

3. **Clear Storage**
   - Jika data corrupt:
   ```
   F12 -> Application -> Storage -> Local Storage
   Hapus entry "temperatureDashboard"
   Refresh page
   Data akan rebuild dari Firebase real-time
   ```

4. **Check Browser Settings**
   - Chrome: Settings -> Privacy -> Cookies and data
   - Pastikan "Include third-party cookies" enabled (jika perlu)
   - Atau whitelist firebaseio.com

---

## 📈 Grafik Tidak Tampil atau Error

### Masalah: Chart blank atau "Chart is not defined"

**Solusi:**

1. **Check Chart.js Load**
   ```
   F12 -> Network tab
   Cari: chart.min.js
   Pastikan status 200 (berhasil load)
   Jika 404 = CDN error atau offline
   ```

2. **Manual Check**
   ```
   F12 -> Console
   Ketik: Chart
   Harusnya return function, bukan "undefined"
   ```

3. **Internet Connection**
   - Chart.js load dari CDN
   - Jika offline = tidak bisa load
   - Bisa download locally jika perlu

4. **Canvas Element**
   - Edit `index.html`
   - Pastikan ada: `<canvas id="temperatureChart"></canvas>`
   - Jangan ubah ID-nya

5. **Refresh Hard**
   - F12 -> Network
   - Disable cache checkbox
   - Refresh page (Ctrl+F5)

---

## 🌡️ Sensor DHT Tidak Terbaca

### Masalah: "Gagal membaca dari sensor DHT"

**Solusi:**

1. **Check Wiring**
   ```
   DHT22 Pin 2 (DATA) -> GPIO4
   DHT22 Pin 1 (VCC) -> 3.3V or 5V
   DHT22 Pin 4 (GND) -> GND
   DHT22 Pin 3 -> (not used)
   ```
   - Pastikan kabel tidak loose
   - Ganti kabel jumper jika rusak

2. **Add Pull-Up Resistor**
   - Tambah 10kΩ resistor dari VCC ke DATA pin
   - Ini improve signal reliability

3. **Check Library Installation**
   ```
   Sketch -> Include Library -> Manage Libraries
   Search: DHT sensor library (Adafruit)
   Status harus: INSTALLED
   ```

4. **Check Sensor Type**
   - Edit `arduino-sketch.ino`
   - Pastikan: `#define DHTTYPE DHT22`
   - Atau DHT11 jika pakai tipe lain

5. **Try Different Pin**
   - Edit `arduino-sketch.ino`: `#define DHTPIN 5` (try GPIO5 instead of 4)
   - Some pins might not work properly

6. **Check Sensor Condition**
   - DHT sensor sensitif terhadap suhu ekstrem
   - Jika sudah tua (> 2 tahun) = reliability turun
   - Try ganti sensor baru

7. **Debug Output**
   ```cpp
   Tambah di loop():
   Serial.println("Reading sensor...");
   float h = dht.readHumidity();
   Serial.print("Humidity: ");
   Serial.println(h);
   
   Lihat di Serial Monitor hasil pembacaan
   ```

---

## 🔐 Permission Denied Error

### Masalah: "Permission denied" di Firebase

**Solusi:**

1. **Update Security Rules**
   - Firebase Console -> Realtime Database -> Rules
   - Ganti rules dengan:
   ```json
   {
     "rules": {
       ".read": true,
       ".write": true
     }
   }
   ```
   - Publish changes

2. **For Production** (more secure):
   ```json
   {
     "rules": {
       "Ruangan": {
         ".read": true,
         ".write": true,
         "$uid": {
           ".validate": "newData.isString()"
         }
       }
     }
   }
   ```

3. **Check Auth State**
   - Arduino: pastikan `Firebase.signUp()` berhasil
   - Dashboard: check browser console untuk auth messages

---

## 🆘 Masalah Tidak Terdaftar

### Langkah Debug Umum:

1. **Buka Browser Console**
   ```
   F12 -> Console tab
   Cari error message merah
   Screenshot dan cari solusi online
   ```

2. **Check Serial Monitor Arduino**
   ```
   115200 baud
   Lihat error message
   Cari di Arduino forum atau GitHub
   ```

3. **Check All Connections**
   ```
   WiFi: connected?
   Firebase: connected?
   Sensor: reading?
   Browser: online?
   ```

4. **Try Restart Everything**
   ```
   1. Close browser
   2. Reset Arduino (RST button)
   3. Restart WiFi/modem
   4. Open browser again
   5. Wait 10-15 seconds
   ```

5. **Check Firebase Quota**
   - If upload very often: might hit quota
   - Default free tier: 100 concurrent connections
   - Check Firebase Usage tab

---

## 📞 Still Need Help?

1. **Baca ulang dokumentasi:**
   - README.md - overview
   - QUICK_START.md - setup
   - CHECKLIST.md - verification
   - SETUP_GUIDE.md - detailed setup

2. **Google Error Message**
   - Copy exact error text
   - Paste ke Google
   - Biasanya ada solusi

3. **Check GitHub Issues**
   - FirebaseESP32 repo
   - DHT library repo
   - Search for similar issue

4. **Arduino Forum**
   - https://forum.arduino.cc/
   - Describe problem with details
   - Post sketch dan error message

---

**Last Updated: 2026-06-12**

**Remember: Restart often solves 90% of IoT problems! 🔄**
