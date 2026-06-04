/**
 * Pencarian Utama - Main Application JavaScript
 * Digital Media Indonesia - prod.enterpro.app
 * Sistem Lengkap: Search, AI, Cloud, Domain, VM, WHM, Traffic
 */

// ============================================
// CORE APPLICATION STATE
// ============================================
const AppConfig = {
    version: '1.0.0',
    environment: 'production',
    domain: 'prod.enterpro.app',
    apiBase: '/api/v1',
    features: {
        search: true,
        ai: true,
        cloud: true,
        domain: true,
        vm: true,
        whm: true,
        traffic: true,
        design: true
    }
};

const AppState = {
    currentTab: 'dashboard-overview',
    theme: 'light',
    user: null,
    searches: [],
    chats: [],
    notifications: [],
    settings: {}
};

// ============================================
// UTILITY FUNCTIONS
// ============================================
const Utils = {
    generateId: () => '_' + Math.random().toString(36).substr(2, 9),
    
    formatDate: (date) => new Intl.DateTimeFormat('id-ID').format(new Date(date)),
    
    formatNumber: (num) => new Intl.NumberFormat('id-ID').format(num),
    
    debounce: (func, wait) => {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },
    
    throttle: (func, limit) => {
        let inThrottle;
        return function(...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    },
    
    storage: {
        get: (key) => JSON.parse(localStorage.getItem(key) || 'null'),
        set: (key, value) => localStorage.setItem(key, JSON.stringify(value)),
        remove: (key) => localStorage.removeItem(key)
    },
    
    fetch: async (url, options = {}) => {
        try {
            const response = await window.fetch(url, {
                ...options,
                headers: {
                    'Content-Type': 'application/json',
                    ...options.headers
                }
            });
            return await response.json();
        } catch (error) {
            console.error('Fetch error:', error);
            throw error;
        }
    }
};

// ============================================
// EVENT BUS SYSTEM
// ============================================
class EventBus {
    constructor() {
        this.events = {};
    }
    
    on(event, callback) {
        if (!this.events[event]) {
            this.events[event] = [];
        }
        this.events[event].push(callback);
    }
    
    emit(event, data) {
        if (this.events[event]) {
            this.events[event].forEach(callback => callback(data));
        }
    }
    
    off(event, callback) {
        if (this.events[event]) {
            this.events[event] = this.events[event].filter(cb => cb !== callback);
        }
    }
}

const eventBus = new EventBus();

// ============================================
// ROUTER SYSTEM
// ============================================
class Router {
    constructor() {
        this.routes = {};
        this.currentRoute = null;
    }
    
    addRoute(path, handler) {
        this.routes[path] = handler;
    }
    
    navigate(path) {
        const handler = this.routes[path];
        if (handler) {
            handler();
            this.currentRoute = path;
            history.pushState({ path }, '', path);
        }
    }
    
    init() {
        window.addEventListener('popstate', (e) => {
            if (e.state && e.state.path) {
                this.navigate(e.state.path);
            }
        });
    }
}

const router = new Router();

// ============================================
// TAB MANAGER
// ============================================
class TabManager {
    constructor() {
        this.tabs = document.querySelectorAll('.tab-content');
        this.navLinks = document.querySelectorAll('[data-tab]');
        this.init();
    }
    
    init() {
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const tabId = link.getAttribute('data-tab');
                this.switchTab(tabId);
            });
        });
        
        // Show first tab by default
        if (this.tabs.length > 0) {
            this.switchTab(this.tabs[0].id);
        }
    }
    
    switchTab(tabId) {
        // Hide all tabs
        this.tabs.forEach(tab => {
            tab.classList.remove('active');
        });
        
        // Show target tab
        const targetTab = document.getElementById(tabId);
        if (targetTab) {
            targetTab.classList.add('active');
            AppState.currentTab = tabId;
            
            // Emit event
            eventBus.emit('tabChanged', { tabId });
            
            // Update URL hash
            history.pushState({ tab: tabId }, '', `#${tabId}`);
        }
    }
}

// ============================================
// THEME MANAGER
// ============================================
class ThemeManager {
    constructor() {
        this.themeToggle = document.getElementById('themeToggle');
        this.init();
    }
    
    init() {
        // Load saved theme
        const savedTheme = Utils.storage.get('theme') || 'light';
        this.setTheme(savedTheme);
        
        // Toggle button
        if (this.themeToggle) {
            this.themeToggle.addEventListener('click', () => {
                const newTheme = AppState.theme === 'light' ? 'dark' : 'light';
                this.setTheme(newTheme);
            });
        }
    }
    
