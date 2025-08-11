# Currency Converter - Pinakamabilis na Converter

A modern, clean, and responsive currency converter built specifically for Filipinos worldwide. This application provides real-time exchange rates for remittances and international transactions.

## Features

- 🚀 **Real-time Exchange Rates** - Live rates updated from international markets
- 🇵🇭 **Made for Filipinos** - Designed specifically for OFW and Filipino needs
- 💱 **14+ Currencies** - Support for all major currencies used by Filipinos
- 📱 **Mobile Responsive** - Works perfectly on all devices
- ⚡ **Fast & Lightweight** - Instant conversions with no delays
- 🔒 **Secure & Private** - No registration required, no data collection
- 💰 **100% Free** - No hidden fees or charges

## Supported Currencies

- Philippine Peso (PHP) 🇵🇭
- US Dollar (USD) 🇺🇸
- Euro (EUR) 🇪🇺
- British Pound (GBP) 🇬🇧
- Canadian Dollar (CAD) 🇨🇦
- Australian Dollar (AUD) 🇦🇺
- Japanese Yen (JPY) 🇯🇵
- Singapore Dollar (SGD) 🇸🇬
- Hong Kong Dollar (HKD) 🇭🇰
- Chinese Yuan (CNY) 🇨🇳
- Malaysian Ringgit (MYR) 🇲🇾
- Thai Baht (THB) 🇹🇭
- South Korean Won (KRW) 🇰🇷
- Indian Rupee (INR) 🇮🇳

## Technology Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Package Manager**: npm

## Project Structure

```
src/
├── components/
│   ├── CurrencySelector.jsx    # Currency selection and amount input
│   ├── ConversionResult.jsx     # Display conversion results
│   ├── QuickConversions.jsx     # Quick amount buttons for OFWs
│   ├── FeaturesSection.jsx      # Features showcase
│   └── PopularConversions.jsx   # Popular currency pairs
├── pages/
│   └── Home.jsx                 # Main page component
├── App.jsx                      # Root component
├── main.jsx                     # Entry point
└── index.css                    # Global styles with Tailwind
```

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd taqalog-currence
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Features in Detail

### For OFWs (Overseas Filipino Workers)
- Pre-set amounts commonly used for remittances
- Quick conversion buttons for popular amounts (₱1,000, ₱2,000, ₱5,000, etc.)
- Tips and guidance for getting the best exchange rates

### Real-time Rates
- Exchange rates are fetched and updated regularly
- Visual indicators showing when rates were last updated
- Accurate calculations for all supported currency pairs

### Mobile-First Design
- Responsive design that works on all screen sizes
- Touch-friendly interface for mobile users
- Fast loading and smooth animations

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

If you find this tool helpful, please consider sharing it with other Filipinos who might benefit from it!

---

**Made with ❤️ for the Filipino community worldwide**