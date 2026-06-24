# 🔐 FIREBASE SETUP & RULES

## 📋 QUICK CHECKLIST

Sebelum data bisa masuk ke dashboard, pastikan:

- [ ] Firebase Project dibuat
- [ ] Realtime Database dibuat
- [ ] /Ruangan folder ada
- [ ] Security Rules di-set untuk allow read/write
- [ ] Arduino bisa connect ke Firebase

---

## 🛠️ STEP 1: Create Firebase Project

### Jika belum ada:

```
1. Buka: https://console.firebase.google.com
2. Klik: "Add Project" atau "+ Create a project"
3. Project name: "sensor-suhu"
4. Accept terms → Create project
5. Tunggu proses selesai
```

---

## 📊 STEP 2: Create Realtime Database

### Di Firebase Console:

```
1. Klik: "Realtime Database" (di menu kiri)
2. Klik: "Create Database"
3. Location: "Asia Southeast1 (Singapore)"
4. Mode: "Start in Locked Mode"
5. Klik: "Enable"

Tunggu ~1-2 menit sampai database siap.
```

---

## 🔓 STEP 3: Update Security Rules

### CRITICAL - Jangan skip ini!

```
1. Firebase Console → Realtime Database
2. Klik tab: "Rules"
3. Clear ALL existing rules
4. Copy-paste ini:

{
  "rules": {
    ".read": true,
    ".write": true
  }
}

5. Klik tombol: "Publish"
6. Confirm: "Publish"
7. Tunggu sampai hijau ✅
```

### Verifikasi:
```
Setelah publish, lihat status:
✅ Green checkmark = Rules active
❌ Red error = Something wrong, check syntax
```

### IMPORTANT:
```
⚠️ Ini DEVELOPMENT RULES saja!

Untuk PRODUCTION, gunakan:
{
  "rules": {
    "Ruangan": {
      ".read": true,
      ".write": "auth != null"
    }
  }
}

Dengan proper authentication setup.
```

---

## 📁 STEP 4: Create Data Structure

### Option A: Manual (via Firebase Console)

```
1. Firebase Console → Realtime Database → Data tab
2. Klik icon "+" di root (sebelah kiri)
3. Masukkan:
   Key: "Ruangan"
   Klik: "Add"

4. Sekarang klik "Ruangan" folder
5. Klik "+" untuk add child
6. Masukkan:
   Key: "Suhu"
   Value: 25.5
   Type: Number
   Klik: "Add"

7. Klik "+" lagi untuk child yang baru
8. Masukkan:
   Key: "Kelembapan"
   Value: 60.2
   Type: Number
   Klik: "Add"

Result:
├─ Ruangan/
   ├─ Suhu: 25.5
   └─ Kelembapan: 60.2
```

### Option B: Automatic (via Dashboard Console)

```javascript
// 1. Buka dashboard
// 2. F12 → Console
// 3. Copy-paste:

testData()

// Ini akan auto-create structure dengan Suhu: 25.5
```

---

## 🔑 STEP 5: Get Your Credentials

### Copy API Key & Database URL:

```
1. Firebase Console → Settings (gear icon)
2. Project Settings
3. Tab: "Service Accounts"
4. Scroll down ke: "REST API"
5. Copy: Firebase Realtime Database URL

Example:
https://sensor-suhu-36e9b-default-rtdb.firebaseio.com/
```

### Verify di Dashboard:

```
File: firebase-config.js

const firebaseConfig = {
    apiKey: "AIzaSyDD6502hYZKGYadoklXzfHQd--ZMZJ9p_s",
    databaseURL: "https://sensor-suhu-36e9b-default-rtdb.firebaseio.com/"
};

✅ Check if credentials match!
```

---

## ✅ VERIFICATION

### Check 1: Database Exists
```
Firebase Console → Realtime Database
Lihat: URL & dropdown menu ada?
✅ = Database OK
```

### Check 2: Rules Published
```
Rules tab → Green checkmark?
✅ = Rules OK
```

### Check 3: Data Structure
```
Data tab → Lihat /Ruangan folder?
                ├─ Suhu?
                └─ Kelembapan?
✅ = Structure OK
```

### Check 4: Dashboard Connection
```
Browser Console:
firebaseDebug()

Lihat: Connected: ✅
✅ = Connection OK
```

### Check 5: Read/Write Permission
```
Browser Console:
testData()

Lihat: "Successfully wrote"
✅ = Permissions OK
```

---

## 🚀 FULL SETUP FLOW

```
1. Create Firebase Project
   ↓
2. Create Realtime Database
   ↓
3. Update Security Rules (read: true, write: true)
   ↓
4. Create /Ruangan folder with /Suhu & /Kelembapan
   ↓
5. Verify credentials in firebase-config.js
   ↓
6. Test with: testData() in console
   ↓
7. Dashboard should show data!
   ↓
8. Upload Arduino for real data
   ↓
9. Realtime monitoring active! 🎉
```

---

