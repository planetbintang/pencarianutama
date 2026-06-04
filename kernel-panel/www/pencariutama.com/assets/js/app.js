// Kernel Panel Application
(function() {
    'use strict';
    const App = {
        config: { apiUrl: '/api', version: '1.0.0' },
        init() { console.log('Kernel Panel initialized'); },
        async loadDashboard() {
            try {
                const res = await fetch(this.config.apiUrl + '/dashboard');
                const data = await res.json();
                return data;
            } catch (e) { console.error(e); }
        }
    };
    window.KernelPanel = App;
    App.init();
})();
