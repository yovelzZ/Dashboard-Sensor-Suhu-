// ================================
// DASHBOARD REAL-TIME TEMPERATURE
// Using Firebase REST API (No SDK needed)
// ================================

const FIREBASE_URL = 'https://sensor-suhu-36e9b-default-rtdb.firebaseio.com';

// State Management
let temperatureData = [];
let maxTemp = -Infinity;
let minTemp = Infinity;
let chart = null;
let eventSource = null;

// ================================
// FIREBASE REST API FUNCTIONS
// ================================

async function fetchTemperatureData() {
    try {
        const response = await fetch(`${FIREBASE_URL}/Ruangan/Suhu.json`);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const temp = await response.json();
        return temp;
    } catch (error) {
        console.error('❌ Error fetching temperature:', error.message);
        return null;
    }
}

async function fetchHumidityData() {
    try {
        const response = await fetch(`${FIREBASE_URL}/Ruangan/Kelembapan.json`);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const humidity = await response.json();
        return humidity;
    } catch (error) {
        console.error('❌ Error fetching humidity:', error.message);
        return null;
    }
}

// ================================
// REAL-TIME LISTENER (EventSource)
// ================================

function setupRealtimeListener() {
    console.log('📡 Setting up real-time listener...');
    
    if (eventSource) {
        eventSource.close();
    }
    
    // Use EventSource for real-time updates via REST API
    eventSource = new EventSource(`${FIREBASE_URL}/.json`);
    
    eventSource.onmessage = function(event) {
        try {
            if (event.data === 'null') return;
            const data = JSON.parse(event.data);
            
            // Check if it's Ruangan/Suhu update
            if (data.path === '/Ruangan/Suhu' && data.data !== null) {
                const temp = parseFloat(data.data);
                if (!isNaN(temp)) {
                    addTemperatureData(temp, Date.now());
                    updateAllDisplays();
                    console.log('✅ Temperature updated (real-time):', temp);
                }
            }
        } catch (error) {
            // Ignore parse errors for keep-alive messages
        }
    };
    
    eventSource.onerror = function(error) {
        console.error('❌ Real-time connection error');
        updateConnectionStatus(false);
        // Retry in 5 seconds
        setTimeout(() => {
            console.log('🔄 Reconnecting...');
            setupRealtimeListener();
        }, 5000);
    };
    
    console.log('✅ Real-time listener started');
    updateConnectionStatus(true);
}

// ================================
// DATA MANAGEMENT
// ================================

function addTemperatureData(temp, timestamp) {
    if (typeof temp !== 'number' || isNaN(temp)) return;
    
    temperatureData.push({
        value: temp,
        time: new Date(timestamp),
        formatted: new Date(timestamp).toLocaleTimeString('id-ID')
    });
    
    // Keep last 288 points (24 hours @ 5min intervals)
    if (temperatureData.length > 288) {
        temperatureData.shift();
    }
    
    // Update min/max
    maxTemp = Math.max(maxTemp, temp);
    minTemp = Math.min(minTemp, temp);
    
    // Save to localStorage
    localStorage.setItem('tempData', JSON.stringify(temperatureData));
    localStorage.setItem('maxTemp', maxTemp);
    localStorage.setItem('minTemp', minTemp);
}

// ================================
// UI UPDATE FUNCTIONS
// ================================

function updateAllDisplays() {
    updateCurrentTemp();
    updateStats();
    updateChart();
    updateTable();
    updateAlerts();
}

function updateCurrentTemp() {
    if (temperatureData.length === 0) return;
    
    const latest = temperatureData[temperatureData.length - 1];
    const temp = latest.value;
    
    document.getElementById('currentTemp').textContent = temp.toFixed(1);
    document.getElementById('currentTime').textContent = latest.formatted;
    updateIndicator(temp);
}

