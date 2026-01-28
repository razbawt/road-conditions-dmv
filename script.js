// DMV Road Conditions App
class RoadConditionsApp {
    constructor() {
        this.reports = [];
        this.filteredReports = [];
        this.lastUpdate = null;
        this.init();
    }

    init() {
        this.bindEvents();
        this.loadInitialData();
        this.updateLastUpdateTime();
        
        // Auto-refresh every 5 minutes
        setInterval(() => {
            this.loadData();
        }, 5 * 60 * 1000);
    }

    bindEvents() {
        // Filter events
        document.getElementById('location-filter').addEventListener('change', () => this.applyFilters());
        document.getElementById('severity-filter').addEventListener('change', () => this.applyFilters());
        
        // Refresh button
        document.getElementById('refresh-btn').addEventListener('click', () => this.refreshData());
        
        // Report form
        document.getElementById('report-form').addEventListener('submit', (e) => this.submitReport(e));
    }

    async loadInitialData() {
        // Show loading state
        document.getElementById('loading').style.display = 'block';
        
        // Load mock data for demonstration
        await this.loadMockData();
        
        // In production, this would call real APIs
        // await this.loadWazeData();
        // await this.loadDOTData();
        // await this.loadNWSData();
        
        this.hideLoading();
        this.renderReports();
        this.updateStats();
    }

    async loadMockData() {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        this.reports = [
            {
                id: 1,
                location: "I-495 at Connecticut Ave (MD)",
                condition: "icy",
                severity: "high",
                description: "Multiple accidents reported. Black ice on bridge. Use extreme caution.",
                timestamp: new Date(Date.now() - 15 * 60 * 1000), // 15 minutes ago
                state: "md",
                source: "Waze"
            },
            {
                id: 2,
                location: "Rock Creek Parkway (DC)",
                condition: "snow",
                severity: "medium",
                description: "2-3 inches of snow. One lane plowed, proceed slowly.",
                timestamp: new Date(Date.now() - 32 * 60 * 1000), // 32 minutes ago
                state: "dc",
                source: "Citizen Report"
            },
            {
                id: 3,
                location: "I-66 West near Fairfax (VA)",
                condition: "treated",
                severity: "low",
                description: "Salt trucks active. Roads are wet but treated.",
                timestamp: new Date(Date.now() - 45 * 60 * 1000), // 45 minutes ago
                state: "va",
                source: "VDOT"
            },
            {
                id: 4,
                location: "US-50 at Seven Corners (VA)",
                condition: "slush",
                severity: "medium",
                description: "Slushy conditions in right lanes. Left lanes clear.",
                timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000), // 1 hour ago
                state: "va",
                source: "511VA"
            },
            {
                id: 5,
                location: "Georgia Ave at Silver Spring (MD)",
                condition: "plowed",
                severity: "low",
                description: "Recently plowed and salted. Main roads clear.",
                timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
                state: "md",
                source: "MDOT SHA"
            },
            {
                id: 6,
                location: "Constitution Ave NW (DC)",
                condition: "icy",
                severity: "high",
                description: "Icy patches near monuments. Several fender-benders reported.",
                timestamp: new Date(Date.now() - 25 * 60 * 1000), // 25 minutes ago
                state: "dc",
                source: "DC 311"
            }
        ];
        
