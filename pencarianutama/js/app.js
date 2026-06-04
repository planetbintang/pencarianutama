// Application State
const AppState = {
    currentUser: 'user',
    isAdmin: false,
    startTime: Date.now(),
    totalSearches: 0,
    totalVisitors: 0,
    totalData: 0,
    onlineUsers: 0,
    files: [],
    logs: []
};

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    setupEventListeners();
    loadDashboardData();
    startTrafficSimulation();
    updateUptime();
    loadFiles();
    addLog('System initialized successfully', 'success');
}

// Event Listeners Setup
function setupEventListeners() {
    // Theme Toggle
    document.getElementById('theme-toggle').addEventListener('click', toggleTheme);
    
    // User Menu
    document.getElementById('user-menu').addEventListener('click', toggleUserDropdown);
    
    // Dropdown Menu Links
    document.querySelectorAll('[data-tab]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const tabId = this.getAttribute('data-tab');
            switchTab(tabId);
        });
    });
    
    // Close dropdowns when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('#user-menu') && !e.target.closest('.user-dropdown')) {
            document.getElementById('user-dropdown').classList.remove('show');
        }
    });
    
    // Search input enter key
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }
}

// Tab Switching
function switchTab(tabId) {
    // Hide all tabs
    document.querySelectorAll('.tab-pane').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Remove active class from all nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    
    // Show selected tab
    const targetTab = document.getElementById(tabId);
    if (targetTab) {
        targetTab.classList.add('active');
    }
    
    // Update nav link active state
    const activeLink = document.querySelector(`[data-tab="${tabId}"]`);
    if (activeLink) {
        activeLink.classList.add('active');
    }
    
    // Track page view
    trackPageView(tabId);
}

// Theme Toggle
function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const icon = document.querySelector('#theme-toggle i');
    if (document.body.classList.contains('dark-mode')) {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
}

// User Dropdown Toggle
function toggleUserDropdown() {
    const dropdown = document.getElementById('user-dropdown');
    dropdown.classList.toggle('show');
}

// Dashboard Data Loading
function loadDashboardData() {
    // Simulate loading data
    AppState.totalSearches = Math.floor(Math.random() * 10000) + 5000;
    AppState.totalVisitors = Math.floor(Math.random() * 5000) + 2000;
    AppState.totalData = Math.floor(Math.random() * 1000) + 500;
    
    // Update DOM
    document.getElementById('total-searches').textContent = formatNumber(AppState.totalSearches);
    document.getElementById('total-visitors').textContent = formatNumber(AppState.totalVisitors);
    document.getElementById('total-data').textContent = formatNumber(AppState.totalData);
    
    // Load sample data for tables
    loadDatabaseSample();
    loadVisitorsSample();
    loadArticlesSample();
    loadMediaSample();
    loadAdminUsersSample();
}

// Format Number with Commas
function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// Search Functionality
function performSearch() {
    const query = document.getElementById('search-input').value.trim();
    if (!query) return;
    
    AppState.totalSearches++;
    document.getElementById('total-searches').textContent = formatNumber(AppState.totalSearches);
    
    const resultsDiv = document.getElementById('search-results');
    resultsDiv.innerHTML = `
        <div class="card">
            <h3>Hasil Pencarian untuk "${query}"</h3>
            <p>Menemukan ${Math.floor(Math.random() * 100)} hasil</p>
            <div style="margin-top: 1rem;">
                <div class="search-result-item" style="padding: 1rem; border-bottom: 1px solid var(--border-color);">
                    <h4 style="color: var(--primary-color);">Hasil 1 - ${query}</h4>
                    <p style="color: var(--secondary-color); font-size: 0.875rem;">Deskripsi hasil pencarian pertama untuk kata kunci Anda.</p>
                </div>
                <div class="search-result-item" style="padding: 1rem; border-bottom: 1px solid var(--border-color);">
                    <h4 style="color: var(--primary-color);">Hasil 2 - ${query}</h4>
                    <p style="color: var(--secondary-color); font-size: 0.875rem;">Deskripsi hasil pencarian kedua untuk kata kunci Anda.</p>
                </div>
                <div class="search-result-item" style="padding: 1rem;">
                    <h4 style="color: var(--primary-color);">Hasil 3 - ${query}</h4>
                    <p style="color: var(--secondary-color); font-size: 0.875rem;">Deskripsi hasil pencarian ketiga untuk kata kunci Anda.</p>
                </div>
            </div>
        </div>
    `;
    
    addLog(`Search performed: ${query}`, 'success');
}