function updateIndicator(temp) {
    const indicator = document.getElementById('indicatorFill');
    let percentage = Math.max(0, Math.min(100, (temp - 10) * 5));
    indicator.style.width = percentage + '%';
    
    if (temp < 15) {
        indicator.style.background = 'linear-gradient(90deg, #00bfff, #0099ff)';
    } else if (temp < 25) {
        indicator.style.background = 'linear-gradient(90deg, #00ff00, #00dd00)';
    } else if (temp < 30) {
        indicator.style.background = 'linear-gradient(90deg, #ffff00, #ffaa00)';
    } else {
        indicator.style.background = 'linear-gradient(90deg, #ff6600, #ff0000)';
    }
}

function updateStats() {
    const temps = temperatureData.map(d => d.value);
    if (temps.length === 0) return;
    
    const max = Math.max(...temps);
    const min = Math.min(...temps);
    const avg = (temps.reduce((a, b) => a + b, 0) / temps.length).toFixed(1);
    
    document.getElementById('maxTemp').textContent = max.toFixed(1);
    document.getElementById('minTemp').textContent = min.toFixed(1);
    document.getElementById('avgTemp').textContent = avg;
}

function updateChart() {
    if (!chart) {
        if (temperatureData.length === 0) return;
        initializeChart();
        return;
    }
    
    const labels = temperatureData.map(d => d.formatted);
    const data = temperatureData.map(d => d.value);
    
    chart.data.labels = labels;
    chart.data.datasets[0].data = data;
    chart.update('none');
}

function updateTable() {
    const tbody = document.querySelector('.data-table tbody');
    if (!tbody) return;
    
    // Remove old rows except header
    const rows = tbody.querySelectorAll('tr:not(:first-child)');
    rows.forEach(row => row.remove());
    
    // Add recent data (last 10)
    const recent = temperatureData.slice(-10).reverse();
    
    recent.forEach(data => {
        const row = tbody.insertRow();
        
        let status = 'Normal ✅';
        if (data.value < 15) status = 'Dingin ❄️';
        else if (data.value > 30) status = 'Panas 🔥';
        
        row.innerHTML = `
            <td>${data.formatted}</td>
            <td><strong>${data.value.toFixed(1)}°C</strong></td>
            <td>${status}</td>
            <td>-</td>
        `;
    });
    
    document.getElementById('dataCount').textContent = `${temperatureData.length} data`;
}

function updateAlerts() {
    const container = document.getElementById('alertsContainer');
    container.innerHTML = '';
    
    if (temperatureData.length === 0) return;
    
    const latest = temperatureData[temperatureData.length - 1].value;
    
    if (latest < 10) {
        container.innerHTML = `
            <div class="status-item">
                <div class="status-icon offline"></div>
                <div class="status-info">
                    <span class="status-label">❄️ Suhu Sangat Dingin</span>
                    <span class="status-time">${latest.toFixed(1)}°C</span>
                </div>
            </div>
        `;
    } else if (latest > 35) {
        container.innerHTML = `
            <div class="status-item">
                <div class="status-icon offline"></div>
                <div class="status-info">
                    <span class="status-label">🔥 Suhu Sangat Panas</span>
                    <span class="status-time">${latest.toFixed(1)}°C</span>
                </div>
            </div>
        `;
    } else {
        container.innerHTML = `
            <div class="status-item">
                <div class="status-icon online"></div>
                <div class="status-info">
                    <span class="status-label">✅ Suhu Normal</span>
                    <span class="status-time">${latest.toFixed(1)}°C</span>
                </div>
            </div>
        `;
    }
}

function updateConnectionStatus(connected) {
    const status = document.getElementById('connectionStatus');
    if (connected) {
        status.textContent = '🟢 Terhubung ke Firebase';
        status.style.color = '#4ade80';
    } else {
        status.textContent = '🔴 Terputus';
        status.style.color = '#ef4444';
    }
}

// ================================
// CHART INITIALIZATION
// ================================