## 🔧 TROUBLESHOOTING FIREBASE

### ❌ "Permission denied"

**Cause**: Security rules too strict

**Fix**:
```
1. Rules tab
2. Check rules allow:
   ".read": true
   ".write": true

3. If not there, update and Publish
```

---

### ❌ "Ruangan folder NOT FOUND"

**Cause**: Data structure not created

**Fix**:
```
Option 1: Create manually in Firebase Console
Option 2: Run testData() in console
Option 3: Upload Arduino to auto-create
```

---

### ❌ "Cannot connect"

**Cause**: Wrong credentials or no internet

**Fix**:
```
1. Check API Key in firebase-config.js
2. Check Database URL correct
3. Check internet connection
4. Refresh page
5. Check browser console for errors
```

---

### ❌ "Data not updating"

**Cause**: Listener not working or wrong path

**Fix**:
```
1. Check data path: should be /Ruangan/Suhu
2. Check rules allow read
3. Refresh dashboard
4. Check browser console for errors
5. Test: firebase.database().ref('Ruangan').once('value')
```

---

## 📊 EXPECTED DATA FORMAT

### Arduino sends:
```cpp
Firebase.setFloat(fbdo, "/Ruangan/Suhu", 25.5);
Firebase.setFloat(fbdo, "/Ruangan/Kelembapan", 60.2);
```

### Firebase stores:
```json
{
  "Ruangan": {
    "Suhu": 25.5,
    "Kelembapan": 60.2
  }
}
```

### Dashboard reads:
```javascript
database.ref('Ruangan/Suhu').on('value', (snapshot) => {
    // snapshot.val() = 25.5
});

database.ref('Ruangan/Kelembapan').on('value', (snapshot) => {
    // snapshot.val() = 60.2
});
```

---

## 🎯 PRODUCTION RULES (Advanced)

```json
{
  "rules": {
    "Ruangan": {
      ".read": true,
      ".write": "auth != null",
      "Suhu": {
        ".validate": "newData.isNumber() && newData.val() > -50 && newData.val() < 100"
      },
      "Kelembapan": {
        ".validate": "newData.isNumber() && newData.val() >= 0 && newData.val() <= 100"
      }
    }
  }
}
```

**Features:**
- ✅ Public read (anyone can read)
- ✅ Authenticated write (only authenticated users)
- ✅ Data validation (ensure values are within range)
- ✅ Type checking (must be numbers)

**Setup:**
1. Enable Authentication (Firebase Console)
2. Use above rules
3. Arduino authenticates first
4. Then can write data

---

## 📝 CHECKLIST FOR DEPLOYMENT

```
DEVELOPMENT (Current):
✅ Read: true
✅ Write: true
✅ Anyone can access
✅ Good for testing
❌ Not secure for production

PRODUCTION (Later):
[ ] Enable Authentication
[ ] Update rules for auth
[ ] Implement user management
[ ] Add validation rules
[ ] Monitor usage
[ ] Set up backups
[ ] Enable SSL/TLS
```

---

## 🔐 SECURITY BEST PRACTICES

### DON'T:
```
❌ Leave ".write": true in production
❌ Expose API key in client-side code
❌ Allow anonymous writes
❌ Store sensitive data in plaintext
❌ Skip security rules
```

### DO:
```
✅ Use authentication for writes
✅ Validate all data on server
✅ Use environment variables for secrets
✅ Regular security audits
✅ Monitor database usage
✅ Set up rate limiting
✅ Backup data regularly
✅ Use HTTPS only
```

---

## 🧪 TEST FIREBASE

### Test 1: Can Read?
```javascript
// Console:
database.ref('Ruangan/Suhu').once('value', (snap) => {
    console.log('Read:', snap.val());
});
```

### Test 2: Can Write?
```javascript
// Console:
database.ref('Ruangan/Suhu').set(99)
    .then(() => console.log('✅ Write OK'))
    .catch(err => console.log('❌ Write error:', err.message));
```

### Test 3: Realtime Sync?
```javascript
// Console:
database.ref('Ruangan/Suhu').on('value', (snap) => {
    console.log('Value changed to:', snap.val());
});

// Now go to Firebase Console and edit value
// Watch console update in real-time
```

---

## 📞 FIREBASE DOCUMENTATION

- Main: https://firebase.google.com/docs/database
- Security Rules: https://firebase.google.com/docs/rules
- Real-time updates: https://firebase.google.com/docs/database/web/read-and-write

---

## ✨ SUMMARY

**Untuk data masuk ke dashboard, butuh:**

1. ✅ Firebase Project
2. ✅ Realtime Database
3. ✅ Security Rules (allow read/write)
4. ✅ /Ruangan folder
5. ✅ /Ruangan/Suhu field
6. ✅ /Ruangan/Kelembapan field
7. ✅ Arduino sending data ke paths tersebut

**Semuanya done? Dashboard will update real-time!** 🎉

---

**Created: 2026-06-12**
**Status: Ready for use**