    setTheme(theme) {
        AppState.theme = theme;
        document.body.className = `theme-${theme}`;
        Utils.storage.set('theme', theme);
        eventBus.emit('themeChanged', { theme });
    }
}

// ============================================
// SEARCH ENGINE
// ============================================
class SearchEngine {
    constructor() {
        this.searchForms = [
            document.getElementById('globalSearchForm'),
            document.getElementById('searchFormLarge')
        ];
        this.searchInputs = [
            document.getElementById('globalSearchInput'),
            document.getElementById('searchInputLarge')
        ];
        this.resultsContainer = document.getElementById('searchResults');
        this.init();
    }
    
    init() {
        this.searchForms.forEach((form, index) => {
            if (form) {
                form.addEventListener('submit', (e) => {
                    e.preventDefault();
                    const query = this.searchInputs[index]?.value || '';
                    if (query.trim()) {
                        this.performSearch(query);
                    }
                });
            }
        });
        
        // Search type tabs
        document.querySelectorAll('.search-tab').forEach(tab => {
            tab.addEventListener('click', (e) => {
                document.querySelectorAll('.search-tab').forEach(t => t.classList.remove('active'));
                e.target.classList.add('active');
            });
        });
    }
    
    async performSearch(query) {
        // Add to search history
        AppState.searches.push({
            id: Utils.generateId(),
            query,
            timestamp: new Date().toISOString()
        });
        
        // Show loading
        if (this.resultsContainer) {
            this.resultsContainer.innerHTML = '<div class="spinner"></div>';
        }
        
        // Simulate search results
        setTimeout(() => {
            const results = this.generateMockResults(query);
            this.displayResults(results);
            
            // Update stats
            this.updateSearchStats();
            
            // Emit event
            eventBus.emit('searchPerformed', { query, results });
        }, 500);
    }
    
    generateMockResults(query) {
        return Array.from({ length: 10 }, (_, i) => ({
            id: i + 1,
            title: `Hasil Pencarian ${i + 1} untuk "${query}"`,
            url: `https://example.com/result-${i + 1}`,
            description: `Deskripsi lengkap untuk hasil pencarian nomor ${i + 1} yang relevan dengan kata kunci "${query}".`
        }));
    }
    
    displayResults(results) {
        if (!this.resultsContainer) return;
        
        this.resultsContainer.innerHTML = results.map(result => `
            <div class="search-result">
                <h3><a href="${result.url}">${result.title}</a></h3>
                <p class="url">${result.url}</p>
                <p class="description">${result.description}</p>
            </div>
        `).join('');
    }
    
    updateSearchStats() {
        const totalSearchesEl = document.getElementById('totalSearches');
        if (totalSearchesEl) {
            totalSearchesEl.textContent = Utils.formatNumber(AppState.searches.length);
        }
    }
}

// ============================================
// AI ASSISTANT
// ============================================
class AIAssistant {
    constructor() {
        this.aiBtn = document.getElementById('aiAssistantBtn');
        this.aiPanel = document.getElementById('aiFloatingPanel');
        this.closeBtn = document.getElementById('closeAiPanel');
        this.sendBtn = document.getElementById('aiPanelSend');
        this.input = document.getElementById('aiPanelInput');
        this.content = document.getElementById('aiPanelContent');
        this.chatMessages = document.getElementById('chatMessages');
        this.chatInput = document.getElementById('chatInput');
        this.sendMessageBtn = document.getElementById('sendMessageBtn');
        this.newChatBtn = document.getElementById('newChatBtn');
        this.init();
    }
    
