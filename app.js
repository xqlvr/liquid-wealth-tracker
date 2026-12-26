/* ===================================================================
   LIQUID WEALTH TRACKER - Application Logic
   Vanilla JavaScript ES6+ (Classic Script Mode)
   =================================================================== */

'use strict';

// ===================================================================
// STATE MANAGEMENT
// ===================================================================

const APP_STATE = {
    accounts: [],
    snapshots: [], // Historical net worth snapshots
    settings: {
        theme: 'light',
        audioEnabled: true,
        currency: 'USD'
    }
};

const CURRENCY_SYMBOLS = {
    USD: '$',
    EUR: '€',
    GBP: '£',
    JPY: '¥',
    IDR: 'Rp'
};

let allocationChart = null;
let trendChart = null;
let audioContext = null;
let currentEditingId = null;

// ===================================================================
// WEB AUDIO API - Sound Effects
// ===================================================================

function initAudio() {
    try {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    } catch (e) {
        console.warn('Web Audio API not supported', e);
    }
}

function playSound(type) {
    if (!APP_STATE.settings.audioEnabled || !audioContext) return;

    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    switch (type) {
        case 'click':
            oscillator.frequency.value = 600;
            gainNode.gain.setValueAtTime(0.08, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.05);
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.05);
            break;

        case 'success':
            oscillator.frequency.value = 800;
            gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.2);
            break;

        case 'delete':
            oscillator.frequency.value = 300;
            gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.15);
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.15);
            break;
    }
}

// ===================================================================
// LOCALSTORAGE PERSISTENCE
// ===================================================================

function saveToLocalStorage() {
    try {
        localStorage.setItem('liquidWealthTracker_state', JSON.stringify(APP_STATE));
    } catch (e) {
        console.error('Failed to save to localStorage', e);
        showToast('⚠️ Failed to save data', 'warning');
    }
}

function loadFromLocalStorage() {
    try {
        const saved = localStorage.getItem('liquidWealthTracker_state');
        if (saved) {
            const parsed = JSON.parse(saved);
            Object.assign(APP_STATE, parsed);

            // Ensure accounts have IDs
            APP_STATE.accounts = APP_STATE.accounts.map((acc, idx) => ({
                ...acc,
                id: acc.id || `acc_${Date.now()}_${idx}`
            }));
        }
    } catch (e) {
        console.error('Failed to load from localStorage', e);
    }
}

// ===================================================================
// CALCULATIONS
// ===================================================================

function calculateTotalNetWorth() {
    return APP_STATE.accounts.reduce((sum, acc) => sum + parseFloat(acc.balance), 0);
}

function calculateNetWorthChange() {
    if (APP_STATE.snapshots.length === 0) return null;

    const current = calculateTotalNetWorth();
    const previous = APP_STATE.snapshots[APP_STATE.snapshots.length - 1].amount;
    const change = current - previous;
    const percentChange = previous !== 0 ? (change / previous) * 100 : 0;

    return { change, percentChange };
}

function getAccountsByType() {
    const grouped = {};
    APP_STATE.accounts.forEach(acc => {
        if (!grouped[acc.type]) {
            grouped[acc.type] = 0;
        }
        grouped[acc.type] += parseFloat(acc.balance);
    });
    return grouped;
}

function formatCurrency(amount, currency = 'USD') {
    const symbol = CURRENCY_SYMBOLS[currency] || '$';
    return `${symbol}${parseFloat(amount).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function getAccountIcon(type) {
    const icons = {
        checking: '💵',
        savings: '🏦',
        investment: '📈',
        crypto: '₿',
        cash: '💰',
        other: '📦'
    };
    return icons[type] || '📦';
}

// ===================================================================
// ACCOUNT MANAGEMENT
// ===================================================================

function createAccount(accountData) {
    const account = {
        id: `acc_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        ...accountData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };

    APP_STATE.accounts.push(account);
    saveToLocalStorage();
    renderAccounts();
    updateDashboard();
    playSound('success');
}