// Database Sample Data
function loadDatabaseSample() {
    const tbody = document.getElementById('database-body');
    const sampleData = [
        { id: 1, name: 'Database Utama', type: 'MySQL', size: '2.5 GB', date: '2024-01-15' },
        { id: 2, name: 'Cache Storage', type: 'Redis', size: '512 MB', date: '2024-01-14' },
        { id: 3, name: 'User Data', type: 'PostgreSQL', size: '1.8 GB', date: '2024-01-13' },
        { id: 4, name: 'Logs Archive', type: 'MongoDB', size: '3.2 GB', date: '2024-01-12' },
        { id: 5, name: 'Session Store', type: 'Redis', size: '256 MB', date: '2024-01-11' }
    ];
    
    tbody.innerHTML = sampleData.map(item => `
        <tr>
            <td>${item.id}</td>
            <td>${item.name}</td>
            <td>${item.type}</td>
            <td>${item.size}</td>
            <td>${item.date}</td>
            <td>
                <button class="btn btn-sm btn-primary" onclick="viewItem(${item.id})">View</button>
                <button class="btn btn-sm btn-danger" onclick="deleteItem(${item.id})">Delete</button>
            </td>
        </tr>
    `).join('');
}

// Visitors Sample Data
function loadVisitorsSample() {
    const tbody = document.getElementById('visitors-body');
    const locations = ['Jakarta', 'Bandung', 'Surabaya', 'Medan', 'Semarang'];
    const browsers = ['Chrome', 'Firefox', 'Safari', 'Edge'];
    
    const visitors = Array.from({ length: 10 }, (_, i) => ({
        ip: `192.168.1.${i + 1}`,
        location: locations[Math.floor(Math.random() * locations.length)],
        browser: browsers[Math.floor(Math.random() * browsers.length)],
        time: new Date(Date.now() - Math.random() * 3600000).toLocaleTimeString()
    }));
    
    tbody.innerHTML = visitors.map(v => `
        <tr>
            <td>${v.ip}</td>
            <td>${v.location}</td>
            <td>${v.browser}</td>
            <td>${v.time}</td>
        </tr>
    `).join('');
}

// Articles Sample
function loadArticlesSample() {
    const container = document.getElementById('articles-list');
    const articles = [
        { title: 'Panduan SEO 2024', excerpt: 'Tips optimasi mesin pencari terbaru', date: '2024-01-15' },
        { title: 'Tutorial JavaScript', excerpt: 'Belajar JavaScript dari dasar', date: '2024-01-14' },
        { title: 'Web Development Trends', excerpt: 'Tren pengembangan web modern', date: '2024-01-13' },
        { title: 'Database Optimization', excerpt: 'Cara mengoptimalkan database', date: '2024-01-12' }
    ];
    
    container.innerHTML = articles.map(a => `
        <div class="article-card">
            <div class="card-image"></div>
            <div class="card-body">
                <h4>${a.title}</h4>
                <p>${a.excerpt}</p>
                <small style="color: var(--secondary-color);">${a.date}</small>
            </div>
        </div>
    `).join('');
}

// Media Sample
function loadMediaSample() {
    const container = document.getElementById('media-gallery');
    const media = Array.from({ length: 8 }, (_, i) => ({
        name: `Media ${i + 1}`,
        type: 'image',
        size: `${(Math.random() * 5).toFixed(1)} MB`
    }));
    
    container.innerHTML = media.map(m => `
        <div class="media-card">
            <div class="card-image"></div>
            <div class="card-body">
                <h4>${m.name}</h4>
                <p>${m.type} - ${m.size}</p>
            </div>
        </div>
    `).join('');
}

// Admin Users Sample
function loadAdminUsersSample() {
    const tbody = document.getElementById('admin-users-body');
    const users = [
        { name: 'admin', role: 'Administrator', status: 'Active' },
        { name: 'user1', role: 'Editor', status: 'Active' },
        { name: 'user2', role: 'Viewer', status: 'Inactive' },
        { name: 'moderator', role: 'Moderator', status: 'Active' }
    ];
    
    tbody.innerHTML = users.map(u => `
        <tr>
            <td>${u.name}</td>
            <td>${u.role}</td>
            <td><span style="color: ${u.status === 'Active' ? 'var(--success-color)' : 'var(--danger-color)'}">${u.status}</span></td>
            <td>
                <button class="btn btn-sm btn-primary" onclick="editUser('${u.name}')">Edit</button>
                <button class="btn btn-sm btn-danger" onclick="deleteUser('${u.name}')">Delete</button>
            </td>
        </tr>
    `).join('');
}

