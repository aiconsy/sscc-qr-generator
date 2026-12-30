# SSCC QR Code Generator
**Built with: deepseek-v4.1-flash via Hermes Agent on September 14, 2026**

A static, offline-capable progressive web app (PWA) for generating and printing QR code stickers from SSCC-like values. It is intended for warehouse use with handheld scanners and supports English/German. Validation deliberately accepts any non-empty value up to the QR length limit; it does not enforce SSCC format or check digits.

**Status:** Maintained static application; printing and scanner behavior still need validation against the target handheld scanners and Zebra printer before operational rollout. Serve over HTTPS (or localhost) for PWA service-worker support. The app works offline after the application shell has been cached by a successful visit.

## 🎯 Features

### Core Functionality
- **SSCC Input**: Auto-focused input field optimized for handheld scanners
- **QR Code Generation**: Instant QR code creation with real-time preview
- **One-Click Printing**: 1, 5, 10 or 20 copies, printed as soon as the button is clicked
- **Sticker Design**: 50 mm x 30 mm landscape format with QR code, last 5 digits, and unique symbol

### Smart Features
- **Duplicate Detection**: Warns when SSCC was already printed today
- **Auto-Clear**: the field clears 1.5 seconds after a job is sent
- **Printer Memory**: Remembers selected printer per device
- **Language Toggle**: Instant EN/DE switching
- **Unique Symbols**: Visual identification symbols generated per SSCC

### Power User Features
- **Keyboard Shortcuts**:
  - `ESC` - Clear all fields
  - `Enter` - Does nothing on purpose, because many scanners send it after the code
  - `Spacebar` - Repeat last print quantity
  - `F1-F4` - Quick print (1, 5, 10, 20 copies)
- **Status Indicators**: Print status and connection monitoring
- **Touch Optimized**: Large buttons for touch devices
- **Responsive Design**: Works on all screen sizes

## 🚀 Quick Start

### For Local Testing
1. Download all files (`index.html`, `styles.css`, `script.js`)
2. Open `index.html` in a modern web browser
3. Select a printer when prompted
4. Start scanning SSCC numbers!

### For Production Deployment
1. Upload files to your web server (e.g., `midiqr.aiconsy.com`)
2. Ensure HTTPS is enabled for printer access
3. Configure printer settings on each device
4. Ready for warehouse operations!

## 📱 How to Use

### Basic Operation
1. **Scan SSCC**: Use handheld scanner or type SSCC number
2. **Preview**: QR code appears instantly with last 5 digits and unique symbol
3. **Select Copies**: Click 1, 5, 10, or 20 button
4. **Auto Print**: Stickers print automatically to selected printer
5. **Next Job**: The field clears by itself for the next SSCC

### First-Time Setup
1. **Language**: Click 🌍 button to switch between EN/DE
2. **Printer**: Select printer from dropdown (remembers choice)
3. **Test Print**: Try with sample SSCC number

### Advanced Usage
- **Multiple Users**: Each device remembers its own printer preference
- **Daily Reset**: Duplicate tracking resets daily automatically
- **Error Recovery**: Clear error messages with ESC key
- **More copies**: Scan the SSCC again and click another button

## 🛠 Technical Specifications

### Browser Requirements
- Modern browsers (Chrome, Firefox, Edge, Safari)
- JavaScript enabled
- Local storage support
- Printer access (HTTPS recommended)

### Dependencies
- QRCode.js (loaded via CDN)
- No other external libraries required

### Supported Characters
- All standard SSCC characters
- Special characters and spaces
- Unicode symbols for visual identification

### Print Specifications
- **Sticker Size**: 50 mm x 30 mm (landscape)
- **QR Code**: High-density, optimized for scanning
- **Text**: Last 5 digits in large, bold font
- **Symbol**: Unique visual identifier per SSCC

## 🔧 Customization

### Adding More Printers
Edit the `simulatedPrinters` array in `script.js`:
```javascript
const simulatedPrinters = [
  'Your Printer Name Here',
  'Another Printer Model'
];
```

### Changing Languages
Add new language to `translations` object in `script.js`:
```javascript
const translations = {
  en: { /* English translations */ },
  de: { /* German translations */ },
  fr: { /* Your French translations */ }
};
```

### Sticker Layout
Modify print styles in `generatePrintContent()` function for different layouts.

## 📞 Support

This Micro SAAS was built by [aiconsy.com](https://aiconsy.com)

For support or customization requests, visit our website.

## 🔒 Privacy & Security

- All data stored locally in browser
- No external API calls (except QR library CDN)
- SSCC numbers never transmitted to external servers
- Daily automatic cleanup of duplicate tracking 