    init() {
        // Floating panel toggle
        if (this.aiBtn) {
            this.aiBtn.addEventListener('click', () => this.togglePanel());
        }
        
        if (this.closeBtn) {
            this.closeBtn.addEventListener('click', () => this.hidePanel());
        }
        
        if (this.sendBtn && this.input) {
            this.sendBtn.addEventListener('click', () => this.sendPanelMessage());
            this.input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.sendPanelMessage();
            });
        }
        
        // Main chat
        if (this.sendMessageBtn && this.chatInput) {
            this.sendMessageBtn.addEventListener('click', () => this.sendMessage());
            this.chatInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    this.sendMessage();
                }
            });
        }
        
        if (this.newChatBtn) {
            this.newChatBtn.addEventListener('click', () => this.startNewChat());
        }
    }
    
    togglePanel() {
        this.aiPanel?.classList.toggle('active');
    }
    
    hidePanel() {
        this.aiPanel?.classList.remove('active');
    }
    
    async sendPanelMessage() {
        const message = this.input?.value.trim();
        if (!message) return;
        
        this.input.value = '';
        this.addPanelMessage('user', message);
        
        // Get AI response
        const response = await this.getAIResponse(message);
        this.addPanelMessage('ai', response);
    }
    
    addPanelMessage(type, content) {
        if (!this.content) return;
        
        const messageEl = document.createElement('div');
        messageEl.className = `message ${type}-message`;
        messageEl.innerHTML = `
            <div class="message-avatar">${type === 'ai' ? '🤖' : '👤'}</div>
            <div class="message-content"><p>${content}</p></div>
        `;
        this.content.appendChild(messageEl);
        this.content.scrollTop = this.content.scrollHeight;
    }
    
    async sendMessage() {
        const message = this.chatInput?.value.trim();
        if (!message) return;
        
        this.chatInput.value = '';
        this.addChatMessage('user', message);
        
        // Show typing indicator
        this.showTypingIndicator();
        
        // Get AI response
        const response = await this.getAIResponse(message);
        this.hideTypingIndicator();
        this.addChatMessage('ai', response);
        
        // Save to state
        AppState.chats.push({
            id: Utils.generateId(),
            message,
            response,
            timestamp: new Date().toISOString()
        });
        
        eventBus.emit('chatMessage', { message, response });
    }
    
    addChatMessage(type, content) {
        if (!this.chatMessages) return;
        
        const messageEl = document.createElement('div');
        messageEl.className = `message ${type}-message`;
        messageEl.innerHTML = `
            <div class="message-avatar">${type === 'ai' ? '🤖' : '👤'}</div>
            <div class="message-content"><p>${content}</p></div>
        `;
        this.chatMessages.appendChild(messageEl);
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
    }
    
    showTypingIndicator() {
        if (!this.chatMessages) return;
        
        const indicator = document.createElement('div');
        indicator.id = 'typing-indicator';
        indicator.className = 'message ai-message';
        indicator.innerHTML = `
            <div class="message-avatar">🤖</div>
            <div class="message-content"><p>Sedang mengetik...</p></div>
        `;
        this.chatMessages.appendChild(indicator);
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
    }
    
    hideTypingIndicator() {
        const indicator = document.getElementById('typing-indicator');
        if (indicator) indicator.remove();
    }
    
    startNewChat() {
        if (this.chatMessages) {
            this.chatMessages.innerHTML = `
                <div class="message ai-message">
                    <div class="message-avatar">🤖</div>
                    <div class="message-content">
                        <p>Halo! Saya AI Assistant Anda. Ada yang bisa saya bantu?</p>
                    </div>
                </div>
            `;
        }
    }
    
    async getAIResponse(message) {
        // Simulate AI response
        await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000));
        
        const responses = [
            `Saya memahami pertanyaan Anda tentang "${message}". Berikut penjelasannya...`,
            `Pertanyaan yang menarik! Berdasarkan analisis saya, ${message.toLowerCase()} adalah topik yang penting.`,
            `Terima kasih atas pertanyaan Anda. Saya akan membantu menjelaskan hal ini secara detail.`,
            `Untuk "${message}", ada beberapa hal yang perlu dipertimbangkan. Mari kita bahas satu per satu.`,
            `Saya telah menganalisis permintaan Anda dan berikut adalah rekomendasi saya...`
        ];
        
        return responses[Math.floor(Math.random() * responses.length)];
    }
}

// ============================================
// DASHBOARD WIDGETS
// ============================================
class DashboardWidgets {
    constructor() {
        this.init();
    }
    
    init() {
        this.loadPopularSearches();
        this.loadSystemStatus();
        this.loadAIActivity();
        this.startRealTimeUpdates();
    }
    
    loadPopularSearches() {
        const container = document.getElementById('popularSearches');
        if (!container) return;
        
        const searches = [
            'Tutorial JavaScript',
            'Resep masakan Indonesia',
            'Berita terkini',
            'Harga cryptocurrency',
            'Cuaca hari ini'
        ];
        
        container.innerHTML = searches.map((search, i) => `
            <div class="popular-search-item">
                <span class="rank">#${i + 1}</span>
                <span class="query">${search}</span>
            </div>
        `).join('');
    }
    
