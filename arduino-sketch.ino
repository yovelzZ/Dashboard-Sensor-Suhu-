/*
  Sketch Arduino untuk Sensor Suhu ke Firebase
  
  Hardware yang dibutuhkan:
  - Arduino (Uno, Mega, atau board dengan WiFi seperti NodeMCU ESP8266)
  - Sensor Suhu (DS18B20 atau DHT22)
  - USB Cable
  - Kabel jumper
  
  Library yang diperlukan:
  1. FirebaseArduino: https://github.com/FirebaseExtended/firebase-arduino
  2. DHT (jika pakai DHT22): https://github.com/adafruit/DHT-sensor-library
  3. OneWire (jika pakai DS18B20): Standard library
  4. DallasTemperature (jika pakai DS18B20): https://github.com/milesburton/Arduino-Temperature-Control-Library
  
  Installation:
  - Buka Arduino IDE
  - Sketch -> Include Library -> Manage Libraries
  - Cari dan install: FirebaseArduino, DHT sensor library, DallasTemperature
*/

#include <Arduino.h>
#include <WiFi.h>  // Ganti dengan WiFi.h untuk ESP8266 atau ESP32
#include "FirebaseArduino.h"
#include <DHT.h>

// ===== KONFIGURASI WIFI =====
#define WIFI_SSID "YOUR_WIFI_SSID"
#define WIFI_PASSWORD "YOUR_WIFI_PASSWORD"

// ===== KONFIGURASI FIREBASE =====
#define FIREBASE_HOST "sensor-suhu-36e9b-default-rtdb.firebaseio.com"
#define FIREBASE_AUTH "AIzaSyDD6502hYZKGYadoklXzfHQd--ZMZJ9p_s"

// ===== KONFIGURASI SENSOR =====
#define DHTPIN 4      // Pin data sensor DHT (GPIO 4 untuk ESP8266/ESP32)
#define DHTTYPE DHT22 // Jenis sensor: DHT22 atau DHT11

// ===== INISIALISASI SENSOR =====
DHT dht(DHTPIN, DHTTYPE);

// ===== GLOBAL VARIABLES =====
unsigned long lastSendTime = 0;
const unsigned long SEND_INTERVAL = 5000; // Update setiap 5 detik
float lastTemperature = 0;

void setup() {
  // Serial setup untuk debugging
  Serial.begin(115200);
  delay(1000);
  
  Serial.println("\n\n");
  Serial.println("======================================");
  Serial.println("  Temperature Sensor to Firebase");
  Serial.println("======================================");
  
  // Inisialisasi sensor
  dht.begin();
  Serial.println("[SENSOR] DHT initialized");
  
  // Koneksi WiFi
  connectToWiFi();
  
  // Koneksi Firebase
  Firebase.begin(FIREBASE_HOST, FIREBASE_AUTH);
  Serial.println("[FIREBASE] Connected to Firebase");
  
  delay(2000);
}

void loop() {
  // Cek koneksi WiFi
  if (WiFi.status() != WL_CONNECTED) {
    Serial.println("[WIFI] Connection lost, reconnecting...");
    connectToWiFi();
  }
  
  // Cek koneksi Firebase
  if (!Firebase.connected()) {
    Serial.println("[FIREBASE] Connection lost, reconnecting...");
    Firebase.begin(FIREBASE_HOST, FIREBASE_AUTH);
  }
  
  // Baca sensor setiap SEND_INTERVAL
  if (millis() - lastSendTime >= SEND_INTERVAL) {
    readAndSendTemperature();
    lastSendTime = millis();
  }
  
  delay(100);
}

void connectToWiFi() {
  Serial.print("[WIFI] Connecting to ");
  Serial.println(WIFI_SSID);
  
  WiFi.mode(WIFI_STA);
  WiFi.begin(WIFI_SSID, WIFI_PASSWORD);
  
  int attempts = 0;
  while (WiFi.status() != WL_CONNECTED && attempts < 20) {
    delay(500);
    Serial.print(".");
    attempts++;
  }
  
  if (WiFi.status() == WL_CONNECTED) {
    Serial.println();
    Serial.println("[WIFI] Connected!");
    Serial.print("[WIFI] IP: ");
    Serial.println(WiFi.localIP());
  } else {
    Serial.println();
    Serial.println("[WIFI] Connection failed!");
  }
}

void readAndSendTemperature() {
  // Baca sensor
  float temperature = dht.readTemperature();
  float humidity = dht.readHumidity();
  
  // Cek jika pembacaan gagal
  if (isnan(temperature) || isnan(humidity)) {
    Serial.println("[SENSOR] Failed to read from DHT sensor!");
    return;
  }
  
  // Tampilkan data
  Serial.print("[SENSOR] Temperature: ");
  Serial.print(temperature);
  Serial.print("°C, Humidity: ");
  Serial.print(humidity);
  Serial.println("%");
  
  // Siapkan data
  String entryPath = "/sensor_data/entry_" + String(millis());
  
  // Buat JSON object
  StaticJsonBuffer<200> jsonBuffer;
  JsonObject& json = jsonBuffer.createObject();
  json["temperature"] = temperature;
  json["humidity"] = humidity;
  json["timestamp"] = millis();
  json["status"] = getTemperatureStatus(temperature);
  
  // Kirim ke Firebase
  Firebase.set(entryPath, json);
  
  // Cek error
  if (Firebase.failed()) {
    Serial.print("[FIREBASE] Error: ");
    Serial.println(Firebase.error());
  } else {
    Serial.println("[FIREBASE] Data sent successfully!");
  }
  
  lastTemperature = temperature;
}

String getTemperatureStatus(float temp) {
  if (temp < 10) {
    return "VERY_COLD";
  } else if (temp < 20) {
    return "COLD";
  } else if (temp > 40) {
    return "VERY_HOT";
  } else if (temp > 30) {
    return "HOT";
  } else {
    return "NORMAL";
  }
}

/*
  ===== INFORMASI WIRING =====
  
  DHT22 Sensor ke ESP8266:
  - VCC (Pin 1) -> 3.3V atau 5V
  - GND (Pin 4) -> GND
  - DATA (Pin 2) -> GPIO4 (D2 pada ESP8266)
  - Pin 3 tidak terpakai
  
  Tambahkan pull-up resistor 10kΩ antara VCC dan DATA pin (optional, tapi recommended)
  
  ===== TESTING =====
  
  1. Update WIFI_SSID dan WIFI_PASSWORD sesuai WiFi Anda
  2. Upload sketch ke Arduino/ESP8266
  3. Buka Serial Monitor (Baud 115200)
  4. Lihat debug messages dan verifikasi data terkirim ke Firebase
  5. Buka dashboard di browser dan lihat real-time updates
  
  ===== ALTERNATIVE: MENGGUNAKAN SENSOR DS18B20 =====
  
  Ganti bagian sensor dengan:
  
  #include <OneWire.h>
  #include <DallasTemperature.h>
  
  #define ONE_WIRE_BUS 4  // GPIO4
  OneWire oneWire(ONE_WIRE_BUS);
  DallasTemperature sensors(&oneWire);
  
  // Di loop():
  sensors.requestTemperatures();
  float temperature = sensors.getTempCByIndex(0);
  
*/