// File Manager Functions
function loadFiles() {
    const grid = document.getElementById('file-grid');
    AppState.files = [
        { name: 'Documents', type: 'folder' },
        { name: 'Images', type: 'folder' },
        { name: 'Videos', type: 'folder' },
        { name: 'index.html', type: 'file' },
        { name: 'style.css', type: 'file' },
        { name: 'app.js', type: 'file' },
        { name: 'data.json', type: 'file' },
        { name: 'config.xml', type: 'file' }
    ];
    
    renderFiles();
}

function renderFiles() {
    const grid = document.getElementById('file-grid');
    grid.innerHTML = AppState.files.map(f => `
        <div class="file-item ${f.type}" onclick="openFile('${f.name}')">
            <i class="fas fa-${f.type === 'folder' ? 'folder' : 'file'}"></i>
            <span>${f.name}</span>
        </div>
    `).join('');
}

function uploadFile() {
    alert('Upload file functionality - Select a file to upload');
    addLog('File upload initiated', 'info');
}

function createFolder() {
    const name = prompt('Enter folder name:');
    if (name) {
        AppState.files.push({ name, type: 'folder' });
        renderFiles();
        addLog(`Folder created: ${name}`, 'success');
    }
}

function deleteSelected() {
    alert('Delete selected files functionality');
}

function openFile(name) {
    addLog(`File opened: ${name}`, 'info');
}

// Editor Functions
function saveContent() {
    const content = document.getElementById('code-editor').value;
    if (content) {
        alert('Content saved successfully!');
        addLog('Content saved to editor', 'success');
    }
}

function clearEditor() {
    document.getElementById('code-editor').value = '';
    addLog('Editor cleared', 'info');
}

// Converter Functions
function convertFile() {
    const type = document.getElementById('convert-type').value;
    const file = document.getElementById('convert-file').files[0];
    if (file) {
        alert(`Converting ${file.name} to ${type} format...`);
        addLog(`File conversion started: ${file.name} to ${type}`, 'info');
    } else {
        alert('Please select a file to convert');
    }
}

// Optimizer Functions
function optimizeSite() {
    alert('Optimizing site performance...');
    addLog('Site optimization completed', 'success');
}

function clearCache() {
    alert('Cache cleared successfully!');
    addLog('Cache cleared', 'success');
}

function minifyFiles() {
    alert('Minifying CSS and JS files...');
    addLog('Files minified', 'success');
}

// Backup Functions
function createBackup() {
    alert('Creating backup...');
    addLog('Backup created', 'success');
}

function restoreBackup() {
    alert('Restore backup functionality');
}

function scheduleBackup() {
    alert('Schedule backup functionality');
}

// Traffic Simulation
function startTrafficSimulation() {
    setInterval(() => {
        // Update online users
        AppState.onlineUsers = Math.floor(Math.random() * 50) + 10;
        document.getElementById('online-count').textContent = AppState.onlineUsers;
        
        // Update page views
        const pageViews = Math.floor(Math.random() * 10000) + 5000;
        document.getElementById('page-views').textContent = formatNumber(pageViews);
        
        // Update unique visitors
        const uniqueVisitors = Math.floor(Math.random() * 5000) + 2000;
        document.getElementById('unique-visitors').textContent = formatNumber(uniqueVisitors);
        
        // Update bounce rate
        const bounceRate = (Math.random() * 40 + 20).toFixed(1);
        document.getElementById('bounce-rate').textContent = `${bounceRate}%`;
        
        // Add live activity
        addLiveActivity();
        
    }, 3000);
}

function addLiveActivity() {
    const container = document.getElementById('live-activity');
    const actions = ['Viewed homepage', 'Performed search', 'Opened file manager', 'Checked analytics'];
    const action = actions[Math.floor(Math.random() * actions.length)];
    
    const div = document.createElement('div');
    div.className = 'activity-item';
    div.innerHTML = `
        <i class="fas fa-circle" style="color: var(--success-color); font-size: 0.5rem;"></i>
        <span>User ${Math.floor(Math.random() * 100)} - ${action}</span>
        <small style="color: var(--secondary-color); margin-left: auto;">Just now</small>
    `;
    
    container.insertBefore(div, container.firstChild);
    
    // Keep only last 10 activities
    while (container.children.length > 10) {
        container.removeChild(container.lastChild);
    }
}