    loadSystemStatus() {
        const container = document.getElementById('systemStatus');
        if (!container) return;
        
        const status = [
            { name: 'Server', status: 'online', uptime: '99.99%' },
            { name: 'Database', status: 'online', uptime: '99.95%' },
            { name: 'API', status: 'online', uptime: '99.98%' },
            { name: 'CDN', status: 'online', uptime: '99.97%' }
        ];
        
        container.innerHTML = status.map(item => `
            <div class="status-item">
                <span class="status-dot ${item.status}"></span>
                <span class="status-name">${item.name}</span>
                <span class="status-uptime">${item.uptime}</span>
            </div>
        `).join('');
    }
    
    loadAIActivity() {
        const container = document.getElementById('aiActivity');
        if (!container) return;
        
        const activities = [
            { action: 'Chat completed', time: '2 min ago' },
            { action: 'Image generated', time: '5 min ago' },
            { action: 'Code analyzed', time: '10 min ago' },
            { action: 'Translation done', time: '15 min ago' }
        ];
        
        container.innerHTML = activities.map(activity => `
            <div class="activity-item">
                <span class="activity-action">${activity.action}</span>
                <span class="activity-time">${activity.time}</span>
            </div>
        `).join('');
    }
    
    startRealTimeUpdates() {
        // Update visitor count
        setInterval(() => {
            const visitorsEl = document.getElementById('totalVisitors');
            if (visitorsEl) {
                const current = parseInt(visitorsEl.textContent.replace(/,/g, '')) || 0;
                const change = Math.floor(Math.random() * 10) - 3;
                visitorsEl.textContent = Utils.formatNumber(current + change);
            }
        }, 5000);
        
        // Update data stored
        setInterval(() => {
            const dataEl = document.getElementById('dataStored');
            if (dataEl) {
                const current = parseFloat(dataEl.textContent) || 0;
                const change = (Math.random() * 0.1).toFixed(2);
                dataEl.textContent = `${(current + parseFloat(change)).toFixed(2)} TB`;
            }
        }, 10000);
    }
}

// ============================================
// NOTIFICATION MANAGER
// ============================================
class NotificationManager {
    constructor() {
        this.container = null;
        this.init();
    }
    
    init() {
        this.createContainer();
    }
    
    createContainer() {
        this.container = document.createElement('div');
        this.container.className = 'notification-container';
        this.container.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 9999;
        `;
        document.body.appendChild(this.container);
    }
    
    show(message, type = 'info', duration = 5000) {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        `;
        notification.style.cssText = `
            background: var(--bg-primary);
            padding: 1rem;
            margin-bottom: 0.5rem;
            border-radius: 0.5rem;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
            display: flex;
            align-items: center;
            gap: 1rem;
            animation: slideInRight 0.3s ease;
        `;
        
        this.container.appendChild(notification);
        
        // Close button
        notification.querySelector('.notification-close').addEventListener('click', () => {
            notification.remove();
        });
        
        // Auto remove
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, duration);
    }
}

const notifications = new NotificationManager();

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Pencarian Utama initialized');
    console.log('Version:', AppConfig.version);
    console.log('Domain:', AppConfig.domain);
    
    // Initialize core systems
    new ThemeManager();
    const tabManager = new TabManager();
    new SearchEngine();
    new AIAssistant();
    new DashboardWidgets();
    
    // Handle initial hash
    if (window.location.hash) {
        const tabId = window.location.hash.substring(1);
        tabManager.switchTab(tabId);
    }
    
    // Listen for events
    eventBus.on('tabChanged', (data) => {
        console.log('Tab changed:', data.tabId);
    });
    
    eventBus.on('themeChanged', (data) => {
        console.log('Theme changed:', data.theme);
        notifications.show(`Tema diubah ke ${data.theme === 'dark' ? 'gelap' : 'terang'}`, 'success');
    });
    
    eventBus.on('searchPerformed', (data) => {
        console.log('Search performed:', data.query);
    });
    
    eventBus.on('chatMessage', (data) => {
        console.log('Chat message:', data.message);
    });
    
    // Welcome notification
    setTimeout(() => {
        notifications.show('Selamat datang di Pencarian Utama!', 'success');
    }, 1000);
});

// Service Worker Registration
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').then(registration => {
            console.log('ServiceWorker registered:', registration.scope);
        }).catch(error => {
            console.log('ServiceWorker registration failed:', error);
        });
    });
}

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { AppConfig, AppState, Utils, eventBus, router };
}