function initializeChart() {
    const ctx = document.getElementById('temperatureChart');
    if (!ctx) return;
    
    chart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: temperatureData.map(d => d.formatted),
            datasets: [{
                label: 'Suhu (°C)',
                data: temperatureData.map(d => d.value),
                borderColor: '#ff6b6b',
                backgroundColor: 'rgba(255, 107, 107, 0.1)',
                tension: 0.4,
                fill: true,
                pointRadius: 4,
                pointBackgroundColor: '#ff6b6b',
                pointBorderColor: '#fff',
                pointBorderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: true,
                    labels: { color: '#fff', font: { size: 12 } }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    min: 0,
                    max: 50,
                    ticks: { color: '#fff' },
                    grid: { color: 'rgba(255, 255, 255, 0.1)' }
                },
                x: {
                    ticks: { color: '#fff' },
                    grid: { color: 'rgba(255, 255, 255, 0.1)' }
                }
            }
        }
    });
}

// ================================
// INITIAL LOAD
// ================================

async function loadInitialData() {
    console.log('📥 Loading initial data from Firebase...');
    
    // Load from localStorage first
    const saved = localStorage.getItem('tempData');
    if (saved) {
        try {
            temperatureData = JSON.parse(saved);
            maxTemp = parseFloat(localStorage.getItem('maxTemp')) || -Infinity;
            minTemp = parseFloat(localStorage.getItem('minTemp')) || Infinity;
            console.log('✅ Loaded from cache:', temperatureData.length, 'entries');
        } catch (e) {
            console.warn('⚠️ Cache load failed');
        }
    }
    
    // Fetch fresh data
    const temp = await fetchTemperatureData();
    const humidity = await fetchHumidityData();
    
    if (temp !== null) {
        addTemperatureData(temp, Date.now());
        console.log('✅ Current temperature:', temp + '°C');
    } else {
        console.warn('⚠️ Could not fetch temperature');
    }
    
    if (humidity !== null) {
        console.log('✅ Current humidity:', humidity + '%');
    }
    
    initializeChart();
    updateAllDisplays();
    setupRealtimeListener();
}

// ================================
// PAGE INITIALIZATION
// ================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Dashboard starting...');
    loadInitialData();
    
    // Update clock
    setInterval(() => {
        if (temperatureData.length > 0) {
            document.getElementById('currentTime').textContent = 
                new Date().toLocaleTimeString('id-ID');
        }
    }, 1000);
});

// ================================
// CONSOLE DEBUG FUNCTIONS
// ================================

window.status = function() {
    console.log('📊 Dashboard Status:');
    console.log('  Points:', temperatureData.length);
    console.log('  Latest:', temperatureData.length > 0 ? 
        temperatureData[temperatureData.length - 1].value + '°C' : 'N/A');
    console.log('  Max:', maxTemp === -Infinity ? 'N/A' : maxTemp + '°C');
    console.log('  Min:', minTemp === Infinity ? 'N/A' : minTemp + '°C');
};

window.test = function() {
    console.log('🧪 Inserting test data...');
    const temp = 20 + Math.random() * 15;
    addTemperatureData(temp, Date.now());
    updateAllDisplays();
    console.log('✅ Added:', temp.toFixed(1) + '°C');
};

window.demo = function() {
    console.log('🎬 Demo mode: generating 24h of data');
    temperatureData = [];
    for (let i = 0; i < 24; i++) {
        const temp = 22 + Math.sin(i / 24 * Math.PI) * 8 + (Math.random() - 0.5) * 3;
        addTemperatureData(temp, Date.now() - (24 - i) * 3600000);
    }
    maxTemp = Math.max(...temperatureData.map(d => d.value));
    minTemp = Math.min(...temperatureData.map(d => d.value));
    updateAllDisplays();
    console.log('✅ Demo mode active - 24 data points');
};

window.fetch_data = async function() {
    console.log('📡 Fetching fresh data from Firebase...');
    const temp = await fetchTemperatureData();
    const humidity = await fetchHumidityData();
    console.log('  Temperature:', temp);
    console.log('  Humidity:', humidity);
    if (temp !== null && humidity !== null) {
        console.log('✅ Data retrieved successfully');
    }
};

console.log(`
╔════════════════════════════════════════╗
║     Dashboard Debug Commands           ║
╠════════════════════════════════════════╣
║  status()      - Show dashboard status ║
║  test()        - Insert test data      ║
║  demo()        - Start demo mode       ║
║  fetch_data()  - Fetch from Firebase   ║
╚════════════════════════════════════════╝
`);
