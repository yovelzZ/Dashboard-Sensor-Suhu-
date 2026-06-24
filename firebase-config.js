// Firebase Configuration - LENGKAP
const firebaseConfig = {
    apiKey: "AIzaSyDD6502hYZKGYadoklXzfHQd--ZMZJ9p_s",
    authDomain: "sensor-suhu-36e9b.firebaseapp.com",
    databaseURL: "https://sensor-suhu-36e9b-default-rtdb.firebaseio.com",
    projectId: "sensor-suhu-36e9b",
    storageBucket: "sensor-suhu-36e9b.firebasestorage.app",
    messagingSenderId: "975188139144",
    appId: "1:975188139144:web:5e1972951e3308f4ad133d",
    measurementId: "G-4RN5SBMP61"
};

// Initialize Firebase
try {
    if (!firebase.apps.length) {
        firebase.initializeApp(firebaseConfig);
    }
    console.log('✅ Firebase initialized successfully');
} catch (error) {
    console.error('❌ Firebase initialization error:', error);
}

// Get reference to database
const database = firebase.database();