// Uptime Counter
function updateUptime() {
    setInterval(() => {
        const elapsed = Date.now() - AppState.startTime;
        const hours = Math.floor(elapsed / (1000 * 60 * 60));
        document.getElementById('uptime').textContent = `${hours}h`;
    }, 60000);
}

// Page View Tracking
function trackPageView(pageId) {
    AppState.totalVisitors++;
    document.getElementById('total-visitors').textContent = formatNumber(AppState.totalVisitors);
    addLog(`Page view: ${pageId}`, 'info');
}

// Admin Panel Functions
function showAdminPanel() {
    document.getElementById('admin-panel').classList.add('show');
    document.getElementById('user-dropdown').classList.remove('show');
}

function closeAdminPanel() {
    document.getElementById('admin-panel').classList.remove('show');
}

function showAdminTab(tabName) {
    // Hide all admin tabs
    document.querySelectorAll('.admin-tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Remove active from all buttons
    document.querySelectorAll('.admin-tab').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected tab
    document.getElementById(`admin-${tabName}`).classList.add('active');
    
    // Activate button
    event.target.classList.add('active');
}

function restartServer() {
    alert('Restarting server...');
    addLog('Server restart initiated', 'warning');
}

function clearLogs() {
    AppState.logs = [];
    document.getElementById('logs-container').innerHTML = '';
    addLog('Logs cleared', 'success');
}

function resetSystem() {
    if (confirm('Are you sure you want to reset the system?')) {
        alert('System reset completed');
        addLog('System reset performed', 'warning');
    }
}

function editUser(username) {
    alert(`Edit user: ${username}`);
}

function deleteUser(username) {
    if (confirm(`Delete user ${username}?`)) {
        alert(`User ${username} deleted`);
        addLog(`User deleted: ${username}`, 'warning');
    }
}

function viewItem(id) {
    alert(`View item ${id}`);
}

function deleteItem(id) {
    if (confirm(`Delete item ${id}?`)) {
        alert(`Item ${id} deleted`);
        addLog(`Item deleted: ${id}`, 'warning');
    }
}

function showProfile() {
    alert('Profile page - User settings and information');
    document.getElementById('user-dropdown').classList.remove('show');
}

function logout() {
    if (confirm('Logout from system?')) {
        alert('Logged out successfully');
        addLog('User logged out', 'info');
        window.location.reload();
    }
    document.getElementById('user-dropdown').classList.remove('show');
}

// Logging System
function addLog(message, type = 'info') {
    const timestamp = new Date().toLocaleString();
    const log = { timestamp, message, type };
    AppState.logs.unshift(log);
    
    // Keep only last 50 logs
    if (AppState.logs.length > 50) {
        AppState.logs.pop();
    }
    
    // Update logs display if admin panel is open
    const logsContainer = document.getElementById('logs-container');
    if (logsContainer) {
        logsContainer.innerHTML = AppState.logs.map(l => `
            <div class="log-entry ${l.type}">
                [${l.timestamp}] ${l.message}
            </div>
        `).join('');
    }
}

// Utility Functions
function showAdminPanel() {
    AppState.isAdmin = true;
    document.getElementById('admin-panel').classList.add('show');
    document.getElementById('user-dropdown').classList.remove('show');
    addLog('Admin panel accessed', 'info');
}

// Initialize charts (placeholder for Chart.js integration)
function initCharts() {
    // This would integrate with Chart.js for real charts
    console.log('Charts initialized');
}

// Export functions for global access
window.switchTab = switchTab;
window.performSearch = performSearch;
window.uploadFile = uploadFile;
window.createFolder = createFolder;
window.deleteSelected = deleteSelected;
window.openFile = openFile;
window.saveContent = saveContent;
window.clearEditor = clearEditor;
window.convertFile = convertFile;
window.optimizeSite = optimizeSite;
window.clearCache = clearCache;
window.minifyFiles = minifyFiles;
window.createBackup = createBackup;
window.restoreBackup = restoreBackup;
window.scheduleBackup = scheduleBackup;
window.showAdminPanel = showAdminPanel;
window.closeAdminPanel = closeAdminPanel;
window.showAdminTab = showAdminTab;
window.restartServer = restartServer;
window.clearLogs = clearLogs;
window.resetSystem = resetSystem;
window.editUser = editUser;
window.deleteUser = deleteUser;
window.viewItem = viewItem;
window.deleteItem = deleteItem;
window.showProfile = showProfile;
window.logout = logout;