        this.filteredReports = [...this.reports];
        this.lastUpdate = new Date();
    }

    // Future API integration methods
    async loadWazeData() {
        try {
            // Waze API integration would go here
            // const response = await fetch('/api/waze-incidents');
            // const data = await response.json();
            console.log('Loading Waze data...');
        } catch (error) {
            console.error('Error loading Waze data:', error);
        }
    }

    async loadDOTData() {
        try {
            // DOT APIs integration would go here
            // Maryland: https://chart.maryland.gov/
            // Virginia: https://www.511virginia.org/
            // DC: https://ddot.dc.gov/
            console.log('Loading DOT data...');
        } catch (error) {
            console.error('Error loading DOT data:', error);
        }
    }

    async loadNWSData() {
        try {
            // National Weather Service API
            // const response = await fetch('https://api.weather.gov/...');
            console.log('Loading NWS data...');
        } catch (error) {
            console.error('Error loading NWS data:', error);
        }
    }

    hideLoading() {
        document.getElementById('loading').style.display = 'none';
    }

    renderReports() {
        const container = document.getElementById('reports-list');
        container.innerHTML = '';

        if (this.filteredReports.length === 0) {
            container.innerHTML = `
                <div class="no-reports">
                    <i class="fas fa-info-circle"></i>
                    <p>No reports match your current filters.</p>
                </div>
            `;
            return;
        }

        this.filteredReports.forEach(report => {
            const reportCard = this.createReportCard(report);
            container.appendChild(reportCard);
        });
    }

    createReportCard(report) {
        const card = document.createElement('div');
        card.className = `report-card severity-${report.severity} fade-in`;
        
        const timeAgo = this.getTimeAgo(report.timestamp);
        
        card.innerHTML = `
            <div class="report-header">
                <div class="report-location">${report.location}</div>
                <div class="report-time">${timeAgo}</div>
            </div>
            <div class="report-condition condition-${report.condition}">
                ${this.getConditionText(report.condition)} - ${this.getSeverityText(report.severity)}
            </div>
            <div class="report-description">${report.description}</div>
            <small style="color: #999; margin-top: 0.5rem; display: block;">Source: ${report.source}</small>
        `;
        
        return card;
    }

    getConditionText(condition) {
        const conditions = {
            icy: '❄️ Icy Roads',
            snow: '🌨️ Snow Covered',
            slush: '💧 Slush/Wet',
            plowed: '🚜 Recently Plowed',
            treated: '🧂 Salt/Sand Applied'
        };
        return conditions[condition] || condition;
    }

    getSeverityText(severity) {
        const severities = {
            high: 'High Risk',
            medium: 'Medium Risk',
            low: 'Low Risk'
        };
        return severities[severity] || severity;
    }

    getTimeAgo(timestamp) {
        const now = new Date();
        const diffMs = now - timestamp;
        const diffMins = Math.floor(diffMs / (1000 * 60));
        
        if (diffMins < 1) return 'Just now';
        if (diffMins < 60) return `${diffMins}m ago`;
        
        const diffHours = Math.floor(diffMins / 60);
        if (diffHours < 24) return `${diffHours}h ago`;
        
        const diffDays = Math.floor(diffHours / 24);
        return `${diffDays}d ago`;
    }

    updateStats() {
        const stats = this.calculateStats();
        
        document.getElementById('active-alerts').textContent = stats.activeAlerts;
        document.getElementById('icy-roads').textContent = stats.icyRoads;
        document.getElementById('snow-routes').textContent = stats.snowRoutes;
        
        this.updateLastUpdateTime();
    }

    calculateStats() {
        const now = new Date();
        const oneHourAgo = new Date(now.getTime() - 60 * 60 * 1000);
        
        const recentReports = this.reports.filter(report => report.timestamp >= oneHourAgo);
        
        return {
            activeAlerts: recentReports.filter(report => report.severity === 'high').length,
            icyRoads: this.reports.filter(report => report.condition === 'icy').length,
            snowRoutes: this.reports.filter(report => report.condition === 'snow').length
        };
    }

    updateLastUpdateTime() {
        const now = new Date();
        const timeString = now.toLocaleTimeString('en-US', { 
            hour: '2-digit', 
            minute: '2-digit' 
        });
        document.getElementById('last-update').textContent = timeString;
    }

    applyFilters() {
        const locationFilter = document.getElementById('location-filter').value;
        const severityFilter = document.getElementById('severity-filter').value;
        
        this.filteredReports = this.reports.filter(report => {
            const matchesLocation = locationFilter === 'all' || report.state === locationFilter;
            const matchesSeverity = severityFilter === 'all' || report.severity === severityFilter;
            
            return matchesLocation && matchesSeverity;
        });
        
        this.renderReports();
    }

    async refreshData() {
        const refreshBtn = document.getElementById('refresh-btn');
        const icon = refreshBtn.querySelector('i');
        
        // Show spinning animation
        icon.classList.add('spinner');
        refreshBtn.disabled = true;
        
        try {
            await this.loadInitialData();
        } finally {
            // Stop spinning animation
            icon.classList.remove('spinner');
            refreshBtn.disabled = false;
        }
    }

    async submitReport(event) {
        event.preventDefault();
        
        const formData = new FormData(event.target);
        const report = {
            id: Date.now(), // Simple ID for demo
            location: formData.get('location'),
            condition: formData.get('condition'),
            severity: formData.get('severity'),
            description: formData.get('description') || 'No additional details provided.',
            timestamp: new Date(),
            state: this.guessStateFromLocation(formData.get('location')),
            source: 'User Report'
        };
        
        // Add to reports array
        this.reports.unshift(report);
        this.filteredReports = [...this.reports];
        
        // Re-render
        this.renderReports();
        this.updateStats();
        
        // Clear form
        event.target.reset();
        
        // Show success message
        this.showNotification('✅ Report submitted successfully!', 'success');
        
        // In production, this would POST to an API
        console.log('Report submitted:', report);
    }

    guessStateFromLocation(location) {
        const lowerLocation = location.toLowerCase();
        
        if (lowerLocation.includes('maryland') || lowerLocation.includes('md') || 
            lowerLocation.includes('baltimore') || lowerLocation.includes('rockville') ||
            lowerLocation.includes('bethesda')) {
            return 'md';
        }
        
        if (lowerLocation.includes('virginia') || lowerLocation.includes('va') ||
            lowerLocation.includes('fairfax') || lowerLocation.includes('alexandria') ||
            lowerLocation.includes('arlington')) {
            return 'va';
        }
        
        if (lowerLocation.includes('washington') || lowerLocation.includes('dc') ||
            lowerLocation.includes('district')) {
            return 'dc';
        }
        
        return 'dc'; // Default to DC
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#4caf50' : '#2196f3'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            box-shadow: 0 4px 20px rgba(0,0,0,0.2);
            z-index: 1000;
            animation: slideIn 0.3s ease;
        `;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
}

// Add notification animations to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    .no-reports {
        text-align: center;
        padding: 3rem 1rem;
        color: #666;
    }
    
    .no-reports i {
        font-size: 2rem;
        color: #667eea;
        margin-bottom: 1rem;
    }
`;
document.head.appendChild(style);

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new RoadConditionsApp();
});

// Service Worker for offline support (future enhancement)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // navigator.serviceWorker.register('/sw.js');
    });
}