# 🚨 DMV Road Conditions

Real-time road conditions for icy and snowy roads in the Maryland, Washington DC, and Virginia (DMV) area.

## 🌟 Features

- **Real-time Reports** - Crowdsourced road condition reports
- **Multi-State Coverage** - Maryland, DC, and Virginia
- **Interactive Interface** - Filter by location and severity
- **Condition Types** - Icy roads, snow coverage, slush, plowed routes, and treated areas
- **Severity Levels** - High, medium, and low risk categorization
- **User Submissions** - Submit your own road condition reports
- **Responsive Design** - Works on desktop, tablet, and mobile

## 🚗 Road Conditions Tracked

- ❄️ **Icy Roads** - Black ice and frozen surfaces
- 🌨️ **Snow Covered** - Active snow accumulation
- 💧 **Slush/Wet** - Slushy or wet conditions
- 🚜 **Recently Plowed** - Roads that have been cleared
- 🧂 **Salt/Sand Applied** - Treated road surfaces

## 📊 Data Sources

The app integrates with multiple data sources for comprehensive coverage:

### Government Sources
- **VDOT (Virginia)** - Virginia Department of Transportation
- **MDOT SHA (Maryland)** - Maryland State Highway Administration
- **DDOT (DC)** - District Department of Transportation
- **National Weather Service** - Weather alerts and road conditions

### Crowdsourced Data
- **Waze API** - Real-time user reports
- **311 Systems** - Citizen reports to local governments
- **User Submissions** - Direct reports from app users

## 🛠️ Technology Stack

- **Frontend** - HTML5, CSS3, JavaScript (ES6+)
- **Styling** - Modern CSS with Flexbox/Grid
- **Icons** - Font Awesome 6
- **Responsive** - Mobile-first design
- **Deployment** - GitHub Pages

## 🚀 Getting Started

### Live Demo
Visit the live app: [https://razbawt.github.io/road-conditions-dmv/](https://razbawt.github.io/road-conditions-dmv/)

### Local Development
1. Clone the repository:
   ```bash
   git clone https://github.com/razbawt/road-conditions-dmv.git
   cd road-conditions-dmv
   ```

2. Open `index.html` in your web browser or use a local server:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx serve .
   ```

3. Navigate to `http://localhost:8000`

## 📱 Usage

### Viewing Reports
- Browse current road condition reports on the main page
- Use filters to narrow results by location (MD/DC/VA) and severity
- Click the refresh button to get the latest updates
- Reports are automatically refreshed every 5 minutes

### Submitting Reports
1. Scroll to the "Submit a Report" section
2. Fill in the location, condition type, and severity
3. Add optional additional details
4. Click "Submit Report"

## 🔧 API Integration

The app is designed to integrate with multiple APIs:

### Current Implementation
- Mock data for demonstration
- User-submitted reports
- Local storage for persistence

### Planned Integrations
- **Waze Incidents API** - Real-time traffic incidents
- **511 Systems** - State transportation data feeds
- **Weather APIs** - Current conditions and forecasts
- **Social Media APIs** - Crowdsourced reports

## 📈 Future Enhancements

- [ ] Interactive map with pinned locations
- [ ] Push notifications for severe conditions
- [ ] Historical data and trends
- [ ] Mobile app (PWA)
- [ ] API for third-party integrations
- [ ] Advanced filtering (by road type, time)
- [ ] User accounts and report history
- [ ] Integration with navigation apps

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

### Development Guidelines
- Use modern JavaScript (ES6+)
- Follow mobile-first responsive design
- Maintain accessibility standards
- Test across different browsers
- Keep the UI clean and intuitive

## ⚠️ Disclaimer

This app provides supplementary information about road conditions. Always use your best judgment when driving in winter weather conditions. Check official sources and current weather before traveling.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 📞 Support

For questions or issues, please [open an issue](https://github.com/razbawt/road-conditions-dmv/issues) on GitHub.

---

**🚨 Drive safely and stay informed!**