function updateAccount(id, accountData) {
    const index = APP_STATE.accounts.findIndex(acc => acc.id === id);
    if (index !== -1) {
        APP_STATE.accounts[index] = {
            ...APP_STATE.accounts[index],
            ...accountData,
            updatedAt: new Date().toISOString()
        };
        saveToLocalStorage();
        renderAccounts();
        updateDashboard();
        playSound('success');
    }
}

function deleteAccount(id) {
    APP_STATE.accounts = APP_STATE.accounts.filter(acc => acc.id !== id);
    saveToLocalStorage();
    renderAccounts();
    updateDashboard();
    playSound('delete');
}

// ===================================================================
// UI RENDERING
// ===================================================================

function updateDashboard() {
    updateNetWorth();
    updateSummaryStats();
    updateAllocationChart();
    updateTrendChart();
}

function updateNetWorth() {
    const totalNetWorth = calculateTotalNetWorth();
    document.getElementById('totalNetWorth').textContent = formatCurrency(totalNetWorth);

    const change = calculateNetWorthChange();
    const changeElement = document.getElementById('netWorthChange');

    if (change) {
        const sign = change.change >= 0 ? '+' : '';
        changeElement.textContent = `${sign}${formatCurrency(Math.abs(change.change))} (${sign}${change.percentChange.toFixed(2)}%)`;
        changeElement.className = 'net-worth-change ' + (change.change >= 0 ? 'positive' : 'negative');
    } else {
        changeElement.textContent = '—';
        changeElement.className = 'net-worth-change';
    }
}

function updateSummaryStats() {
    document.getElementById('accountCount').textContent = APP_STATE.accounts.length;

    if (APP_STATE.accounts.length > 0) {
        const largest = APP_STATE.accounts.reduce((max, acc) =>
            parseFloat(acc.balance) > parseFloat(max.balance) ? acc : max
        );
        document.getElementById('largestAccount').textContent = `${largest.name} (${formatCurrency(largest.balance)})`;
    } else {
        document.getElementById('largestAccount').textContent = '—';
    }

    const now = new Date();
    document.getElementById('lastUpdated').textContent = now.toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

function renderAccounts() {
    const container = document.getElementById('accountsList');
    const emptyState = container.querySelector('.empty-state');

    if (APP_STATE.accounts.length === 0) {
        if (!emptyState) {
            container.innerHTML = `
                <div class="empty-state">
                    <i data-lucide="wallet"></i>
                    <p>No accounts yet. Add your first account to start tracking.</p>
                    <button id="demoAccountsBtn" class="btn-secondary">
                        <i data-lucide="database"></i> Load Demo Accounts
                    </button>
                </div>
            `;
            if (window.lucide) lucide.createIcons();
            document.getElementById('demoAccountsBtn').addEventListener('click', loadDemoAccounts);
        }
        return;
    }

    container.innerHTML = '';

    // Sort by balance descending
    const sorted = [...APP_STATE.accounts].sort((a, b) => parseFloat(b.balance) - parseFloat(a.balance));

    sorted.forEach(account => {
        const card = document.createElement('div');
        card.className = 'account-card';
        card.innerHTML = `
            <div class="account-info">
                <span class="account-icon">${getAccountIcon(account.type)}</span>
                <div class="account-details">
                    <h4>${escapeHtml(account.name)}</h4>
                    <span class="account-type">${account.type}</span>
                </div>
            </div>
            <span class="account-balance">${formatCurrency(account.balance, account.currency)}</span>
            <div class="account-actions">
                <button class="icon-btn edit" data-id="${account.id}" aria-label="Edit account">
                    <i data-lucide="edit-2"></i>
                </button>
                <button class="icon-btn delete" data-id="${account.id}" aria-label="Delete account">
                    <i data-lucide="trash-2"></i>
                </button>
            </div>
        `;
        container.appendChild(card);
    });

    if (window.lucide) lucide.createIcons();

    // Attach event listeners
    container.querySelectorAll('.edit').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.currentTarget.dataset.id;
            const account = APP_STATE.accounts.find(acc => acc.id === id);
            if (account) openModal(account);
        });
    });

    container.querySelectorAll('.delete').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.currentTarget.dataset.id;
            const account = APP_STATE.accounts.find(acc => acc.id === id);
            if (confirm(`Delete account "${account.name}"?`)) {
                deleteAccount(id);
                showToast('🗑️ Account deleted');
            }
        });
    });
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ===================================================================
// CHARTS (Chart.js)
// ===================================================================

