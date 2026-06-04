// Admin Panel Application State
const AdminState = {
    users: [],
    logs: [],
    content: [],
    trafficData: []
};

// Initialize Admin Panel
document.addEventListener('DOMContentLoaded', function() {
    initializeAdminPanel();
});

function initializeAdminPanel() {
    setupAdminEventListeners();
    loadAdminDashboardData();
    startAdminUpdates();
}

// Setup Event Listeners
function setupAdminEventListeners() {
    // Sidebar toggle
    document.getElementById('sidebar-toggle').addEventListener('click', toggleSidebar);
    
    // Theme toggle
    document.getElementById('admin-theme-toggle').addEventListener('click', toggleAdminTheme);
    
    // Sidebar navigation
    document.querySelectorAll('.sidebar-nav a').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            switchAdminTab(targetId);
            
            // Update active state
            document.querySelectorAll('.sidebar-nav a').forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

// Toggle Sidebar
function toggleSidebar() {
    const sidebar = document.querySelector('.admin-sidebar');
    sidebar.classList.toggle('collapsed');
}

// Toggle Admin Theme
function toggleAdminTheme() {
    document.body.classList.toggle('dark-mode');
    const icon = document.querySelector('#admin-theme-toggle i');
    if (document.body.classList.contains('dark-mode')) {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
}

// Switch Admin Tab
function switchAdminTab(tabId) {
    // Hide all tabs
    document.querySelectorAll('.admin-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Show selected tab
    const targetTab = document.getElementById(tabId);
    if (targetTab) {
        targetTab.classList.add('active');
    }
    
    // Update header title
    const titles = {
        'dashboard': 'Dashboard',
        'users': 'User Management',
        'content': 'Content Management',
        'analytics': 'Analytics',
        'traffic': 'Traffic Analysis',
        'system': 'System Status',
        'security': 'Security Settings',
        'logs': 'System Logs',
        'settings': 'System Settings'
    };
    
    document.querySelector('.admin-header h1').textContent = titles[tabId] || 'Dashboard';
}

// Load Admin Dashboard Data
function loadAdminDashboardData() {
    // Load stats
    document.getElementById('admin-total-users').textContent = formatNumber(Math.floor(Math.random() * 500) + 200);
    document.getElementById('admin-total-searches').textContent = formatNumber(Math.floor(Math.random() * 10000) + 5000);
    document.getElementById('admin-page-views').textContent = formatNumber(Math.floor(Math.random() * 50000) + 20000);
    
    // Load recent users
    loadRecentUsers();
    
    // Load activity feed
    loadActivityFeed();
    
    // Load users table
    loadAdminUsersTable();
    
    // Load content grid
    loadAdminContentGrid();
    
    // Load traffic data
    loadTrafficData();
    
    // Load logs
    loadAdminLogs();
}

// Load Recent Users
function loadRecentUsers() {
    const tbody = document.getElementById('admin-recent-users');
    const users = [
        { name: 'john_doe', email: 'john@example.com', role: 'Editor', status: 'Active', lastActive: '2 min ago' },
        { name: 'jane_smith', email: 'jane@example.com', role: 'Author', status: 'Active', lastActive: '5 min ago' },
        { name: 'bob_wilson', email: 'bob@example.com', role: 'Viewer', status: 'Inactive', lastActive: '1 day ago' },
        { name: 'alice_brown', email: 'alice@example.com', role: 'Editor', status: 'Active', lastActive: '10 min ago' }
    ];
    
    tbody.innerHTML = users.map(u => `
        <tr>
            <td>${u.name}</td>
            <td>${u.email}</td>
            <td>${u.role}</td>
            <td><span class="status-badge ${u.status === 'Active' ? 'online' : 'offline'}">${u.status}</span></td>
            <td>${u.lastActive}</td>
            <td>
                <button class="btn btn-sm btn-primary" onclick="editAdminUser('${u.name}')">Edit</button>
            </td>
        </tr>
    `).join('');
}

// Load Activity Feed
function loadActivityFeed() {
    const container = document.getElementById('admin-activity-feed');
    const activities = [
        { icon: 'fa-user-plus', title: 'New user registered', desc: 'user123 joined the platform', time: '5 min ago' },
        { icon: 'fa-search', title: 'Search performed', desc: 'Popular search: "tutorial"', time: '10 min ago' },
        { icon: 'fa-file-alt', title: 'Content published', desc: 'New article: "Web Tips"', time: '15 min ago' },
        { icon: 'fa-upload', title: 'File uploaded', desc: 'image.png uploaded to Media', time: '20 min ago' },
        { icon: 'fa-cog', title: 'Settings updated', desc: 'System configuration changed', time: '30 min ago' }
    ];
    
    container.innerHTML = activities.map(a => `
        <div class="activity-item">
            <i class="fas ${a.icon}"></i>
            <div class="activity-info">
                <h4>${a.title}</h4>
                <p>${a.desc}</p>
            </div>
            <div class="activity-time">${a.time}</div>
        </div>
    `).join('');
}

// Load Admin Users Table
function loadAdminUsersTable() {
    const tbody = document.getElementById('admin-users-table');
    const users = [
        { id: 1, username: 'admin', email: 'admin@digitalmedia.id', role: 'Administrator', status: 'Active', created: '2024-01-01' },
        { id: 2, username: 'editor1', email: 'editor1@digitalmedia.id', role: 'Editor', status: 'Active', created: '2024-01-05' },
        { id: 3, username: 'author1', email: 'author1@digitalmedia.id', role: 'Author', status: 'Active', created: '2024-01-10' },
        { id: 4, username: 'viewer1', email: 'viewer1@digitalmedia.id', role: 'Viewer', status: 'Inactive', created: '2024-01-15' },
        { id: 5, username: 'moderator', email: 'mod@digitalmedia.id', role: 'Moderator', status: 'Active', created: '2024-01-20' }
    ];
    
    tbody.innerHTML = users.map(u => `
        <tr>
            <td>${u.id}</td>
            <td>${u.username}</td>
            <td>${u.email}</td>
            <td>${u.role}</td>
            <td><span class="status-badge ${u.status === 'Active' ? 'online' : 'offline'}">${u.status}</span></td>
            <td>${u.created}</td>
            <td>
                <button class="btn btn-sm btn-primary" onclick="editAdminUser('${u.username}')">Edit</button>
                <button class="btn btn-sm btn-danger" onclick="deleteAdminUser('${u.username}')">Delete</button>
            </td>
        </tr>
    `).join('');
}

// Load Admin Content Grid
function loadAdminContentGrid() {
    const grid = document.getElementById('admin-content-grid');
    const content = [
        { title: 'Article 1', type: 'Article', status: 'Published', date: '2024-01-15' },
        { title: 'Article 2', type: 'Article', status: 'Draft', date: '2024-01-14' },
        { title: 'Video Tutorial', type: 'Video', status: 'Published', date: '2024-01-13' },
        { title: 'Image Gallery', type: 'Gallery', status: 'Published', date: '2024-01-12' },
        { title: 'Documentation', type: 'Document', status: 'Published', date: '2024-01-11' },
        { title: 'Blog Post', type: 'Blog', status: 'Scheduled', date: '2024-01-16' }
    ];
    
    grid.innerHTML = content.map(c => `
        <div class="content-card">
            <div class="content-card-image"></div>
            <div class="content-card-body">
                <h4>${c.title}</h4>
                <p>${c.type} - ${c.status}</p>
                <div class="content-card-actions">
                    <button class="btn btn-sm btn-primary">Edit</button>
                    <button class="btn btn-sm btn-danger">Delete</button>
                </div>
            </div>
        </div>
    `).join('');
}

// Load Traffic Data
function loadTrafficData() {
    // Top Pages
    const topPages = document.getElementById('top-pages-list');
    const pages = [
        { page: '/home', views: 15234 },
        { page: '/search', views: 12456 },
        { page: '/filemanager', views: 8765 },
        { page: '/analytics', views: 6543 },
        { page: '/articles', views: 5432 }
    ];
    
    topPages.innerHTML = pages.map(p => `
        <li>
            <span>${p.page}</span>
            <strong>${formatNumber(p.views)}</strong>
        </li>
    `).join('');
    
    // Traffic Sources
    const sources = document.getElementById('traffic-sources-list');
    const trafficSources = [
        { source: 'Direct', percentage: 45 },
        { source: 'Google', percentage: 30 },
        { source: 'Social Media', percentage: 15 },
        { source: 'Referral', percentage: 10 }
    ];
    
    sources.innerHTML = trafficSources.map(s => `
        <li>
            <span>${s.source}</span>
            <strong>${s.percentage}%</strong>
        </li>
    `).join('');
    
    // Geographic Distribution
    const geo = document.getElementById('geo-distribution-list');
    const locations = [
        { location: 'Indonesia', visitors: 8500 },
        { location: 'United States', visitors: 2300 },
        { location: 'Singapore', visitors: 1200 },
        { location: 'Malaysia', visitors: 980 },
        { location: 'Others', visitors: 1520 }
    ];
    
    geo.innerHTML = locations.map(l => `
        <li>
            <span>${l.location}</span>
            <strong>${formatNumber(l.visitors)}</strong>
        </li>
    `).join('');
}

// Load Admin Logs
function loadAdminLogs() {
    const container = document.getElementById('admin-logs-container');
    const logs = [
        { timestamp: '2024-01-15 10:30:45', message: 'User admin logged in', type: 'info' },
        { timestamp: '2024-01-15 10:25:30', message: 'Database backup completed', type: 'success' },
        { timestamp: '2024-01-15 10:20:15', message: 'Failed login attempt from 192.168.1.100', type: 'error' },
        { timestamp: '2024-01-15 10:15:00', message: 'Cache cleared successfully', type: 'success' },
        { timestamp: '2024-01-15 10:10:45', message: 'System update available', type: 'warning' },
        { timestamp: '2024-01-15 10:05:30', message: 'New user registration: user123', type: 'info' },
        { timestamp: '2024-01-15 10:00:15', message: 'Scheduled task executed', type: 'info' }
    ];
    
    container.innerHTML = logs.map(l => `
        <div class="log-entry ${l.type}">
            [${l.timestamp}] ${l.message}
        </div>
    `).join('');
}

// Start Admin Updates
function startAdminUpdates() {
    setInterval(() => {
        // Update random stats
        const searches = parseInt(document.getElementById('admin-total-searches').textContent.replace(/,/g, ''));
        document.getElementById('admin-total-searches').textContent = formatNumber(searches + Math.floor(Math.random() * 10));
        
        const pageViews = parseInt(document.getElementById('admin-page-views').textContent.replace(/,/g, ''));
        document.getElementById('admin-page-views').textContent = formatNumber(pageViews + Math.floor(Math.random() * 50));
        
    }, 5000);
}

// Format Number
function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// Admin Functions
function addUser() {
    alert('Add User - Open modal for new user creation');
}

function addContent() {
    alert('Add Content - Open content editor');
}

function editAdminUser(username) {
    alert(`Edit user: ${username}`);
}

function deleteAdminUser(username) {
    if (confirm(`Delete user ${username}?`)) {
        alert(`User ${username} deleted`);
    }
}

function restartServices() {
    if (confirm('Restart all services?')) {
        alert('Services restarting...');
    }
}

function clearCache() {
    alert('Cache cleared successfully!');
}

function resetSystem() {
    if (confirm('WARNING: This will reset all system settings. Continue?')) {
        alert('System reset completed');
    }
}

function refreshLogs() {
    loadAdminLogs();
    alert('Logs refreshed');
}

function clearAllLogs() {
    if (confirm('Clear all logs?')) {
        document.getElementById('admin-logs-container').innerHTML = '';
        alert('All logs cleared');
    }
}

// Export functions
window.addUser = addUser;
window.addContent = addContent;
window.editAdminUser = editAdminUser;
window.deleteAdminUser = deleteAdminUser;
window.restartServices = restartServices;
window.clearCache = clearCache;
window.resetSystem = resetSystem;
window.refreshLogs = refreshLogs;
window.clearAllLogs = clearAllLogs;
