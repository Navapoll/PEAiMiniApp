/* ===================================
   PEAi Trader Mini App - JavaScript
   Telegram WebApp Integration
=================================== */

// Telegram WebApp instance
const tg = window.Telegram.WebApp;

// App State
let appState = {
  autoMode: false,
  symbol: 'EURUSD',
  timeframe: 'M15',
  voteBuy: 0,
  voteSell: 0,
  runB: 0,
  runS: 0,
  baseRange: 0,
  intensity: 0,
  timeAllowed: true,
  newsBlocked: false,
  isAbnormal: false,
  buySignal: false,
  sellSignal: false
};

// Initialize Telegram WebApp
function initTelegram() {
  tg.ready();
  tg.expand();

  // Set theme colors
  document.body.style.backgroundColor = tg.backgroundColor || '#1a1d21';

  // Update status
  updateStatusBadge('Connected', true);

  // Handle data from bot
  if (tg.initDataUnsafe && tg.initDataUnsafe.start_param) {
    handleStartParam(tg.initDataUnsafe.start_param);
  }
}

// Update connection status badge
function updateStatusBadge(text, connected) {
  const badge = document.getElementById('statusBadge');
  badge.textContent = text;
  badge.className = 'status-badge' + (connected ? ' connected' : '');
}

// Toggle Auto Trading
function toggleAuto() {
  appState.autoMode = !appState.autoMode;
  updateAutoButton();

  // Send command to bot
  const command = appState.autoMode ? '/auto_on' : '/auto_off';
  sendCommand(command);

  // Haptic feedback
  if (tg.HapticFeedback) {
    tg.HapticFeedback.impactOccurred('medium');
  }
}

// Update Auto button UI
function updateAutoButton() {
  const btn = document.getElementById('autoToggle');
  const icon = document.getElementById('autoIcon');
  const text = document.getElementById('autoText');

  if (appState.autoMode) {
    btn.classList.add('active');
    icon.textContent = '⚡';
    text.textContent = 'AUTO ON';
  } else {
    btn.classList.remove('active');
    icon.textContent = '⏸';
    text.textContent = 'AUTO OFF';
  }
}

// Close All Orders
function closeAllOrders() {
  if (tg.HapticFeedback) {
    tg.HapticFeedback.impactOccurred('heavy');
  }

  // Show confirmation
  tg.showConfirm('Close ALL orders?', (confirmed) => {
    if (confirmed) {
      sendCommand('/close_all');
      tg.showAlert('Close All command sent!');
    }
  });
}

// Send command to bot via sendData
function sendCommand(command) {
  if (tg.sendData) {
    tg.sendData(command);
  }
  console.log('Command sent:', command);
}

// Update Dashboard with new data
function updateDashboard(data) {
  if (!data) return;

  // Update state
  Object.assign(appState, data);

  // Update Symbol
  document.getElementById('symbolName').textContent = appState.symbol || 'EURUSD';
  document.getElementById('timeframe').textContent = appState.timeframe || 'M15';

  // Update Vote Pressure
  const totalVotes = appState.voteBuy + appState.voteSell || 1;
  const buyPercent = (appState.voteBuy / totalVotes) * 100;
  const sellPercent = (appState.voteSell / totalVotes) * 100;

  document.getElementById('pressureBuy').style.width = buyPercent + '%';
  document.getElementById('pressureSell').style.width = sellPercent + '%';
  document.getElementById('voteBuy').textContent = appState.voteBuy;
  document.getElementById('voteSell').textContent = appState.voteSell;

  // Update Stats
  document.getElementById('runB').textContent = appState.runB.toFixed(0);
  document.getElementById('runS').textContent = appState.runS.toFixed(0);
  document.getElementById('baseRange').textContent = appState.baseRange.toFixed(4);
  document.getElementById('intensity').textContent = appState.intensity.toFixed(2);

  // Update Signals
  updateSignalCard('sigBuy', 'buyStatus', appState.buySignal, 'READY');
  updateSignalCard('sigSell', 'sellStatus', appState.sellSignal, 'READY');

  // Update Filters
  updateFilter('filterTime', appState.timeAllowed);
  updateFilter('filterNews', !appState.newsBlocked);
  updateFilter('filterAbn', !appState.isAbnormal);

  // Update Auto button
  updateAutoButton();

  // Update timestamp
  document.getElementById('lastUpdate').textContent = new Date().toLocaleTimeString('th-TH');
}

// Update signal card
function updateSignalCard(cardId, statusId, isActive, activeText) {
  const card = document.getElementById(cardId);
  const status = document.getElementById(statusId);

  if (isActive) {
    card.classList.add('active');
    status.textContent = activeText;
  } else {
    card.classList.remove('active');
    status.textContent = '-';
  }
}

// Update filter item
function updateFilter(filterId, isOk) {
  const filter = document.getElementById(filterId);
  filter.classList.remove('active', 'blocked');
  filter.classList.add(isOk ? 'active' : 'blocked');
}

// Handle start parameter from bot
function handleStartParam(param) {
  try {
    const data = JSON.parse(decodeURIComponent(param));
    updateDashboard(data);
  } catch (e) {
    console.log('No start data');
  }
}

// Demo data for testing
function loadDemoData() {
  updateDashboard({
    symbol: 'EURUSD',
    timeframe: 'M15',
    voteBuy: 12,
    voteSell: 6,
    runB: 2,
    runS: 0,
    baseRange: 0.00125,
    intensity: 1.85,
    timeAllowed: true,
    newsBlocked: false,
    isAbnormal: false,
    buySignal: true,
    sellSignal: false,
    autoMode: false
  });
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
  initTelegram();

  // Load demo data for testing (remove in production)
  setTimeout(loadDemoData, 500);
});