function updateAllocationChart() {
    const canvas = document.getElementById('allocationChart');
    const ctx = canvas.getContext('2d');

    if (allocationChart) allocationChart.destroy();

    const byType = getAccountsByType();
    const labels = Object.keys(byType).map(type => type.charAt(0).toUpperCase() + type.slice(1));
    const data = Object.values(byType);

    const colors = {
        checking: '#3b82f6',
        savings: '#10b981',
        investment: '#8b5cf6',
        crypto: '#f59e0b',
        cash: '#22c55e',
        other: '#64748b'
    };

    const backgroundColors = Object.keys(byType).map(type => colors[type] || '#64748b');

    allocationChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: backgroundColors,
                borderWidth: 2,
                borderColor: getComputedStyle(document.documentElement).getPropertyValue('--color-surface')
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: getComputedStyle(document.documentElement).getPropertyValue('--color-text-primary'),
                        padding: 15,
                        font: { size: 13 }
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const label = context.label || '';
                            const value = context.parsed || 0;
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((value / total) * 100).toFixed(1);
                            return `${label}: ${formatCurrency(value)} (${percentage}%)`;
                        }
                    }
                }
            }
        }
    });
}

function updateTrendChart() {
    const canvas = document.getElementById('trendChart');
    const ctx = canvas.getContext('2d');

    if (trendChart) trendChart.destroy();

    // Get last 10 snapshots + current
    const snapshots = [...APP_STATE.snapshots].slice(-10);
    const current = {
        date: new Date().toISOString(),
        amount: calculateTotalNetWorth()
    };

    const allData = [...snapshots, current];
    const labels = allData.map(s => new Date(s.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
    const data = allData.map(s => s.amount);

    const isDark = APP_STATE.settings.theme === 'dark';

    trendChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Net Worth',
                data: data,
                borderColor: '#0ea5e9',
                backgroundColor: isDark ? 'rgba(14, 165, 233, 0.1)' : 'rgba(14, 165, 233, 0.05)',
                tension: 0.3,
                fill: true,
                pointRadius: 4,
                pointHoverRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return 'Net Worth: ' + formatCurrency(context.parsed.y);
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return formatCurrency(value);
                        },
                        color: isDark ? '#94a3b8' : '#64748b'
                    },
                    grid: {
                        color: isDark ? '#334155' : '#e2e8f0'
                    }
                },
                x: {
                    ticks: {
                        color: isDark ? '#94a3b8' : '#64748b'
                    },
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

// ===================================================================
// MODAL MANAGEMENT
// ===================================================================

function openModal(account = null) {
    const modal = document.getElementById('accountModal');
    const form = document.getElementById('accountForm');
    const title = document.getElementById('modalTitle');

    currentEditingId = account ? account.id : null;

    if (account) {
        title.textContent = 'Edit Account';
        document.getElementById('accountName').value = account.name;
        document.getElementById('accountType').value = account.type;
        document.getElementById('accountBalance').value = account.balance;
        document.getElementById('accountCurrency').value = account.currency;
        document.getElementById('accountNotes').value = account.notes || '';
    } else {
        title.textContent = 'Add Account';
        form.reset();
    }

    modal.classList.add('active');
    document.getElementById('accountName').focus();
    playSound('click');
}

function closeModal() {
    document.getElementById('accountModal').classList.remove('active');
    currentEditingId = null;
    playSound('click');
}

function handleAccountFormSubmit(e) {
    e.preventDefault();

    const accountData = {
        name: document.getElementById('accountName').value.trim(),
        type: document.getElementById('accountType').value,
        balance: document.getElementById('accountBalance').value,
        currency: document.getElementById('accountCurrency').value,
        notes: document.getElementById('accountNotes').value.trim()
    };

    if (currentEditingId) {
        updateAccount(currentEditingId, accountData);
        showToast('✅ Account updated');
    } else {
        createAccount(accountData);
        showToast('✅ Account created');
    }

    closeModal();
}

// ===================================================================
// SNAPSHOTS
// ===================================================================

function saveSnapshot() {
    const snapshot = {
        date: new Date().toISOString(),
        amount: calculateTotalNetWorth(),
        accountCount: APP_STATE.accounts.length
    };

    APP_STATE.snapshots.push(snapshot);
    saveToLocalStorage();
    updateDashboard();
    playSound('success');
    showToast('📸 Snapshot saved');
}

// ===================================================================
// DATA EXPORT
// ===================================================================

function exportToCSV() {
    if (APP_STATE.accounts.length === 0) {
        showToast('⚠️ No accounts to export', 'warning');
        return;
    }

    const BOM = '\uFEFF';
    const headers = ['Account Name', 'Type', 'Balance', 'Currency', 'Notes', 'Created', 'Updated'];

    const rows = APP_STATE.accounts.map(acc => [
        acc.name,
        acc.type,
        acc.balance,
        acc.currency,
        acc.notes || '',
        new Date(acc.createdAt).toLocaleString(),
        new Date(acc.updatedAt).toLocaleString()
    ]);

    const csvContent = [
        headers.join(','),
        ...rows.map(row => row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(','))
    ].join('\n');

    const blob = new Blob([BOM + csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `liquid-wealth-tracker_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    URL.revokeObjectURL(url);

    playSound('success');
    showToast('📊 CSV exported successfully');
}

function exportToJSON() {
    const dataStr = JSON.stringify(APP_STATE, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `liquid-wealth-tracker_backup_${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);

    playSound('success');
    showToast('💾 JSON backup exported');
}

function importFromJSON() {
    const fileInput = document.getElementById('fileInput');
    fileInput.click();
}

function handleFileImport(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(event) {
        try {
            const imported = JSON.parse(event.target.result);

            if (imported.accounts) {
                Object.assign(APP_STATE, imported);
                saveToLocalStorage();
                renderAccounts();
                updateDashboard();
                playSound('success');
                showToast('✅ Data imported successfully');
            } else {
                throw new Error('Invalid file format');
            }
        } catch (error) {
            console.error('Import failed', error);
            showToast('❌ Failed to import data', 'error');
        }
    };
    reader.readAsText(file);

    e.target.value = '';
}

function printReport() {
    playSound('click');
    window.print();
}

// ===================================================================
// DEMO DATA
// ===================================================================

function loadDemoAccounts() {
    const demoAccounts = [
        { name: 'Main Checking', type: 'checking', balance: '5250.00', currency: 'USD', notes: 'Primary bank account' },
        { name: 'Emergency Savings', type: 'savings', balance: '15000.00', currency: 'USD', notes: '6 months expenses' },
        { name: 'Retirement 401k', type: 'investment', balance: '87500.00', currency: 'USD', notes: 'Employer-matched' },
        { name: 'Brokerage Account', type: 'investment', balance: '23750.00', currency: 'USD', notes: 'Index funds' },
        { name: 'Bitcoin Wallet', type: 'crypto', balance: '8420.00', currency: 'USD', notes: 'Cold storage' },
        { name: 'Cash Reserve', type: 'cash', balance: '1200.00', currency: 'USD', notes: 'Home safe' }
    ];

    demoAccounts.forEach(acc => createAccount(acc));

    // Add some historical snapshots
    const now = Date.now();
    APP_STATE.snapshots = [
        { date: new Date(now - 30 * 24 * 60 * 60 * 1000).toISOString(), amount: 135000, accountCount: 6 },
        { date: new Date(now - 20 * 24 * 60 * 60 * 1000).toISOString(), amount: 137500, accountCount: 6 },
        { date: new Date(now - 10 * 24 * 60 * 60 * 1000).toISOString(), amount: 139200, accountCount: 6 }
    ];

    saveToLocalStorage();
    updateDashboard();
    showToast('🎮 Demo accounts loaded');
}

// ===================================================================
// THEME MANAGEMENT
// ===================================================================

function setTheme(theme) {
    APP_STATE.settings.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);

    const themeIcon = document.querySelector('#themeToggle i');
    if (themeIcon) {
        themeIcon.setAttribute('data-lucide', theme === 'dark' ? 'moon' : 'sun');
        if (window.lucide) lucide.createIcons();
    }

    // Update charts with new theme colors
    if (allocationChart || trendChart) {
        updateAllocationChart();
        updateTrendChart();
    }

    saveToLocalStorage();
}

function toggleTheme() {
    const newTheme = APP_STATE.settings.theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    playSound('click');
}

function initTheme() {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const savedTheme = APP_STATE.settings.theme;
    const initialTheme = savedTheme || (prefersDark ? 'dark' : 'light');
    setTheme(initialTheme);
}

// ===================================================================
// AUDIO TOGGLE
// ===================================================================

function toggleAudio() {
    APP_STATE.settings.audioEnabled = !APP_STATE.settings.audioEnabled;

    const audioIcon = document.querySelector('#audioToggle i');
    if (audioIcon) {
        audioIcon.setAttribute('data-lucide', APP_STATE.settings.audioEnabled ? 'volume-2' : 'volume-x');
        if (window.lucide) lucide.createIcons();
    }

    saveToLocalStorage();

    if (APP_STATE.settings.audioEnabled) {
        playSound('click');
    }
}

// ===================================================================
// TOAST NOTIFICATIONS
// ===================================================================

let toastTimeout = null;

function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');

    if (toastTimeout) {
        clearTimeout(toastTimeout);
    }

    toastMessage.textContent = message;
    toast.classList.add('show');

    toastTimeout = setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ===================================================================
// RESET DATA
// ===================================================================

function resetAllData() {
    if (confirm('⚠️ Reset all accounts and data? This cannot be undone!')) {
        localStorage.removeItem('liquidWealthTracker_state');

        APP_STATE.accounts = [];
        APP_STATE.snapshots = [];

        renderAccounts();
        updateDashboard();

        playSound('click');
        showToast('🔄 All data reset');
    }
}

// ===================================================================
// INITIALIZATION
// ===================================================================

function init() {
    // Initialize audio context
    initAudio();

    // Load saved data
    loadFromLocalStorage();

    // Initialize theme
    initTheme();

    // Render UI
    renderAccounts();
    updateDashboard();

    // Initialize Lucide icons
    if (window.lucide) {
        lucide.createIcons();
    }

    // Event Listeners - Controls
    document.getElementById('themeToggle').addEventListener('click', toggleTheme);
    document.getElementById('audioToggle').addEventListener('click', toggleAudio);

    // Event Listeners - Main Actions
    document.getElementById('addAccountBtn').addEventListener('click', () => openModal());

    // Event Listeners - Quick Actions
    document.getElementById('snapshotBtn').addEventListener('click', saveSnapshot);
    document.getElementById('exportCsvBtn').addEventListener('click', exportToCSV);
    document.getElementById('exportJsonBtn').addEventListener('click', exportToJSON);
    document.getElementById('importJsonBtn').addEventListener('click', importFromJSON);
    document.getElementById('printBtn').addEventListener('click', printReport);
    document.getElementById('resetBtn').addEventListener('click', resetAllData);

    // Event Listeners - Modal
    document.getElementById('closeModalBtn').addEventListener('click', closeModal);
    document.getElementById('cancelModalBtn').addEventListener('click', closeModal);
    document.getElementById('accountForm').addEventListener('submit', handleAccountFormSubmit);

    // Close modal on overlay click
    document.getElementById('accountModal').addEventListener('click', (e) => {
        if (e.target.id === 'accountModal') {
            closeModal();
        }
    });

    // Event Listener - File Import
    document.getElementById('fileInput').addEventListener('change', handleFileImport);

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        // Escape to close modal
        if (e.key === 'Escape') {
            const modal = document.getElementById('accountModal');
            if (modal.classList.contains('active')) {
                closeModal();
            }
        }

        // Ctrl/Cmd + N for new account
        if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
            e.preventDefault();
            openModal();
        }
    });

    console.log('💰 Liquid Wealth Tracker initialized!');
}

// Start the application
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
